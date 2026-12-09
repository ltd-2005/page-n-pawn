/* Page & Pawn · page lock without losing the scrollbar.
   Panels, the booking drawer, the lightbox and the welcome screen used to set overflow:hidden on the page, which removed the bar.
   Now the bar is always drawn (css/scrollbar.css) and this file only holds the page still while body.locked or html.sp-lock is on:
   scroll.js already ignores the wheel, and anything else that moves the page (bar drag, keys, touch) is put straight back. */
(() => {
  "use strict";
  const root = document.documentElement, body = document.body;
  let held = null;
  const locked = () => body.classList.contains("locked") || root.classList.contains("sp-lock");
  const sync = () => { if (locked()) { if (held === null) held = scrollY; } else held = null; };
  const mo = new MutationObserver(sync);
  mo.observe(body, { attributes: true, attributeFilter: ["class"] });
  mo.observe(root, { attributes: true, attributeFilter: ["class"] });
  addEventListener("scroll", () => { if (held !== null && Math.abs(scrollY - held) > 0.5) scrollTo({ top: held, behavior: "instant" }); }, { passive: true });
  sync();
})();
