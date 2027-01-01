"""Builds the web copies of the church's photographs.

Reads the originals in brand-source/ (never modified) and writes resized, re-encoded copies
to src/assets/. Group portraits are handled by scripts/cutouts.py (background removal). next/image then serves AVIF/WebP at the sizes each layout needs.
Run: npm run images   (needs Pillow)
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "brand-source" / "website-2019"
OUT = ROOT / "src" / "assets"

# original file -> (web name, longest side)
PHOTOS = {
    "WhatsApp-Image-2019-12-08-at-17.45.29.jpeg": ("christmas-2019/01.jpg", 1600),
    "WhatsApp-Image-2019-12-08-at-17.45.30.jpeg": ("christmas-2019/02.jpg", 1600),
    "WhatsApp-Image-2019-12-08-at-17.45.301.jpeg": ("christmas-2019/03.jpg", 1600),
    "WhatsApp-Image-2019-12-08-at-17.46.49.jpeg": ("christmas-2019/04.jpg", 1600),
    "WhatsApp-Image-2019-12-08-at-17.46.491.jpeg": ("christmas-2019/05.jpg", 1600),
    "WhatsApp-Image-2019-12-08-at-17.48.022.jpeg": ("christmas-2019/06.jpg", 1600),
    "WhatsApp-Image-2019-12-08-at-17.48.023.jpeg": ("christmas-2019/07.jpg", 1600),
    "WhatsApp-Image-2019-12-08-at-17.48.025.jpeg": ("christmas-2019/08.jpg", 1600),
    "WhatsApp-Image-2019-12-08-at-17.50.05.jpeg": ("christmas-2019/09.jpg", 1600),
    "WhatsApp-Image-2019-12-08-at-17.50.051.jpeg": ("christmas-2019/10.jpg", 1600),
}


def main() -> None:
    for name, (target, longest) in PHOTOS.items():
        src = SRC / name
        dst = OUT / target
        dst.parent.mkdir(parents=True, exist_ok=True)
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        im.thumbnail((longest, longest), Image.LANCZOS)
        im.save(dst, "JPEG", quality=84, optimize=True, progressive=True)
        print(f"{target}: {im.size[0]}x{im.size[1]}")

    # Official logo: artwork kept exactly as published (GIF, 138x175). For the web copy only the white
    # background outside the oval is made transparent (flood fill from the corners), so the emblem sits
    # cleanly on dark and light sections.
    logo = Image.open(SRC / "logo.gif").convert("RGBA")
    w, h = logo.size
    for corner in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
        ImageDraw.floodfill(logo, corner, (255, 255, 255, 0), thresh=48)
    (OUT / "brand").mkdir(parents=True, exist_ok=True)
    logo.save(OUT / "brand" / "logo.png")

    # App icons: the logo centred on white.
    for size, path in ((512, ROOT / "src" / "app" / "icon.png"), (180, ROOT / "src" / "app" / "apple-icon.png")):
        canvas = Image.new("RGBA", (size, size), (255, 255, 255, 255))
        mark = logo.copy()
        mark.thumbnail((int(size * 0.86), int(size * 0.86)), Image.LANCZOS)
        canvas.alpha_composite(mark, ((size - mark.size[0]) // 2, (size - mark.size[1]) // 2))
        canvas.convert("RGB").save(path)
    # favicon.ico (16, 32 and 48 px): still the first file many apps, crawlers and search engines ask for.
    ico = Image.new("RGBA", (256, 256), (255, 255, 255, 255))
    mark = logo.copy()
    mark.thumbnail((236, 236), Image.LANCZOS)
    ico.alpha_composite(mark, ((256 - mark.size[0]) // 2, (256 - mark.size[1]) // 2))
    ico.save(ROOT / "src" / "app" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    print("brand/logo.png, icon.png, apple-icon.png, favicon.ico")


if __name__ == "__main__":
    main()
