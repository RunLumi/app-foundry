#!/usr/bin/env python3
"""Rollstone App Store banners from the Codex image_gen concepts in concepts/ (prompt in concepts/prompt.txt, art-log).

Header 3840 x 1646 from concepts/header-a.png, search results 3840 x 2560 from concepts/search-a.png. No words.
The concept is placed so its key art (the twenty-sided die in the tray; the tumbling die and its neighbours) sits in Apple's safe area; the rest of the
canvas is a heavily blurred, slightly darkened copy of the same picture (a colour field, no ghost of the subject), joined with a feathered edge.
Usage: python3 apps/rollstone/store/banners/make_banners.py   (needs Pillow)
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

HERE = Path(__file__).resolve().parent


def cover(img: Image.Image, w: int, h: int) -> Image.Image:
    cw = min(img.width, round(img.height * w / h))
    ch = min(img.height, round(cw * h / w))
    left, top = (img.width - cw) // 2, (img.height - ch) // 2
    return img.crop((left, top, left + cw, top + ch)).resize((w, h), Image.LANCZOS)


def feather(w: int, h: int, edge: int) -> Image.Image:
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rectangle((edge, edge, w - edge, h - edge), fill=255)
    return mask.filter(ImageFilter.GaussianBlur(edge / 2))


def place(src: Image.Image, w: int, h: int, height: int, art_y: float, safe_mid_y: int, edge: int, blur: int) -> Image.Image:
    """Canvas w x h; the concept scaled to `height`, its key-art centre (fraction `art_y` of its height) on
    `safe_mid_y`, centred horizontally, over a blurred copy of itself."""
    back = cover(src, w // 8, h // 8).filter(ImageFilter.GaussianBlur(blur)).resize((w, h), Image.BICUBIC)
    back = ImageEnhance.Brightness(back).enhance(0.82)
    pw = round(src.width * height / src.height)
    art = src.resize((pw, height), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.4, 30, 3))
    x = (w - pw) // 2
    y = round(safe_mid_y - art_y * height)
    back.paste(art, (x, y), feather(pw, height, edge))
    return back


def main() -> None:
    header = Image.open(HERE / "concepts" / "header-a.png").convert("RGB")
    # The d20 spans about 29%-74% of the concept height; safe area y 493-1154 (centre 823).
    out = place(header, 3840, 1646, 1240, 0.52, 823, 150, 40)
    out.save(HERE / "header-3840x1646.png", optimize=True)
    search = Image.open(HERE / "concepts" / "search-a.png").convert("RGB")
    # The three dice span about 18%-68%; safe area y 765-1795 (centre 1280).
    out = place(search, 3840, 2560, 1800, 0.45, 1280, 170, 30)
    out.save(HERE / "search-3840x2560.png", optimize=True)
    for name in ("header-3840x1646.png", "search-3840x2560.png"):
        im = Image.open(HERE / name)
        print(name, im.size, im.mode, (HERE / name).stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
