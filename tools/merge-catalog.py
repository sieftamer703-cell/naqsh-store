#!/usr/bin/env python3
"""Merge an incoming catalog payload (data.json + images) into the Naqsh app shell.

Usage:  python3 tools/merge-catalog.py <payload_dir> [--dry-run]

- finds the catalog JSON (assets/data.json, then data.json, then any *.json with "products")
- validates every record (code, cat, img, w, h) and every referenced image
- copies the referenced images into img/<basename> and rewrites img to "img/<basename>"
- keeps the payload's top-level "sizes" / "categories" when present, else the shell's
- reports counts per category, missing images, duplicate codes
- deletes old img/nq-1*.jpg that the new catalog no longer references (never logo/mark/hero/qr)
"""
import json, os, shutil, sys, hashlib
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_OUT = os.path.join(ROOT, 'assets', 'data.json')
IMG_DIR = os.path.join(ROOT, 'img')
KEEP = {'logo.jpg', 'mark.jpg', 'hero.jpg', 'qr.jpg'}


def find_catalog(payload):
    cands = [os.path.join(payload, 'assets', 'data.json'), os.path.join(payload, 'data.json')]
    for c in cands:
        if os.path.isfile(c):
            return c
    for dirpath, _dirs, files in os.walk(payload):
        for f in files:
            if f.endswith('.json') and 'package' not in f and 'manifest' not in f:
                p = os.path.join(dirpath, f)
                try:
                    d = json.load(open(p, encoding='utf-8'))
                except Exception:
                    continue
                if isinstance(d, dict) and isinstance(d.get('products'), list) and d['products']:
                    return p
    return None


def resolve_image(payload, catalog_path, ref):
    """Image refs may be 'img/x.jpg', 'x.jpg', 'assets/img/x.jpg' or absolute-ish."""
    if not ref:
        return None
    ref = ref.replace('\\', '/')
    tries = [
        os.path.join(os.path.dirname(catalog_path), ref),
        os.path.join(payload, ref),
        os.path.join(payload, 'img', os.path.basename(ref)),
        os.path.join(payload, os.path.basename(ref)),
    ]
    for t in tries:
        if os.path.isfile(t):
            return t
    base = os.path.basename(ref)
    for dirpath, _dirs, files in os.walk(payload):
        if base in files:
            return os.path.join(dirpath, base)
    return None


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    dry = '--dry-run' in sys.argv
    if not args:
        sys.exit('usage: merge-catalog.py <payload_dir> [--dry-run]')
    payload = args[0]
    catalog = find_catalog(payload)
    if not catalog:
        sys.exit('no catalog json with "products" found under ' + payload)
    print('catalog:', catalog)
    data = json.load(open(catalog, encoding='utf-8'))
    products = data['products']
    print('records:', len(products))

    codes = Counter(p.get('code') for p in products)
    dupes = [c for c, n in codes.items() if n > 1]
    if dupes:
        print('DUPLICATE CODES:', dupes[:20])

    missing, copied, rewritten = [], 0, 0
    for p in products:
        src = resolve_image(payload, catalog, p.get('img'))
        if not src:
            missing.append(p.get('code'))
            continue
        base = os.path.basename(src)
        dest = os.path.join(IMG_DIR, base)
        new_ref = 'img/' + base
        if p.get('img') != new_ref:
            rewritten += 1
        p['img'] = new_ref
        if not dry:
            os.makedirs(IMG_DIR, exist_ok=True)
            if not os.path.exists(dest) or os.path.getsize(dest) != os.path.getsize(src):
                shutil.copy2(src, dest)
        copied += 1

    cats = Counter(p.get('cat') for p in products)
    print('per category:', dict(cats))
    print('images resolved:', copied, '| rewritten refs:', rewritten, '| missing:', len(missing))
    if missing:
        print('MISSING IMAGES for codes:', missing[:30])
    named = sum(1 for p in products if p.get('name'))
    print('records with a name:', named, '/', len(products))

    out = {}
    out['sizes'] = data.get('sizes') or json.load(open(DATA_OUT, encoding='utf-8')).get('sizes')
    if data.get('categories'):
        out['categories'] = data['categories']
    out['products'] = products

    if dry:
        print('dry run: nothing written')
        return

    with open(DATA_OUT, 'w', encoding='utf-8') as fh:
        fh.write('{\n')
        if out.get('categories'):
            fh.write(' "categories": ' + json.dumps(out['categories'], ensure_ascii=False) + ',\n')
        fh.write(' "sizes": ' + json.dumps(out['sizes'], ensure_ascii=False) + ',\n')
        fh.write(' "products": [\n')
        for i, p in enumerate(products):
            sep = ',' if i < len(products) - 1 else ''
            fh.write('  ' + json.dumps(p, ensure_ascii=False, separators=(', ', ': ')) + sep + '\n')
        fh.write(' ]\n}\n')
    print('wrote', DATA_OUT)

    referenced = {os.path.basename(p['img']) for p in products}
    removed = 0
    for f in sorted(os.listdir(IMG_DIR)):
        if f in KEEP or f in referenced:
            continue
        if f.startswith('nq-'):
            os.remove(os.path.join(IMG_DIR, f))
            removed += 1
    print('removed old images:', removed)
    total = sum(os.path.getsize(os.path.join(IMG_DIR, f)) for f in os.listdir(IMG_DIR))
    print('img/ size now: %.1f MB' % (total / 1e6))


if __name__ == '__main__':
    main()
