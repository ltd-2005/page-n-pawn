"""Turn a folder of original photos into site-ready ones.

usage: python3 scripts/make-photos.py <folder with originals> [slot ...]

Originals are matched to slots by file name (hero-table.jpg, story-began.png, ...: the names in images.md, any image extension).
Each is cropped to the slot's ratio, resized to the slot's size from js/data.js (the largest it is ever shown, at 2x) and no bigger,
and written to assets/img/<slot>.jpg as a progressive JPEG (the fallback) plus <slot>.avif, the smallest encode that scores SSIM >= 0.96 against the resized photo. Phone photos are 3 to 8 MB; these come out at 100 to 400 KB, which is what
lets the page have them in place before you scroll to them. Every original is trimmed first: a white frame (if any) and a 165 px corner at the right and bottom, where the generator's sparkle logo sits.
Needs Pillow and numpy (pip install pillow numpy).
When you replace a photo that is already live, give the new file a new slot filename or expect returning visitors to see the old one once."""
import io, os, re, sys
import numpy as np
from PIL import Image, ImageOps

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "assets", "img")
QUALITY = 80
HERO_QUALITY = 84      # the hero is looked at closely

slots = {k: (int(w), int(h)) for k, w, h in re.findall(r'"([a-z0-9-]+)":\s*\{\s*n:\s*\d+,\s*w:\s*(\d+),\s*h:\s*(\d+)', open(os.path.join(ROOT, "js", "data.js")).read())}


LOGO = 165  # px cut from the right and bottom of every original: the generator's sparkle watermark sits inside that corner


def trim(im):
    """Drop a white frame some originals have, then the watermark corner."""
    a = np.asarray(im)
    white = a.min(axis=2) > 245
    rows = np.where(white.mean(axis=1) <= 0.95)[0]
    cols = np.where(white.mean(axis=0) <= 0.95)[0]
    x0, y0, x1, y1 = cols[0], rows[0], cols[-1] + 1, rows[-1] + 1
    if (x0, y0, x1, y1) != (0, 0, im.size[0], im.size[1]):
        x0, y0, x1, y1 = x0 + 4, y0 + 4, x1 - 4, y1 - 4
    return im.crop((x0, y0, x1 - LOGO, y1 - LOGO))


def cover(im, w, h):
    r = w / h
    W, H = im.size
    if W / H > r:
        nw = round(H * r)
        x = (W - nw) // 2
        im = im.crop((x, 0, x + nw, H))
    else:
        nh = round(W / r)
        y = (H - nh) // 2
        im = im.crop((0, y, W, y + nh))
    return im.resize((w, h), Image.LANCZOS) if im.size[0] > w else im


TARGET = 0.96          # each AVIF / WebP is the smallest encode whose SSIM against the resized photo is at least this
STEPS = {"avif": range(50, 91, 4)}   # WebP was tried too: no smaller than the progressive JPG at this score, so it is not written


def lum(im):
    return np.asarray(im.convert("L"), dtype=np.float64)


def box(a, k=8):
    """Mean over k x k windows (summed-area table)."""
    c = np.pad(a.cumsum(0).cumsum(1), ((1, 0), (1, 0)))
    return (c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]) / (k * k)


def ssim(a, b):
    mx, my = box(a), box(b)
    vx, vy, cv = box(a * a) - mx ** 2, box(b * b) - my ** 2, box(a * b) - mx * my
    return float((((2 * mx * my + 6.5025) * (2 * cv + 58.5225)) / ((mx ** 2 + my ** 2 + 6.5025) * (vx + vy + 58.5225))).mean())


def encode_scored(im, slot):
    ref = lum(im)
    for ext, qs in STEPS.items():
        for q in qs:
            buf = io.BytesIO()
            im.save(buf, ext.upper(), quality=q, **({"speed": 4} if ext == "avif" else {"method": 6}))
            if ssim(ref, lum(Image.open(io.BytesIO(buf.getvalue())))) >= TARGET or q == qs[-1]:
                break
        open(os.path.join(OUT, f"{slot}.{ext}"), "wb").write(buf.getvalue())
        print(f"{'':22} .{ext} q{q}  {len(buf.getvalue()) // 1024} KB")


def build(src, name, slot):
    w, h = slots[slot]
    im = ImageOps.exif_transpose(Image.open(os.path.join(src, name))).convert("RGB")
    im = trim(im)
    im = cover(im, w, h)
    dest = os.path.join(OUT, slot + ".jpg")
    im.save(dest, "JPEG", quality=HERO_QUALITY if slot == "hero-table" else QUALITY, optimize=True, progressive=True)
    print(f"{slot:22} {im.size[0]}x{im.size[1]}  jpg {os.path.getsize(dest) // 1024} KB")
    encode_scored(im, slot)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src, only = sys.argv[1], sys.argv[2:]
    files = {os.path.splitext(f)[0]: f for f in os.listdir(src) if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp", ".heic", ".avif"))}
    todo = [s for s in (only or slots) if s in files]
    for s in only:
        if s not in slots:
            print("not a slot:", s)
    if not todo:
        sys.exit("no originals in that folder match a slot name (see images.md)")
    os.makedirs(OUT, exist_ok=True)
    for s in todo:
        build(src, files[s], s)
    print(f"{len(todo)} of {len(slots)} slots written to assets/img/")
