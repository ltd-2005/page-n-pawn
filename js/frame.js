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
/* Narrow screens get the small AVIF (60% of the width, written by make-photos.py); sizes is the slot's CSS width (the file is 2x), or the whole screen on a phone, so the browser never fetches more than it can show. The hero is preloaded as one file, and footer-skyline has no small one. */
PP.pic = (key, alt, w, h, attrs) => {
  const sm = key !== "hero-table" && PP.BLUR && PP.BLUR[key];
  const set = sm ? `assets/img/${key}-sm.avif ${Math.round(w * 0.6)}w, assets/img/${key}.avif ${w}w` : `assets/img/${key}.avif`;
  const sizes = sm ? ` sizes="(max-width: 700px) 100vw, ${Math.round(w / 2)}px"` : "";
  return `<picture><source srcset="${set}"${sizes} type="image/avif">` +
    `<img src="assets/img/${key}.jpg" alt="${alt}" width="${w}" height="${h}" ${attrs} decoding="async"></picture>`;
};
/* style attribute for a photo frame: its ratio, plus the 24 px preview that shows behind the photo until it has loaded */
PP.frame = (key, m) => `--ar:${m.w}/${m.h}` + (PP.BLUR && PP.BLUR[key] ? `;--blur:url('${PP.BLUR[key]}')` : "");

/* One-at-a-time accordions (packages, house rules, events). Opening an item closes its siblings. Nothing touches the scroll position: scrollY stays exactly where it was (the lists set overflow-anchor: none so the browser does not adjust it either). */
PP.exclusive = (btn, item, siblings, btnSel) => {
  const open = !item.classList.contains("open");
  siblings.forEach(s => { if (s !== item && s.classList.contains("open")) { s.classList.remove("open"); s.querySelector(btnSel)?.setAttribute("aria-expanded", "false"); } });
  item.classList.toggle("open", open); btn.setAttribute("aria-expanded", open);
  return open;
};

/* The stamp's ring text waits for Fraunces (SVG text would otherwise paint in the fallback serif). */
(() => {
  const ok = () => document.documentElement.classList.add("fonts-ok");
  if (!document.fonts || !document.fonts.load) return ok();
  Promise.all([document.fonts.load('700 12.5px "Fraunces"', "nobody is rushed ·"), document.fonts.ready]).then(ok, ok);
  setTimeout(ok, 4000);
})();
