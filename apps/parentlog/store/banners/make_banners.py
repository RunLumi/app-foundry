#!/usr/bin/env python3
"""ParentLog App Store banners from the Codex image_gen concepts in concepts/ (prompt in prompt.txt, art-log.md).

Header 3840 x 1646 from concepts/header-a.png, search results 3840 x 2560 from concepts/search-b.png. No words.
Usage: python3 apps/parentlog/store/banners/make_banners.py   (needs Pillow)
"""
from pathlib import Path

from PIL import Image, ImageFilter

HERE = Path(__file__).resolve().parent


def cover(img: Image.Image, w: int, h: int, zoom: float = 1.0) -> Image.Image:
    """The largest centred crop with the shape w:h (smaller when zoom > 1), sharpened lightly when it has to grow."""
    cw = round(min(img.width, img.height * w / h) / zoom)
    ch = min(img.height, round(cw * h / w))
    left, top = (img.width - cw) // 2, (img.height - ch) // 2
    out = img.crop((left, top, left + cw, top + ch))
    if out.size == (w, h):
        return out
    out = out.resize((w, h), Image.LANCZOS)
    return out.filter(ImageFilter.UnsharpMask(1.6, 35, 3)) if w > cw else out


def main() -> None:
    jobs = (
        ("header-a.png", "header-3840x1646.png", 3840, 1646, 1.0),
        ("search-b.png", "search-3840x2560.png", 3840, 2560, 1.17),
    )
    for src, dst, w, h, zoom in jobs:
        out = cover(Image.open(HERE / "concepts" / src).convert("RGB"), w, h, zoom)
        out.save(HERE / dst, optimize=True)
        print(dst, out.size, out.mode, (HERE / dst).stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
