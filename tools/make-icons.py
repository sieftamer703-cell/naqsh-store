#!/usr/bin/env python3
"""Generate the Naqsh app icons and iOS launch screens from img/logo.jpg.

Run from the repo root:  python3 tools/make-icons.py
Needs Pillow + numpy. Re-run after the logo changes; nothing else to rebuild.
"""
from PIL import Image, ImageFilter
import numpy as np, os

LOGO   = 'img/logo.jpg'
TILE   = (74, 57, 49)      # the logo's own brown, sampled from img/logo.jpg
SPLASH = (43, 28, 21)      # --esp, the site's deep espresso
CREAM  = (250, 245, 236)   # --cream

# the نقش mark inside logo.jpg (measured, +4px breathing room)
BOX = (272, 360, 371, 415)

def mark_alpha():
    crop = Image.open(LOGO).convert('RGB').crop(BOX)
    L = np.asarray(crop.convert('L')).astype(np.float32)
    a = np.clip((L - 95.0) / (195.0 - 95.0), 0, 1)          # keep the original anti-aliasing
    return Image.fromarray((a * 255).astype(np.uint8), 'L')

ALPHA = mark_alpha()

def scaled(frac_w, canvas_w, blur=0.7):
    w = int(canvas_w * frac_w)
    h = max(1, int(ALPHA.height * w / ALPHA.width))
    return ALPHA.resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(blur))

def icon(px, frac, path):
    im = Image.new('RGB', (px, px), TILE)
    m = scaled(frac, px)
    im.paste(Image.new('RGB', m.size, CREAM), ((px - m.width) // 2, (px - m.height) // 2), m)
    im.save(path, optimize=True)
    print('wrote', path, im.size)

def splash(w, h, frac, path):
    im = Image.new('RGB', (w, h), SPLASH)
    m = scaled(frac, w)
    im.paste(Image.new('RGB', m.size, CREAM), ((w - m.width) // 2, int(h * 0.46) - m.height // 2), m)
    im.save(path, optimize=True)
    print('wrote', path, im.size)

if __name__ == '__main__':
    os.makedirs('icons', exist_ok=True); os.makedirs('splash', exist_ok=True)
    icon(192, 0.60, 'icons/icon-192.png')
    icon(512, 0.60, 'icons/icon-512.png')
    icon(180, 0.60, 'icons/apple-touch-icon-180.png')
    icon(32,  0.74, 'icons/favicon-32.png')
    icon(192, 0.44, 'icons/maskable-192.png')   # inside the adaptive-icon safe zone
    icon(512, 0.44, 'icons/maskable-512.png')
    for w, h in [(750,1334),(828,1792),(1125,2436),(1170,2532),(1179,2556),
                 (1242,2688),(1284,2778),(1290,2796),(1320,2868)]:
        splash(w, h, 0.30, f'splash/splash-{w}x{h}.png')
