/* Page & Pawn · one frame scheduler. Plain JS.
   Every scroll and pointer effect asks for a turn here: all reads (rects, scroll positions) run first, then all writes (styles).
   That keeps one layout per frame instead of one per effect. */
(() => {
  "use strict";
  const R = [], W = [];
  let on = false;
  function run() {
    on = false;
    for (let i = 0; i < R.length; i++) R[i]();                          // reads may queue writes for this same frame
    R.length = 0;
    const w = W.splice(0);
    for (let i = 0; i < w.length; i++) w[i]();
  }
  const sched = () => { if (!on) { on = true; requestAnimationFrame(run); } };
  window.PPFrame = { read(f) { R.push(f); sched(); }, write(f) { W.push(f); sched(); } };
})();

/* Photo markup shared by main.js and gallery.js: AVIF first, the JPG as the fallback every other browser can show (WebP was tried: about the same size as the JPG at this quality, so it is not shipped). */
PP.pic = (key, alt, w, h, attrs) =>
  `<picture><source srcset="assets/img/${key}.avif" type="image/avif">` +
  `<img src="assets/img/${key}.jpg" alt="${alt}" width="${w}" height="${h}" ${attrs} decoding="async"></picture>`;
