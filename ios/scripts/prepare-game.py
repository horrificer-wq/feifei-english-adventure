#!/usr/bin/env python3
"""Package the shared game as classic scripts for WKWebView's local file loader."""
import argparse
from pathlib import Path
import re
from shutil import copy2, copytree


def package(root: Path, output: Path) -> None:
    js = root / "js"
    entries = re.findall(r'^import "\./([a-z]+\.js)";\s*$', (js / "main.js").read_text(), re.MULTILINE)
    if len(set(entries)) != len(entries) or not entries or entries[-1] != "app.js":
        raise ValueError("The shared entry must import the classic game scripts in order")
    html = (root / "index.html").read_text(encoding="utf-8")
    html = re.sub(r'^\s*<link\b[^>\n]+\bhref="https://[^"\n]+"[^>\n]*>[ \t]*$', "", html, flags=re.MULTILINE)
    html, replaced = re.subn(r'<script type="module" src="/js/main\.js"></script>',
                             '<script defer src="game.js"></script>', html)
    if replaced != 1:
        raise ValueError("The expected game entry was not found")
    # The tablet game uses a stable canvas; keep browser pinch zoom on the shared web page.
    html, replaced = re.subn(
        r'(<meta name="viewport" content=")[^"]+(">)',
        r'\g<1>width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no\2', html
    )
    if replaced != 1:
        raise ValueError("The expected game viewport was not found")
    policy = (
        "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; "
        "script-src file:; style-src file: 'unsafe-inline'; img-src file: data:; "
        "media-src file: blob: data:; connect-src 'none'; object-src 'none'; base-uri 'none'\">"
    )
    html = html.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n  ' + policy, 1)
    output.mkdir(parents=True, exist_ok=True)
    (output / "index.html").write_text(html, encoding="utf-8")
    (output / "game.js").write_text(";\n".join((js / name).read_text(encoding="utf-8") for name in entries),
                                    encoding="utf-8")
    copy2(root / "styles.css", output / "styles.css")
    for folder in ("words", "mascots"):
        copytree(root / "assets" / folder, output / "assets" / folder, dirs_exist_ok=True)
    copytree(root / "public" / "audio", output / "audio", dirs_exist_ok=True)
    print(f"Packaged {len(entries)} scripts and offline media for Sound Island")


def write_output_list(root: Path, output: Path) -> None:
    """Declare each packaged output so Xcode can retain build-script sandboxing."""
    files = {Path("index.html"), Path("game.js"), Path("styles.css")}
    for folder in ("words", "mascots"):
        files.update(Path("assets") / folder / p.relative_to(root / "assets" / folder)
                     for p in (root / "assets" / folder).rglob("*") if p.is_file())
    files.update(Path("audio") / p.relative_to(root / "public" / "audio")
                 for p in (root / "public" / "audio").rglob("*") if p.is_file())
    paths = set(files)
    for file in files:
        paths.update(file.parents)
    prefix = "$(TARGET_BUILD_DIR)/$(UNLOCALIZED_RESOURCES_FOLDER_PATH)/Game"
    output.write_text("\n".join(prefix if p == Path(".") else f"{prefix}/{p.as_posix()}"
                                for p in sorted(paths, key=lambda p: p.as_posix())) + "\n", encoding="utf-8")
    print(f"Declared {len(paths)} sandboxed game outputs")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path)
    parser.add_argument("--write-output-list", type=Path)
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[2]
    if args.write_output_list:
        write_output_list(root, args.write_output_list.resolve())
    elif args.output:
        package(root, args.output.resolve())
    else:
        parser.error("--output or --write-output-list is required")
