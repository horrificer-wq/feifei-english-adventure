#!/usr/bin/env python3
"""Regenerate offline story narration with edge-tts, ffmpeg, ffprobe and Node."""
import asyncio
import hashlib
import json
import subprocess
from pathlib import Path
from tempfile import gettempdir

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / "public" / "audio"
CATALOGUE = MEDIA / "voice.json"
CACHE = Path(gettempdir()) / "feifei-word-story-voices"
FILTERS = (
    "silenceremove=start_periods=1:start_duration=0.02:start_threshold=-43dB,"
    "areverse,silenceremove=start_periods=1:start_duration=0.06:start_threshold=-43dB,"
    "areverse,adelay=65:all=1,apad=pad_dur=0.12,loudnorm=I=-18:TP=-2:LRA=7"
)


async def main():
    entries = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", """
        globalThis.window = {};
        await import("./js/expansion.js");
        await import("./js/data.js");
        await import("./js/wordstories.js");
        const { stories, followCue } = window.GameWordStories;
        const narration = [...stories.values()].flatMap(x => [[x.openingKey, x.opening], [x.endingKey, x.ending]]);
        console.log(JSON.stringify([...narration, ["story-follow", followCue]]));
    """], cwd=ROOT, text=True))
    metadata = json.loads(CATALOGUE.read_text(encoding="utf-8"))
    guides = metadata["guides"]
    voice, rate = guides["voice"], guides["rate"]
    clips = {clip["key"]: clip for clip in guides["clips"]}
    CACHE.mkdir(exist_ok=True)
    gate = asyncio.Semaphore(12)

    async def synth(key, text):
        file = f"guide/{key}.mp3"
        previous = clips.get(key)
        if previous and previous["text"] == text and (MEDIA / file).is_file():
            if hashlib.sha256((MEDIA / file).read_bytes()).hexdigest() == previous["sha256"]:
                return previous
        signature = hashlib.sha256(f"{text}|{voice}|{rate}|{FILTERS}".encode()).hexdigest()[:16]
        audio = CACHE / f"{key}-{signature}.mp3"
        if not audio.exists():
            raw = audio.with_suffix(".raw.mp3")
            async with gate:
                for attempt in range(5):
                    try:
                        await edge_tts.Communicate(text, voice, rate=rate).save(str(raw))
                        break
                    except Exception:
                        if attempt == 4:
                            raise
                        await asyncio.sleep(2 ** attempt)
            temporary = audio.with_suffix(".tmp.mp3")
            await asyncio.to_thread(subprocess.run, [
                "ffmpeg", "-nostdin", "-v", "error", "-i", str(raw), "-af", FILTERS,
                "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "64k",
                "-map_metadata", "-1", "-y", str(temporary),
            ], check=True)
            temporary.replace(audio)
            raw.unlink()
        data = audio.read_bytes()
        duration = round(float(await asyncio.to_thread(subprocess.check_output, [
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "default=nw=1:nk=1", str(audio),
        ], text=True)), 3)
        if not 0.5 <= duration < 8:
            raise ValueError(f"{key}: {duration}s")
        (MEDIA / file).write_bytes(data)
        print(f"{key}: {duration}s", flush=True)
        return dict(key=key, file=file, mode="guide", text=text, duration=duration, sha256=hashlib.sha256(data).hexdigest())

    generated = await asyncio.gather(*(synth(key, text) for key, text in entries))
    clips.update((clip["key"], clip) for clip in generated)
    guides["clips"] = sorted(clips.values(), key=lambda clip: clip["key"])
    CATALOGUE.write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Packaged {len(generated)} story narrations.", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
