"""Convert the cast pictures for /leistungen/ki-agenten into web images.

One-off, kept for re-runs (spec docs/superpowers/specs/2026-12-01-ki-agenten-acht-assistenten-design.md).
Files are named by job, never by robot name (trademark check pending).
Run: python scripts/assistenten-bilder.py
"""
from pathlib import Path

import numpy as np
from PIL import Image

CAST = Path("C:/Users/ajdin/Vrelo/Knowledge/marketing/cast")
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images" / "assistenten"
OG = ROOT / "src" / "app" / "leistungen" / "ki-agenten" / "opengraph-image.jpg"

ROBOTS = {
    "marketing": "frei/szene-iskra.png",
    "vertrieb": "frei/szene-henri.png",
    "buchhaltung": "frei/szene-nora.png",
    "buero": "frei/master-rada.png",
    "projektdoku": "frei/szene-edib.png",
    "kundenservice": "frei/szene-mila.png",
    "personal": "frei/master-alma.png",
    "inhaber": "frei/master-odin.png",
}
# The owner's assistant has no drones (Ajdin 2026-12-01). Boxes in source pixels (l, t, r, b).
DROHNEN = {
    "frei/master-odin.png": [(630, 375, 828, 486), (1196, 452, 1410, 556)],
    "v2/team.png": [(1452, 388, 1552, 435), (1668, 408, 1770, 449)],
    "reihe/harmonie.png": [(4322, 220, 4412, 276), (4596, 258, 4712, 312)],
}
# Film stills, cropped 4:3 so no person is in the picture.
SZENEN = {  # name: (source, left, top, height)
    "fuer-dich": ("video/film-real/stills/s08.png", 1030, 240, 1290),
    "fuer-kunden": ("video/film-real/stills/j3.png", 0, 0, 1536),
    "fuer-team": ("video/film-real/stills/j5.png", 340, 0, 1536),
}


def fill(im: Image.Image, boxes: list[tuple[int, int, int, int]]) -> Image.Image:
    """Fill each box smoothly from its border, plus the grain of the strip above it."""
    a = np.asarray(im.convert("RGB")).astype(np.float64)
    rng = np.random.default_rng(1)
    for l, t, r, b in boxes:
        p = a[t - 1 : b + 1, l - 1 : r + 1].copy()
        p[1:-1, 1:-1] = np.concatenate([p[0], p[-1], p[:, 0], p[:, -1]]).mean(axis=0)
        for _ in range(6000):
            p[1:-1, 1:-1] = (p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4
        strip = a[t - 12 : t - 2, l:r]
        grain = np.diff(strip, axis=1).std() / np.sqrt(2)
        p[1:-1, 1:-1] += rng.normal(0, grain, p[1:-1, 1:-1].shape[:2])[..., None]
        a[t:b, l:r] = p[1:-1, 1:-1]
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))


def cutout(rel: str) -> Image.Image:
    im = Image.open(CAST / rel).convert("RGBA")
    # The cut-outs carry a faint haze; render_team.py treats alpha < 50 as empty too.
    a = im.getchannel("A").point(lambda v: 0 if v < 50 else v)
    for box in DROHNEN.get(rel, []):
        a.paste(0, box)
    im.putalpha(a)
    im = im.crop(a.getbbox())
    if im.height > 900:
        im = im.resize((round(im.width * 900 / im.height), 900), Image.LANCZOS)
    return im


def photo(im: Image.Image, width: int, name: str) -> None:
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", "WEBP", quality=80, method=6)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, rel in ROBOTS.items():
        cutout(rel).save(OUT / f"{name}.webp", "WEBP", quality=82, method=6)
    for name, (rel, left, top, height) in SZENEN.items():
        box = (left, top, left + round(height * 4 / 3), top + height)
        photo(Image.open(CAST / rel).convert("RGB").crop(box), 900, name)
    team = fill(Image.open(CAST / "v2/team.png"), DROHNEN["v2/team.png"])
    photo(team, 1600, "team")
    photo(fill(Image.open(CAST / "reihe/harmonie.png"), DROHNEN["reihe/harmonie.png"]), 2000, "reihe")
    # The page's link preview: the team picture at 1200x630.
    h = round(team.width * 630 / 1200)
    t = (team.height - h) // 2
    team.crop((0, t, team.width, t + h)).resize((1200, 630), Image.LANCZOS).save(OG, quality=85)
    for f in sorted(OUT.glob("*.webp")):
        w, h = Image.open(f).size
        print(f"{f.name:22} {w}x{h} {f.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
