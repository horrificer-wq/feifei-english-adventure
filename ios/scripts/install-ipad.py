#!/usr/bin/env python3
"""Build, install and launch Sound Island on a paired iPad via Apple's tools."""
from __future__ import annotations

import argparse
import json
import os
import re
from pathlib import Path
from subprocess import CalledProcessError, DEVNULL, STDOUT, check_output, run
import sys
import tempfile


PROJECT = Path(__file__).resolve().parents[1] / "SoundIsland.xcodeproj"
BUNDLE_ID = "app.soundisland.feifei.learning"


def get_xcode_env() -> dict:
    env = dict(os.environ)
    version = run(["/usr/bin/xcodebuild", "-version"], env=env, capture_output=True, text=True)
    if version.returncode and "DEVELOPER_DIR" not in env:
        standard = Path("/Applications/Xcode.app/Contents/Developer")
        if standard.is_dir():
            env["DEVELOPER_DIR"] = str(standard)
            version = run(["/usr/bin/xcodebuild", "-version"], env=env, capture_output=True, text=True)
    if version.returncode:
        raise SystemExit("缺少完整的 Xcode。安装后打开 Xcode，完成首次设置与 Apple 账户登录。")
    sdks = check_output(["/usr/bin/xcodebuild", "-showsdks"], env=env, text=True, stderr=STDOUT)
    if "iphoneos" not in sdks:
        raise SystemExit("Xcode 中没有 iOS/iPadOS SDK，请在 Xcode 设置的 Components 中安装 iOS 支持。")
    return env


def select_ipad(env: dict, requested: str | None) -> tuple[str, str]:
    with tempfile.TemporaryDirectory(prefix="sound-island-device-") as temp:
        result = Path(temp) / "devices.json"
        run(["/usr/bin/xcrun", "devicectl", "list", "devices", "--json-output", str(result)],
            env=env, check=True, stdout=DEVNULL)
        rows = json.loads(result.read_text())["result"]["devices"]
    devices = []
    for row in rows:
        hardware = row.get("hardwareProperties", {})
        if hardware.get("deviceType", "").lower() != "ipad" and not hardware.get("productType", "").startswith("iPad"):
            continue
        udid, identifier = hardware.get("udid"), row.get("identifier")
        if not udid or not identifier:
            continue
        if requested:
            if requested not in (identifier, udid, row.get("deviceProperties", {}).get("name")):
                continue
        else:
            connection = row.get("connectionProperties", {})
            if connection.get("pairingState") not in (None, "paired") or connection.get("tunnelState") == "unavailable":
                continue
        devices.append((udid, identifier))
    if len(devices) != 1:
        raise SystemExit("没有找到唯一可用的 iPad。请解锁、信任此电脑并连接一台 iPad；多设备时用 --device 指定。")
    return devices[0]


def check_developer_mode(env: dict, identifier: str) -> None:
    with tempfile.TemporaryDirectory(prefix="sound-island-device-") as temp:
        result = Path(temp) / "details.json"
        query = run(["/usr/bin/xcrun", "devicectl", "device", "info", "details",
                     "--device", identifier, "--json-output", str(result)],
                    env=env, capture_output=True, text=True)
        if not result.exists():
            raise SystemExit(query.stderr or query.stdout or "无法读取 iPad 状态，请解锁并连接设备。")
        details = json.loads(result.read_text()).get("result", {})
        if details.get("deviceProperties", {}).get("developerModeStatus") == "disabled":
            raise SystemExit("iPad 开发者模式尚未开启。请进入「设置 → 隐私与安全性 → 开发者模式」，"
                             "开启、重启并在重启后确认，然后重新运行安装。")
        if query.returncode:
            raise SystemExit(query.stderr or query.stdout or "iPad 暂时无法用于开发，请检查设备连接。")


def main() -> None:
    parser = argparse.ArgumentParser(description="签名、安装并启动「菲菲开口说」iPad 版。")
    configured = re.findall(r"\bDEVELOPMENT_TEAM\s*=\s*([A-Za-z0-9]{10})\s*;",
                            (PROJECT / "project.pbxproj").read_text())
    team = configured[0] if configured and len(set(configured)) == 1 else None
    local_signing = PROJECT.parent / "Signing.local.xcconfig"
    if team is None and local_signing.is_file():
        local_team = re.search(r"^[ \t]*DEVELOPMENT_TEAM[ \t]*=[ \t]*([A-Za-z0-9]{10})[ \t]*$",
                               local_signing.read_text(), re.MULTILINE)
        team = local_team.group(1) if local_team else None
    parser.add_argument("--team", default=os.environ.get("DEVELOPMENT_TEAM", team),
                        help="Xcode 签名 Team ID（默认使用工程选中的团队）")
    parser.add_argument("--device", help="iPad 的名称或 Xcode 设备标识")
    args = parser.parse_args()
    env = get_xcode_env()
    if not args.team or not (len(args.team) == 10 and args.team.isascii() and args.team.isalnum()):
        raise SystemExit("请在 Xcode 中添加 Apple 账户并选择签名团队，再传入 --team TEAM_ID。也可以直接在 Xcode 点运行。")
    udid, identifier = select_ipad(env, args.device)
    check_developer_mode(env, identifier)
    run([sys.executable, str(PROJECT.parent / "scripts" / "prepare-game.py"),
         "--write-output-list", str(PROJECT.parent / "scripts" / "GameOutput.xcfilelist")], check=True)
    cache = Path.home() / "Library" / "Caches" / "SoundIsland" / "DerivedData"
    run([
        "/usr/bin/xcodebuild", "-project", str(PROJECT), "-scheme", "SoundIsland", "-configuration", "Debug",
        "-destination", f"platform=iOS,id={udid}", "-derivedDataPath", str(cache),
        "-allowProvisioningUpdates", "-allowProvisioningDeviceRegistration",
        f"DEVELOPMENT_TEAM={args.team}", "build"
    ], env=env, check=True)
    app = cache / "Build" / "Products" / "Debug-iphoneos" / "SoundIsland.app"
    run(["/usr/bin/codesign", "--verify", "--strict", str(app)], check=True)
    run(["/usr/bin/xcrun", "devicectl", "device", "install", "app", "--device", identifier, str(app)],
        env=env, check=True)
    print("已安装「菲菲开口说」，正在 iPad 上启动。", flush=True)
    launch = run(["/usr/bin/xcrun", "devicectl", "device", "process", "launch", "--device", identifier, BUNDLE_ID],
                 env=env, capture_output=True, text=True)
    if launch.stdout:
        print(launch.stdout, end="")
    if launch.stderr:
        print(launch.stderr, end="", file=sys.stderr)
    if launch.returncode:
        if "profile has not been explicitly trusted" in launch.stderr:
            print("应用已安装；请在 iPad「设置 → 通用 → VPN 与设备管理 → 开发者 App」"
                  "中信任签名账户，再从主屏幕打开「菲菲开口说」。", file=sys.stderr)
        raise SystemExit(launch.returncode)


if __name__ == "__main__":
    try:
        main()
    except CalledProcessError as error:
        if error.output:
            print(error.output)
        raise SystemExit(error.returncode) from None
