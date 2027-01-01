"""Removes the background from the church's group portraits.

Reads originals from brand-source/website-2019/ (never modified) and writes transparent WebP
cut-outs to src/assets/cutouts/. Uses an ISNet / U2Net human-segmentation ONNX model (the models
published with the open-source `rembg` project), refined with a guided filter so hair and
edges stay soft.

Usage: python scripts/cutouts.py <model_dir> [slug]   (slug: regenerate one portrait only)
"""

import colorsys
import json
import sys
from pathlib import Path

import cv2
import numpy as np
import onnxruntime as ort

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "brand-source" / "website-2019"
OUT = ROOT / "src" / "assets" / "cutouts"

JOBS = {
    "IMG_1727-scaled.jpg": "choir",
    "IMG_1669-scaled.jpg": "children-youth",
    "IMG_1677-scaled.jpg": "men",
    "IMG_1698-scaled.jpg": "women",
    "IMG_1741-scaled.jpg": "group-1741",
    "IMG_1750-scaled.jpg": "group-1750",
    "IMG_1760-scaled.jpg": "group-1760",
    "IMG_1767-scaled.jpg": "group-1767",
    "cropped-DSC_0048-e1569262587231.jpg": "welcome-couple",
}


# Leftover objects found by eye, per photo: (x0, y0, x1, y1) as fractions of the final cut-out, and
# which pixels inside the box are removed, so the people beside an object are never touched.
#   nonred: anything that is not burgundy robe   grey: low-saturation (chairs, stands, metal)
#   bright: light, low-saturation (wall, shelf)   dark: near-black or grey (chair covers)
#   tan: wood (lectern, shelf)   all: everything in the box (used only where no person reaches into it)
CLEAN = {
    "choir": [(0.862, 0.10, 1.0, 0.20, "nonred"), (0.86, 0.18, 1.0, 0.27, "nonred"), (0.885, 0.13, 1.0, 0.21, "all"), (0.845, 0.12, 1.0, 0.22, "tan"), (0.845, 0.12, 1.0, 0.22, "grey"), (0.085, 0.36, 0.13, 0.41, "bright")],
    "women": [(0.93, 0.45, 1.0, 0.88, "grey"), (0.935, 0.40, 1.0, 0.93, "dark"), (0.952, 0.10, 1.0, 0.88, "all"), (0.86, 0.14, 0.9, 0.18, "bright"), (0.0, 0.75, 0.025, 1.0, "grey"), (0.655, 0.12, 0.725, 0.17, "bright")],
    "children-youth": [(0.742, 0.11, 0.764, 0.21, "grey")],
    "men": [(0.33, 0.07, 0.36, 0.13, "bright")],
}


def clean(rgba: np.ndarray, slug: str) -> None:
    h, w = rgba.shape[:2]
    rgb = rgba[..., :3].astype(np.int16)
    hsv = cv2.cvtColor(rgba[..., :3], cv2.COLOR_RGB2HSV).astype(np.int16)
    for x0, y0, x1, y1, mode in CLEAN.get(slug, []):
        ys, xs = slice(int(y0 * h), int(y1 * h)), slice(int(x0 * w), int(x1 * w))
        r, g, b = rgb[ys, xs, 0], rgb[ys, xs, 1], rgb[ys, xs, 2]
        sat, val = hsv[ys, xs, 1], hsv[ys, xs, 2]
        if mode == "nonred":
            kill = ~((r > g + 25) & (r > b + 10))
        elif mode == "grey":
            kill = sat < 45
        elif mode == "tan":
            hue = hsv[ys, xs, 0]
            kill = (hue >= 8) & (hue <= 30) & (val > 90)
        elif mode == "all":
            kill = np.ones_like(sat, dtype=bool)
        elif mode == "dark":
            kill = (val < 90) | (sat < 45)
        else:
            kill = (val > 140) & (sat < 90)
        kill = cv2.dilate(kill.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
        a = rgba[ys, xs, 3]
        a[kill] = 0


# Art direction: where the dominant colour is not the best fit, the key colour is chosen by eye from
# the photo (the women's gold head wraps, the children's denim, the men's dark suits).
TONE_OVERRIDE = {"children-youth": "#2f4f7f", "women": "#b08a4a", "men": "#3d4a5c"}


def shades(rgb: np.ndarray) -> dict:
    hh, ll, ss = colorsys.rgb_to_hls(*(rgb / 255))
    hexc = lambda l, s_: "#%02x%02x%02x" % tuple(int(round(v * 255)) for v in colorsys.hls_to_rgb(hh, l, s_))
    return {
        "base": hexc(ll, ss),
        "deep": hexc(0.11, min(ss, 0.5)),
        "glow": hexc(0.34, min(ss, 0.55)),
        "soft": hexc(0.92, min(ss, 0.5)),
        "mist": hexc(0.86, min(ss, 0.45)),
    }


def tone(rgba: np.ndarray, slug: str = "") -> dict:
    """The photo's dominant clothing colour (or its art-directed override), and backdrop shades from it."""
    if slug in TONE_OVERRIDE:
        h = TONE_OVERRIDE[slug].lstrip("#")
        return shades(np.array([int(h[i : i + 2], 16) for i in (0, 2, 4)], np.float32))
    px = rgba[rgba[..., 3] > 200][:, :3]
    hsv = cv2.cvtColor(px.reshape(-1, 1, 3), cv2.COLOR_RGB2HSV).reshape(-1, 3).astype(np.float32)
    keep = (hsv[:, 1] > 70) & (hsv[:, 2] > 50)
    # Skip skin tones (orange-brown hues of moderate saturation) so the clothing decides.
    skin = (hsv[:, 0] >= 4) & (hsv[:, 0] <= 22) & (hsv[:, 1] < 170)
    cand = px[keep & ~skin].astype(np.float32)
    if len(cand) < 500:
        cand = px[keep].astype(np.float32)
    crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 1.0)
    _, labels, centers = cv2.kmeans(cand[::7], 5, None, crit, 3, cv2.KMEANS_PP_CENTERS)
    counts = np.bincount(labels.ravel(), minlength=5)
    best, score = centers[0], -1.0
    for c, n in zip(centers, counts):
        hh, ll, ss = colorsys.rgb_to_hls(*(c / 255))
        sc = n * (0.3 + ss)
        if sc > score:
            best, score = c, sc
    return shades(best)


def run(session: ort.InferenceSession, rgb: np.ndarray, size: int, mean, std) -> np.ndarray:
    x = cv2.resize(rgb, (size, size), interpolation=cv2.INTER_AREA).astype(np.float32) / 255.0
    x = (x - np.array(mean, np.float32)) / np.array(std, np.float32)
    x = x.transpose(2, 0, 1)[None]
    out = session.run(None, {session.get_inputs()[0].name: x})[0][0][0]
    out = (out - out.min()) / max(1e-6, out.max() - out.min())
    return cv2.resize(out, (rgb.shape[1], rgb.shape[0]), interpolation=cv2.INTER_CUBIC)


def guided(guide: np.ndarray, src: np.ndarray, r: int, eps: float) -> np.ndarray:
    """He et al. guided filter (grey guide): snaps a coarse mask to the photo's real edges."""
    I = cv2.cvtColor(guide, cv2.COLOR_RGB2GRAY).astype(np.float32) / 255.0
    box = lambda a: cv2.boxFilter(a, -1, (r, r))
    mI, mp = box(I), box(src)
    a = (box(I * src) - mI * mp) / (box(I * I) - mI * mI + eps)
    b = mp - a * mI
    return box(a) * I + box(b)


def main(model_dir: str, only: str | None = None) -> None:
    opts = ort.SessionOptions()
    isnet = ort.InferenceSession(str(Path(model_dir) / "isnet-general-use.onnx"), opts, providers=["CPUExecutionProvider"])
    human = ort.InferenceSession(str(Path(model_dir) / "u2net_human_seg.onnx"), opts, providers=["CPUExecutionProvider"])
    OUT.mkdir(parents=True, exist_ok=True)
    tones_path = ROOT / "src" / "content" / "cutout-tones.json"
    tones: dict = json.loads(tones_path.read_text(encoding="utf-8")) if tones_path.exists() else {}

    for name, slug in JOBS.items():
        if only and slug != only:
            continue
        bgr = cv2.imread(str(SRC / name))
        rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
        # Two models vote: ISNet has the better edges, the human model the better sense of "person".
        m1 = run(isnet, rgb, 1024, (0.5, 0.5, 0.5), (1.0, 1.0, 1.0))
        m2 = run(human, rgb, 320, (0.485, 0.456, 0.406), (0.229, 0.224, 0.225))
        # The outlines are reliable but the interiors of back rows are not, so: take the silhouette,
        # fill everything inside it (no person may lose a face), and keep softness only at the edge.
        sil = ((m1 > 0.08) | (m2 > 0.35)).astype(np.uint8)
        sil = cv2.morphologyEx(sil, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
        n, labels, stats, _ = cv2.connectedComponentsWithStats(sil, 8)
        if n > 1:
            areas = stats[1:, cv2.CC_STAT_AREA]
            keep = np.isin(labels, [i for i, a in enumerate(areas, start=1) if a > 0.01 * areas.max()])
            sil = keep.astype(np.uint8)
        # Fill holes: background regions not connected to the image border.
        flood = sil.copy() * 255
        h, w = flood.shape
        ff = np.zeros((h + 2, w + 2), np.uint8)
        for seed in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
            if flood[seed[1], seed[0]] == 0:
                cv2.floodFill(flood, ff, seed, 128)
        sil = ((flood == 255) | (flood == 0)).astype(np.uint8)
        # Soft edge: guided filter on the solid silhouette, then the inside forced fully opaque.
        m = guided(rgb, sil.astype(np.float32), r=7, eps=2e-3)
        m = np.clip((m - 0.3) / 0.4, 0, 1)
        inner = cv2.erode(sil, np.ones((9, 9), np.uint8)).astype(bool)
        m[inner] = 1.0
        # Remove leftover wall: pixels both models doubt that are wall-coloured (pure white, or the hall's purple).
        hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV).astype(np.int16)
        hue, sat, val = hsv[..., 0], hsv[..., 1], hsv[..., 2]
        conf = np.maximum(m1, m2)
        # Only near the group's outer edge: deep inside it, white shirts and light jackets are people.
        edge = cv2.distanceTransform(sil, cv2.DIST_L2, 5) < 45
        wall = edge & (conf < 0.3) & (((val > 222) & (sat < 22)) | ((hue > 135) & (hue < 170) & (sat > 70)))
        wall = cv2.morphologyEx(wall.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
        m = m * (1 - cv2.GaussianBlur(wall.astype(np.float32), (7, 7), 0))
        # Floor and its shadows: low in the frame, dark, grey, and doubted by both models.
        yy = np.arange(m.shape[0])[:, None] / m.shape[0]
        floor = (yy > 0.68) & (val < 80) & (sat < 70) & (conf < 0.5)
        floor = cv2.morphologyEx(floor.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
        m = m * (1 - cv2.GaussianBlur(floor.astype(np.float32), (9, 9), 0))
        # Pull the edge in by a pixel so no wall colour fringes show on dark backgrounds.
        m = cv2.erode(m, np.ones((3, 3), np.uint8))
        alpha = (m * 255).astype(np.uint8)

        ys, xs = np.where(alpha > 10)
        pad = 12
        y0, y1 = max(0, ys.min() - pad), min(alpha.shape[0], ys.max() + pad)
        x0, x1 = max(0, xs.min() - pad), min(alpha.shape[1], xs.max() + pad)
        rgba = np.ascontiguousarray(np.dstack([rgb, alpha])[y0:y1, x0:x1])
        clean(rgba, slug)
        tones[slug] = tone(rgba, slug)
        h, w = rgba.shape[:2]
        scale = min(1.0, 2000 / max(h, w))
        if scale < 1:
            rgba = cv2.resize(rgba, (int(w * scale), int(h * scale)), interpolation=cv2.INTER_AREA)
        # WebP with transparency: about a tenth of the PNG size, so static hosting stays fast.
        from PIL import Image

        im = Image.fromarray(rgba, "RGBA")
        im.thumbnail((1800, 1800), Image.LANCZOS)
        im.save(OUT / f"{slug}.webp", "WEBP", quality=84, method=6, alpha_quality=90)
        if slug == "choir":  # small PNG for the share image (the image renderer reads PNG)
            og = im.copy()
            og.thumbnail((700, 700), Image.LANCZOS)
            (ROOT / "src" / "assets" / "og").mkdir(parents=True, exist_ok=True)
            og.save(ROOT / "src" / "assets" / "og" / "choir.png", optimize=True)
        print(f"{slug}: {rgba.shape[1]}x{rgba.shape[0]} tone {tones[slug]['base']}")

    tones_path.write_text(json.dumps(tones, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
