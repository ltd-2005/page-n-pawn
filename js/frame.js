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
