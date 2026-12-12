# Hero 3D centrepiece

- `hero3d.src.js` is the source. `js/hero3d.js` is its bundle (three.js included, about 650 KB, 165 KB gzipped) and loads only after the page has loaded, never for reduced motion, Save-Data, 2G or when WebGL is missing.
- Model: `assets/models/hero-box.glb`. Poster: `assets/img/hero-cutout.webp` (1200 × 900, transparent), a still render of the same model in its resting pose.

## Rebuild the bundle (in a scratch folder, nothing is added to the repo)
    npm i three esbuild
    cp scripts/hero3d/hero3d.src.js .
    npx esbuild hero3d.src.js --bundle --format=iife --minify --target=es2019 --outfile=../js/hero3d.js

## Change the model
1. Optimise it with glTF-Transform: dedup, flatten, join, weld, simplify, textureCompress (1024 px JPEG), prune, quantize, meshopt (the original 8 MB box became 1.5 MB).
2. Save it as `assets/models/hero-box.glb`. If the shape is very different, adjust `BASE` (resting pitch and yaw) at the top of the source and rebuild.
3. Re-render the poster: open a page with a 1600 × 1200 canvas, call `PPHero3D.start({ canvas, url, still: true, onReady })`, then `handle.still(1600, 1200)` returns a transparent PNG data URL. Resize to 1200 × 900 and save as WebP.
