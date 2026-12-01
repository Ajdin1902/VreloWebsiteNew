"""Convert the cast pictures for /leistungen/ki-agenten into web images.

One-off, kept for re-runs (spec docs/superpowers/specs/2026-12-01-ki-agenten-acht-assistenten-design.md).
Files are named by job, never by robot name (trademark check pending).
Run: python scripts/assistenten-bilder.py
"""
from pathlib import Path
from PIL import Image

CAST = Path("C:/Users/ajdin/Vrelo/Knowledge/marketing/cast")
OUT = Path(__file__).resolve().parent.parent / "public" / "images" / "assistenten"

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
PHOTOS = {  # name: (source, max width, keep alpha)
    "team": ("v2/team.png", 1600, False),
    "fuer-dich": ("v2/inhaber.png", 900, False),
    "fuer-kunden": ("v2/kundin.png", 900, False),
    "fuer-team": ("v2/buero.png", 900, False),
    "reihe": ("reihe/harmonie.png", 2000, True),
}


def cutout(src: Path) -> Image.Image:
    im = Image.open(src).convert("RGBA")
    # The cut-outs carry a faint haze; render_team.py treats alpha < 50 as empty too.
    a = im.getchannel("A").point(lambda v: 0 if v < 50 else v)
    im.putalpha(a)
    im = im.crop(a.getbbox())
    if im.height > 900:
        im = im.resize((round(im.width * 900 / im.height), 900), Image.LANCZOS)
    return im


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, rel in ROBOTS.items():
        cutout(CAST / rel).save(OUT / f"{name}.webp", "WEBP", quality=82, method=6)
    for name, (rel, width, alpha) in PHOTOS.items():
        im = Image.open(CAST / rel).convert("RGBA" if alpha else "RGB")
        if im.width > width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        im.save(OUT / f"{name}.webp", "WEBP", quality=80, method=6)
    for f in sorted(OUT.glob("*.webp")):
        w, h = Image.open(f).size
        print(f"{f.name:22} {w}x{h} {f.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
