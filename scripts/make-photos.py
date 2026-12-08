"""Turn a folder of original photos into site-ready ones.

usage: python3 scripts/make-photos.py <folder with originals> [slot ...]

Originals are matched to slots by file name (hero-table.jpg, story-began.png, ...: the names in images.md, any image extension).
Each is cropped to the slot's ratio, resized to the slot's size from js/data.js (the largest it is ever shown, at 2x) and no bigger,
and written to assets/img/<slot>.jpg as a progressive JPEG. Phone photos are 3 to 8 MB; these come out at 100 to 400 KB, which is what
lets the page have them in place before you scroll to them. Needs Pillow (pip install pillow).
When you replace a photo that is already live, give the new file a new slot filename or expect returning visitors to see the old one once."""
import os, re, sys
from PIL import Image, ImageOps

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
OUT = os.path.join(ROOT, "assets", "img")
QUALITY = 80
HERO_QUALITY = 84      # the hero is looked at closely

slots = {k: (int(w), int(h)) for k, w, h in re.findall(r'"([a-z0-9-]+)":\s*\{\s*n:\s*\d+,\s*w:\s*(\d+),\s*h:\s*(\d+)', open(os.path.join(ROOT, "js", "data.js")).read())}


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


def build(src, name, slot):
    w, h = slots[slot]
    im = ImageOps.exif_transpose(Image.open(os.path.join(src, name))).convert("RGB")
    im = cover(im, w, h)
    dest = os.path.join(OUT, slot + ".jpg")
    im.save(dest, "JPEG", quality=HERO_QUALITY if slot == "hero-table" else QUALITY, optimize=True, progressive=True)
    print(f"{slot:22} {im.size[0]}x{im.size[1]}  {os.path.getsize(dest) // 1024} KB")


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
