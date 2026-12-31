#!/usr/bin/env python3
"""Furrowlot App Store banners from the Codex image_gen concepts in concepts/ (prompt in art-log.md).

Header 3840 x 1646 from concepts/header-a.png, search results 3840 x 2560 from concepts/search-c.png. No words.
Usage: python3 apps/furrowlot/store/banners/make_banners.py   (needs Pillow)
"""
from pathlib import Path

from PIL import Image, ImageFilter

HERE = Path(__file__).resolve().parent


def cover(img: Image.Image, w: int, h: int) -> Image.Image:
    """The largest centred crop with the shape w:h, enlarged and lightly sharpened."""
    cw = min(img.width, round(img.height * w / h))
    ch = min(img.height, round(cw * h / w))
    left, top = (img.width - cw) // 2, (img.height - ch) // 2
    out = img.crop((left, top, left + cw, top + ch)).resize((w, h), Image.LANCZOS)
    return out.filter(ImageFilter.UnsharpMask(2.2, 70, 2)) if w > img.width else out


def main() -> None:
    jobs = (("header-a.png", "header-3840x1646.png", 3840, 1646), ("search-c.png", "search-3840x2560.png", 3840, 2560))
    for src, dst, w, h in jobs:
        out = cover(Image.open(HERE / "concepts" / src).convert("RGB"), w, h)
        out.save(HERE / dst, optimize=True)
        print(dst, out.size, (HERE / dst).stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
