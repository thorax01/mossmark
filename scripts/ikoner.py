"""Ritar appikonerna icon-192.png och icon-512.png (kör: python scripts/ikoner.py).

Ikonen är pixelkonst: en glödande ljussten mellan två träd på en mossig kulle.
"""
from pathlib import Path
from PIL import Image, ImageDraw

MAPP = Path(__file__).resolve().parent.parent

FARGER = {
    "k": "#1b1b2a", "G": "#2f6b3a", "g": "#4f9a48", "l": "#8ccf5a",
    "c": "#6fc1e0", "C": "#b8e6f2", "w": "#f4efe0", "b": "#3b6fb6",
    "n": "#7a4a2a", "y": "#f2d15f",
}

# 16x16 pixlar, "." = bakgrund
BILD = [
    "................",
    "...........y....",
    "..y.............",
    ".......kk.......",
    "......kCwk......",
    ".....kcCCwk.....",
    ".GG..kbcCCk..GG.",
    "GggG.kbccCk.GggG",
    "GglG..kbck..GglG",
    "GggG...kk...GggG",
    ".GG...........G.",
    ".nn....yy....nn.",
    "gnngggggggggnnng",
    "gglggggggglggggg",
    "GgggGggglggggGgg",
    "GGGGGGGGGGGGGGGG",
]


def rita(storlek):
    img = Image.new("RGB", (storlek, storlek), "#17241a")
    d = ImageDraw.Draw(img)
    # Ljust sken bakom stenen
    m = storlek / 2
    for r, f in ((0.42, "#1f3322"), (0.30, "#28422b"), (0.19, "#335a37")):
        d.ellipse([m - r * storlek, storlek * 0.34 - r * storlek, m + r * storlek, storlek * 0.34 + r * storlek], fill=f)
    # Pixelbilden får plats inom "säker zon" för runda ikoner (80 %)
    px = storlek * 0.8 / 16
    x0 = y0 = storlek * 0.1
    for y, rad in enumerate(BILD):
        for x, ch in enumerate(rad):
            if ch == ".":
                continue
            d.rectangle([x0 + x * px, y0 + y * px, x0 + (x + 1) * px - 1, y0 + (y + 1) * px - 1], fill=FARGER[ch])
    # Fyll ut marken till kanten
    d.rectangle([0, y0 + 15 * px, storlek, storlek], fill=FARGER["G"])
    img.save(MAPP / f"icon-{storlek}.png")


for st in (192, 512):
    rita(st)
