import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";

globalThis.window = {};
await import("../js/expansion.js");
await import("../js/data.js");
await import("../js/wordstories.js");
await import("../js/game.js");
await import("../js/illustrations.js");
await import("../js/atlasart.js");
const data = window.GAME_DATA;
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const voice = JSON.parse(read("public/audio/voice.json"));

test("the catalogue contains 200 unique words and every one is playable", () => {
  const words = Object.values(data.WORDS).flat().map((word) => word.en);
  const levels = data.LEVELS.filter((level) => level.mode !== "phrase");
  assert.equal(data.TOTAL_WORDS, 200);
  assert.equal(new Set(words).size, 200);
  assert.deepEqual(new Set(levels.flatMap((level) => level.words.map((word) => word.en))), new Set(words));
});

test("each word has an authored situation, an action with a valid prop, and a distinct ending", () => {
  const words = Object.values(data.WORDS).flat();
  const { stories } = window.GameWordStories;
  assert.deepEqual(new Set(stories.keys()), new Set(words.map((word) => word.en)));
  for (const field of ["title", "opening", "action", "ending"]) {
    assert.equal(new Set(Array.from(stories.values(), (story) => story[field])).size, 200, field);
  }
  for (const word of words) {
    const story = stories.get(word.en);
    assert.ok(story.style?.prompt && words.includes(story.prop) && story.prop !== word, word.en);
    assert.match(story.opening, /\p{Script=Han}/u, word.en);
    assert.match(story.ending, /\p{Script=Han}/u, word.en);
  }
  assert.deepEqual(data.WORDS.numbers.map((word) => stories.get(word.en).count), [1, 2, 3, 4, 5]);
});

test("the story openings, endings, and optional speaking prompt all play from the offline bundle", () => {
  const { stories, followCue } = window.GameWordStories;
  const guides = new Map(voice.guides.clips.map((clip) => [clip.key, clip]));
  const sequences = Array.from(stories.values(), ({ openingKey, opening, endingKey, ending }) => [
    [openingKey, opening], [endingKey, ending],
  ]).flat();
  for (const [key, text] of [...sequences, ["story-follow", followCue]]) {
    const clip = guides.get(key);
    assert.equal(clip?.text, text, key);
    assert.equal(clip.file, `guide/${key}.mp3`, key);
    assert.ok(clip.duration >= 0.5 && clip.duration < 6, key);
    assert.equal(createHash("sha256").update(read(`public/audio/${clip.file}`)).digest("hex"), clip.sha256, key);
  }
});

test("every island covers its whole vocabulary in distinct three-word missions", () => {
  assert.equal(new Set(data.LEVELS.map((level) => level.id)).size, data.LEVELS.length);
  for (const world of data.WORLDS.filter((world) => !world.phrase)) {
    const levels = data.LEVELS.filter((level) => level.worldId === world.id);
    assert.equal(levels.length, world.library ? 5 : data.ACTIVITIES.length, world.id);
    assert.equal(new Set(levels.map((level) => level.mode)).size, levels.length, world.id);
    for (const level of levels) {
      assert.equal(level.words.length, data.QUESTIONS_PER_LEVEL, level.id);
      assert.equal(new Set(level.words).size, level.words.length, level.id);
    }
    assert.deepEqual(new Set(levels.flatMap((level) => level.words)), new Set(data.WORDS[world.id]));
  }
});

test("all 97 phrases are reachable in stories of three lines", () => {
  const scenes = data.WORLDS.filter((world) => world.phrase);
  assert.equal(scenes.length, 12);
  for (const scene of scenes) {
    const levels = window.GameLogic.levelsInWorld(scene.id);
    assert.equal(levels.length, scene.id === data.TABLE_STORY.worldId ? 4 : scene.library ? 3 : 2);
    assert.ok(levels.every((level) => level.mode === "phrase" && level.words.length === 3 &&
      level.words.every((item) => item.phrase && /[.!?]$/.test(item.display))));
  }
  const stories = data.LEVELS.filter((level) => level.mode === "phrase");
  const lines = stories.flatMap((level) => level.words.concat(Object.values(level.orders || {})));
  assert.deepEqual(new Set(lines), new Set(data.PHRASES));
  assert.equal(data.PHRASES.length, 97);
  assert.equal(new Set(data.PRACTICE_ITEMS.map((item) => data.audioKey(item.en))).size, 297);
});

test("the table story practices the selected drink without changing the next two lines", () => {
  const { TABLE_STORY } = data;
  const lines = (order) => window.GameLogic.levelWords(TABLE_STORY, order).map((item) => item.en);
  assert.deepEqual(lines("water"), ["can i have some water", "thank you", "here you go"]);
  assert.deepEqual(lines("juice"), ["can i have some juice", "thank you", "here you go"]);
  assert.deepEqual(lines("invalid"), lines("water"));
  assert.equal(TABLE_STORY.reply.en, "here's your cup");
});

test("existing progress continues to refer to valid levels", () => {
  const originals = ["animals", "food", "colors", "family", "body", "nature", "transport", "numbers", "actions", "school", "toycity", "farm", "aquarium",
    "clothes", "picnic", "playroom", "daily"];
  assert.deepEqual(data.LEVELS.slice(0, 136).map((level) => level.id),
    originals.flatMap((id) => Array.from({ length: 8 }, (_, i) => `${id}-speak-${i + 1}`)));
  assert.deepEqual(data.LEVELS.slice(136, 144).map((level) => level.id),
    ["greetings", "manners", "homecare", "playtime"].flatMap((id) => [`${id}-say-1`, `${id}-say-2`]));
});

test("every word and phrase has its illustration and two recorded pronunciation speeds", () => {
  const checks = new Map(voice.clips.map((clip) => [clip.file, clip]));
  const verify = (file) => {
    const clip = checks.get(file);
    assert.ok(clip?.duration > 0, file);
    assert.equal(createHash("sha256").update(read(`public/audio/${file}`)).digest("hex"), clip.sha256, file);
    return clip.duration;
  };
  for (const word of data.PRACTICE_ITEMS) {
    if (word.art) assert.ok(window.GameIllustrations.keys.includes(word.art), word.art);
    else assert.ok(existsSync(new URL(`../${word.img}`, import.meta.url)), word.img);
    const name = data.audioKey(word.en);
    assert.ok(verify(`slow/${name}.mp3`) > verify(`normal/${name}.mp3`), name);
  }
});

test("each scene has the Chinese voice guide and reward used in the game", () => {
  const guides = new Map(voice.guides.clips.map((clip) => [clip.key, clip]));
  for (const scene of new Map(data.LEVELS.filter((level) => level.cueKey).map((level) => [level.cueKey, level])).values()) {
    for (const [key, text] of [[scene.cueKey, scene.cue], [`${scene.cueKey}-reward`, scene.reward]]) {
      const clip = guides.get(key);
      assert.equal(clip?.text, text, key);
      assert.equal(createHash("sha256").update(read(`public/audio/${clip.file}`)).digest("hex"), clip.sha256, key);
    }
  }
});

test("words and phrases have offline Mandarin introductions and a shared follow-along cue", () => {
  const guides = new Map(voice.guides.clips.map((clip) => [clip.key, clip]));
  const words = data.PRACTICE_ITEMS;
  for (const word of words) {
    assert.ok(word.intro?.includes(word.cn), word.en);
  }
  for (const [key, text] of [
    ...words.map((word) => [`${word.phrase ? "phrase" : "word"}-${data.audioKey(word.en)}`, word.intro]),
    ["follow-along", data.FOLLOW_CUE],
  ]) {
    const clip = guides.get(key);
    assert.match(text, /\p{Script=Han}/u, key);
    assert.equal(clip?.text, text, key);
    assert.equal(clip.file, `guide/${key}.mp3`);
    assert.ok(clip.duration > 0 && clip.duration < 6, key);
    assert.equal(createHash("sha256").update(read(`public/audio/${clip.file}`)).digest("hex"), clip.sha256, key);
  }
});

test("child navigation prompts play from the offline bundle", () => {
  const guides = new Map(voice.guides.clips.map((clip) => [clip.key, clip]));
  for (const [key, text] of Object.entries(data.NAV_CUES)) {
    const clip = guides.get(key);
    assert.equal(clip?.text, text, key);
    assert.equal(clip.file, `guide/${key}.mp3`);
    assert.equal(createHash("sha256").update(read(`public/audio/${clip.file}`)).digest("hex"), clip.sha256, key);
  }
});

test("each bilingual star reward has a short offline recording", () => {
  const guides = new Map(voice.guides.clips.map((clip) => [clip.key, clip]));
  assert.equal(new Set(data.PRAISE.map((praise) => praise.key)).size, data.PRAISE.length);
  for (const praise of data.PRAISE) {
    const clip = guides.get(praise.key);
    assert.equal(clip?.text, `${praise.cn} ${praise.en}`, praise.key);
    assert.equal(clip.englishVoice, voice.voice, praise.key);
    assert.equal(clip.file, `guide/${praise.key}.mp3`);
    assert.ok(clip.duration > 0 && clip.duration < 4, praise.key);
    assert.equal(createHash("sha256").update(read(`public/audio/${clip.file}`)).digest("hex"), clip.sha256, praise.key);
  }
});
