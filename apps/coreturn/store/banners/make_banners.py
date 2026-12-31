#!/usr/bin/env python3
"""Export Coreturn's App Store banners from the Codex image_gen pictures. Needs Pillow."""
from pathlib import Path
import random
from PIL import Image, ImageChops, ImageFilter

HERE = Path(__file__).resolve().parent


def export(src: str, dst: str, size: tuple[int, int], part: float, centre: tuple[float, float]) -> None:
    img = Image.open(HERE / src).convert("RGB")
    w, h = size
    cw = min(img.width * part, img.height * part * w / h)
    ch = cw * h / w
    left = min(max(img.width * centre[0] - cw / 2, 0), img.width - cw)
    top = min(max(img.height * centre[1] - ch / 2, 0), img.height - ch)
    out = img.resize(size, Image.LANCZOS, box=(left, top, left + cw, top + ch))
    out = out.filter(ImageFilter.UnsharpMask(2, 75, 2))
    random.seed(1)
    grain = Image.effect_noise(size, 5).convert("RGB")
    out = ImageChops.add(out, grain, 1, -128)
    out.save(HERE / dst, optimize=True)
    print(dst, out.size, out.mode)


if __name__ == "__main__":
    export("source-header.png", "header-3840x1646.png", (3840, 1646), 0.80, (0.5, 0.52))
    export("source-search.png", "search-1920x1280.png", (1920, 1280), 0.85, (0.501, 0.5))
