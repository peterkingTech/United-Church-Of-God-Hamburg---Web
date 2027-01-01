"""Builds the link-preview image (src/app/opengraph-image.jpg, 1200x630) in the site's own type.

The Hamburg film's opening frame, darkened, with the choir cut-out standing on the right and the vision
verse on the left. Saved as JPEG so it stays well under the ~300 KB that WhatsApp reliably previews.
Fonts (SIL Open Font License) are in scripts/fonts/. Run: python scripts/og_image.py
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "scripts" / "fonts"
W, H = 1200, 630
INK, WHITE, SAND, GREY = (10, 10, 10), (255, 255, 255), (194, 168, 120), (168, 168, 168)


def font(name: str, size: int, weight: int | None = None) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(FONTS / name), size)
    if weight is not None:
        f.set_variation_by_axes([weight] if "Jakarta" in name else [size, weight])
    return f


def tracked(draw: ImageDraw.ImageDraw, xy, text, f, fill, tracking: float) -> float:
    """Draws text letter by letter with extra spacing (uppercase labels); returns the end x."""
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=f, fill=fill)
        x += draw.textlength(ch, font=f) + tracking
    return x


def tight(draw: ImageDraw.ImageDraw, xy, text, f, fill, tracking: float) -> float:
    """Draws a headline with slightly tightened letter spacing, as on the site."""
    x, y = xy
    for i, ch in enumerate(text):
        draw.text((x, y), ch, font=f, fill=fill)
        nxt = text[i + 1] if i + 1 < len(text) else ""
        x += draw.textlength(ch + nxt, font=f) - draw.textlength(nxt, font=f) + tracking
    return x


def main() -> None:
    # Background: first frame of the Hamburg film, covered and darkened towards the text side.
    bg = Image.open(ROOT / "public" / "media" / "hero" / "hamburg-poster.jpg").convert("RGB")
    scale = max(W / bg.width, H / bg.height)
    bg = bg.resize((round(bg.width * scale), round(bg.height * scale)), Image.LANCZOS)
    left, top = (bg.width - W) // 2, (bg.height - H) // 2
    img = bg.crop((left, top, left + W, top + H)).convert("RGBA")
    shade = Image.new("RGBA", (W, H))
    sd = ImageDraw.Draw(shade)
    for x in range(W):
        a = int(235 - 150 * min(1, x / (W * 0.75)))
        sd.line([(x, 0), (x, H)], fill=(*INK, a))
    img = Image.alpha_composite(img, shade)

    # Burgundy glow (the choir's own colour) and the choir on the right.
    glow = Image.new("RGBA", (W, H))
    ImageDraw.Draw(glow).ellipse([640, 150, 1200, 700], fill=(134, 39, 49, 150))
    img = Image.alpha_composite(img, glow.filter(ImageFilter.GaussianBlur(90)))
    choir = Image.open(ROOT / "src" / "assets" / "cutouts" / "choir.webp").convert("RGBA")
    choir.thumbnail((560, 440), Image.LANCZOS)
    cx, cy = 1200 - choir.width - 28, H - choir.height - 10
    floor = Image.new("RGBA", (W, H))
    ImageDraw.Draw(floor).ellipse([cx + 20, H - 40, cx + choir.width - 20, H + 10], fill=(0, 0, 0, 170))
    img = Image.alpha_composite(img, floor.filter(ImageFilter.GaussianBlur(14)))
    img.alpha_composite(choir, (cx, cy))

    # Words on the left.
    d = ImageDraw.Draw(img)
    x0 = 64
    label = font("Inter.ttf", 17, 600)
    d.ellipse([x0, 122, x0 + 8, 130], fill=SAND)
    tracked(d, (x0 + 22, 115), "UNITED CHURCH OF GOD · GRACE ARENA HAMBURG", label, (200, 200, 200), 2.6)

    sans = font("PlusJakartaSans.ttf", 66, 700)
    serif = font("InstrumentSerif-Italic.ttf", 74)
    y = 168
    for line, f, dy in (("That He might", sans, 0), ("have the", sans, 0), ("pre-eminence", serif, -6), ("in all things.", sans, 0)):
        tight(d, (x0, y + dy), line, f, WHITE, -2.2 if f is sans else -0.6)
        y += 74
    tracked(d, (x0, y + 26), "COLOSSIANS 1:18", font("Inter.ttf", 16, 600), SAND, 3.2)

    out = ROOT / "src" / "app" / "opengraph-image.jpg"
    img.convert("RGB").save(out, "JPEG", quality=86, optimize=True, progressive=True)
    print(f"{out.name}: {out.stat().st_size // 1024} kB")


if __name__ == "__main__":
    main()
