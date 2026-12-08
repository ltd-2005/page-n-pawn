/* Page & Pawn · welcome screen timing. Shows once per visit (the inline script in <head> decides), never for reduced motion.
   0 to 3.2 s the scene plays, 3.2 to 4.0 s the curtain opens. Click, tap or any key skips straight to the curtain.
   The page, fonts and photos keep loading behind it. Silent: nothing here touches audio. */
(() => {
  const root = document.documentElement, el = document.getElementById("splash");
  if (!el) return;
  if (!root.classList.contains("sp")) { el.remove(); return; }
  const SCENE = 3200, OPEN = 800, HERO_AT = 300;
  let exiting = false;
  function exit() {
    if (exiting) return; exiting = true;
    removeEventListener("pointerdown", exit); removeEventListener("keydown", exit);
    el.classList.add("sp-exit");
    root.classList.remove("sp-lock");                       // scrolling is free as the curtain moves; the gutter was reserved, so nothing jumps
    setTimeout(() => { root.classList.add("sp-go"); dispatchEvent(new Event("pp:hero")); }, HERO_AT);
    setTimeout(() => { el.remove(); root.classList.remove("sp"); }, OPEN);
  }
  addEventListener("pointerdown", exit); addEventListener("keydown", exit);
  setTimeout(exit, SCENE);
})();
