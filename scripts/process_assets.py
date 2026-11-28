#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
去除生成图自带的灰白棋盘格背景，输出统一 512x512 透明 PNG 到 assets/。
流程：node scripts/export_manifest.cjs 生成清单 -> 下载 -> 抠底 -> 落盘。
已存在的本地文件自动跳过（可断点续跑）。需要本机可用 PIL(Pillow)。
用法：python3 scripts/process_assets.py
"""
import io
import json
import os
import subprocess
import ssl
import time
import urllib.request

from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
GATEWAY = ("http://127.0.0.1:8080/spark/app/app_17hyyz001rq/runtime/api/v1/storage/"
           "object/bucket_aadk63hcmy6jq_static/static%2F")
OUT_SIZE = 512
SUBJECT_RATIO = 0.86
SSL_CTX = ssl.create_default_context()
SSL_CTX.check_hostname = False
SSL_CTX.verify_mode = ssl.CERT_NONE


def download(raw_id, tries=3):
    url = GATEWAY + raw_id + "_ve_miaoda"
    last = None
    for _ in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "asset-processor/1.0"})
            with urllib.request.urlopen(req, timeout=30, context=SSL_CTX) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            last = e
            time.sleep(1.2)
    raise last


def extract(raw_bytes):
    """边缘连通域抠底：彩色/深色核心 -> 膨胀纳入白描边 -> 边缘泛洪标记背景 -> 生成 alpha。"""
    im = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    im.thumbnail((768, 768), Image.LANCZOS)
    w, h = im.size
    _, S, V = im.convert("HSV").split()
    s_mask = S.point(lambda v: 255 if v >= 24 else 0)
    v_mask = V.point(lambda v: 255 if v <= 180 else 0)
    core = ImageChops.lighter(s_mask, v_mask)
    dilated = core.filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.MaxFilter(25))
    barrier = dilated.point(lambda v: 0 if v > 0 else 255)
    flooded = barrier.copy()
    ImageDraw.floodfill(flooded, (0, 0), 128, thresh=0)
    for seed in [(w - 1, 0), (0, h - 1), (w - 1, h - 1)]:
        if flooded.getpixel(seed) == 255:
            ImageDraw.floodfill(flooded, seed, 128, thresh=0)
    alpha = flooded.point(lambda v: 0 if v == 128 else 255)
    alpha = alpha.filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(1.5))
    out = im.convert("RGBA")
    out.putalpha(alpha)
    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)
    scale = (OUT_SIZE * SUBJECT_RATIO) / max(out.size)
    resized = out.resize(
        (max(1, round(out.width * scale)), max(1, round(out.height * scale))),
        Image.LANCZOS,
    )
    canvas = Image.new("RGBA", (OUT_SIZE, OUT_SIZE), (0, 0, 0, 0))
    canvas.alpha_composite(
        resized, ((OUT_SIZE - resized.width) // 2, (OUT_SIZE - resized.height) // 2)
    )
    return canvas


def main():
    subprocess.run(["node", os.path.join("scripts", "export_manifest.cjs")], cwd=ROOT, check=True)
    with open(os.path.join(ROOT, "scripts", "manifest.json"), encoding="utf-8") as f:
        jobs = [(m["id"], m["rel"]) for m in json.load(f)]
    done = failed = 0
    t0 = time.time()
    for i, (raw_id, rel) in enumerate(jobs, 1):
        dst = os.path.join(ROOT, rel)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        if os.path.exists(dst):
            done += 1
            print("[%d/%d] skip %s" % (i, len(jobs), rel), flush=True)
            continue
        try:
            extract(download(raw_id)).save(dst, "PNG", optimize=True)
            done += 1
            print("[%d/%d] ok %s" % (i, len(jobs), rel), flush=True)
        except Exception as e:  # noqa: BLE001
            failed += 1
            print("[%d/%d] FAIL %s -> %s" % (i, len(jobs), rel, e), flush=True)
    print("DONE ok=%d fail=%d time=%.1fs" % (done, failed, time.time() - t0), flush=True)


if __name__ == "__main__":
    main()
