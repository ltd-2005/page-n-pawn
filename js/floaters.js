/* Page & Pawn · floating objects. Plain JS, no libraries.
   Each object is a transparent PNG cutout (assets/img/obj/<key>.png, listed in PP.OBJECTS) with a flat placeholder drawn until the file exists.
   PPFloat.art(key) gives the markup and swaps the PNG in once it has loaded and decoded; js/decor.js uses it for the margin objects in the other sections.
   The hero gets its own layer below: positions are percentages of the stage and sit in the gaps between the headline, the cutout, the photos, the text block and the buttons,
   so nothing covers text or a control. Objects are decorative (aria-hidden, no pointer events). No cursor follow.
   Depth: each object drifts on a slow loop (transform) and shifts with scroll by its own factor (individual translate, same --drift variable as the rest of the hero), nearer ones more.
   Scroll is read once and written once per frame through PPFrame. Reduced motion: still, no scroll shift. */
(() => {
  "use strict";
  const S = (vb, body) => `<svg viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
  const L = "rgba(250,245,234,.85)";
  const ART = {
    "meeple-red": S("0 0 40 40", `<path fill="var(--c,#D6452F)" d="M20 4a6 6 0 0 1 6 6c0 2-1 3-2 4l9 4c2 1 3 3 1 5l-6 1 4 12h-8l-4-8-4 8H8l4-12-6-1c-2-2-1-4 1-5l9-4c-1-1-2-2-2-4a6 6 0 0 1 6-6z"/>`),
    "die-d6": S("0 0 40 40", `<rect x="5" y="5" width="30" height="30" rx="7" fill="#fffaf0" stroke="rgba(43,29,22,.25)" stroke-width="1.5"/><g fill="var(--c,#D6452F)"><circle cx="13" cy="13" r="3"/><circle cx="27" cy="13" r="3"/><circle cx="20" cy="20" r="3"/><circle cx="13" cy="27" r="3"/><circle cx="27" cy="27" r="3"/></g>`),
    "pawns": S("0 0 40 40", `<path fill="var(--c,#3B5C8A)" d="M20 4a6 6 0 0 1 3.6 10.8c2 1.4 3.4 4 3.4 7.2 0 2-.6 3.6-1.4 5H29l3 5v2H8v-2l3-5h3.4C13.6 25.6 13 24 13 22c0-3.2 1.4-5.8 3.4-7.2A6 6 0 0 1 20 4z"/>`),
    "teacup": S("0 0 48 40", `<g fill="none" stroke="var(--c,#3D2A20)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 18h26v8a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 26z" fill="rgba(250,245,234,.9)"/><path d="M34 21h3a4 4 0 0 1 0 8h-4"/><path d="M16 12c-2-3 2-4 0-8M24 12c-2-3 2-4 0-8"/></g>`),
    "book": S("0 0 40 48", `<rect x="6" y="4" width="28" height="40" rx="3" fill="var(--c,#2F5D50)"/><rect x="6" y="4" width="5" height="40" rx="2" fill="rgba(0,0,0,.2)"/><path d="M16 14h14M16 20h10" stroke="${L}" stroke-width="2" stroke-linecap="round"/><path d="M27 4v14l3-3 3 3V4z" fill="#E4A92F"/>`),
    "cards": S("0 0 36 48", `<rect x="4" y="4" width="28" height="40" rx="4" fill="#fffaf0" stroke="rgba(43,29,22,.25)" stroke-width="1.5"/><path d="M18 31c-8-5-8-11-3.5-11 2 0 3 1.2 3.5 2.4.5-1.2 1.5-2.4 3.5-2.4C26 20 26 26 18 31z" fill="var(--c,#D6452F)"/><circle cx="10" cy="11" r="2" fill="var(--c,#D6452F)"/>`),
    "bookmark": S("0 0 40 52", `<path fill="var(--c,#E4A92F)" d="M5 0h30v52l-15-9-15 9z"/><path d="M12 14h16M12 21h11" stroke="${L}" stroke-width="2.4" stroke-linecap="round"/>`),
    "token-stack": S("0 0 40 40", `<circle cx="20" cy="20" r="16" fill="var(--c,#E4A92F)"/><circle cx="20" cy="20" r="11" fill="none" stroke="${L}" stroke-width="2" stroke-dasharray="3 3"/>`),
    "die-d20": S("0 0 40 40", `<path d="M20 3l15 9v16l-15 9-15-9V12z" fill="var(--c,#2F5D50)"/><path d="M20 3l15 9-15 6-15-6zM20 18v19M5 12l15 6M35 12l-15 6" fill="none" stroke="${L}" stroke-width="1.6" stroke-linejoin="round"/>`),
    "book-stack": S("0 0 48 40", `<rect x="6" y="26" width="36" height="9" rx="2" fill="#3B5C8A"/><rect x="9" y="16" width="32" height="9" rx="2" fill="#F4ECDD" stroke="rgba(43,29,22,.25)"/><rect x="5" y="6" width="34" height="9" rx="2" fill="var(--c,#D6452F)"/><path d="M12 30h14M14 20h12M11 10h14" stroke="${L}" stroke-width="1.6" stroke-linecap="round"/>`),
    "mug": S("0 0 44 40", `<path d="M8 8h24v20a8 8 0 0 1-8 8h-8a8 8 0 0 1-8-8z" fill="var(--c,#E4A92F)"/><path d="M32 13h3a5 5 0 0 1 0 10h-3" fill="none" stroke="var(--c,#E4A92F)" stroke-width="3.4" stroke-linecap="round"/><path d="M8 8h24" stroke="rgba(0,0,0,.22)" stroke-width="3"/>`),
    "game-box": S("0 0 48 40", `<path d="M4 14l22-8 18 8-22 9z" fill="var(--c,#3B5C8A)"/><path d="M4 14v14l18 9V23zM44 14v14l-22 9V23z" fill="#2c4468"/><path d="M12 15l10-3.4 11 4.4-10 3.8z" fill="#F4ECDD"/>`),
    "hourglass": S("0 0 32 48", `<g fill="none" stroke="var(--c,#3D2A20)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h18M7 44h18"/><path d="M9 4c0 10 5 12 7 20-2 8-7 10-7 20M23 4c0 10-5 12-7 20 2 8 7 10 7 20" fill="rgba(250,245,234,.7)"/></g><path d="M12 38h8l-4-6zM13 10h6l-3 6z" fill="#D6452F"/>`)
  };
  ART["meeple-blue"] = ART["meeple-red"].replace("--c,#D6452F", "--c,#3B5C8A");
  const DEFAULT_C = { "meeple-blue": "#3B5C8A", pawns: "#E4A92F", "token-stack": "#2F5D50" };

  // PNG on disk? Probed once per object, on idle, so a missing file only costs one quiet 404 and the placeholder stays.
  const probe = {};
  const png = key => probe[key] || (probe[key] = new Promise(res => {
    const i = new Image(); i.decoding = "async";
    i.onload = () => (i.decode ? i.decode().then(() => res(i), () => res(i)) : res(i)); i.onerror = () => res(null);
    i.src = `assets/img/obj/${key}.png`;
  }));
  const later = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 200));

  function mount(el, key) {
    el.innerHTML = ART[key] || "";
    el.dataset.obj = key;
    const go = () => png(key).then(img => {
      if (!img) return;
      const m = PP.OBJECTS[key];
      const im = new Image(); im.src = img.src; im.alt = ""; im.width = m.w; im.height = m.h; im.draggable = false; im.decoding = "async";
      el.replaceChildren(im); el.classList.add("has-png");
    });
    document.readyState === "complete" ? later(go) : addEventListener("load", () => later(go), { once: true });
  }
  window.PPFloat = { ART, mount, art: (key) => ART[key] || "" };

  /* ---------- hero layer ---------- */
  const stage = document.getElementById("heroStage");
  if (!stage) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // [object, left %, top %, width % of the stage, rotation deg, depth, drift s, delay s, colour, phone placement "left;--mt:top;--mw:width" or 0 to hide there]
  const HERO = [
    ["cards",       3,    24.5, 8.5, -12, .55, 10,  -2, null,      0],
    ["meeple-blue", 16.7, 23.5, 7,    18, .85, 8,   -5, null,      0],
    ["die-d20",     75.6, 1.5,  7.5,  14, .45, 11,  -3, null,      "38%;--mt:1.5%;--mw:13%"],
    ["pawns",       76,   27,   7,    -8, .95, 9,   -7, null,      0],
    ["book-stack",  23.5, 74,   7.5,  -6, .7,  12,  -1, null,      0]
  ];
  const layer = document.createElement("div");
  layer.className = "fo-layer"; layer.setAttribute("aria-hidden", "true");
  layer.innerHTML = HERO.map(([k, l, t, w, r, d, dur, dl, c, ph]) =>
    `<span class="fo${ph ? " fo-ph" : ""}" data-depth="${d}" style="left:${l}%;top:${t}%;width:${w}%;--r:${r}deg;--dur:${dur}s;--dl:${dl}s${ph ? `;--ml:${ph}` : ""}${c ? `;--c:${c}` : DEFAULT_C[k] ? `;--c:${DEFAULT_C[k]}` : ""}"><span class="fo-in"></span></span>`).join("");
  stage.prepend(layer);
  const els = [...layer.children];
  els.forEach((el, i) => mount(el.firstChild, HERO[i][0]));

  if (reduced) return;
  let lastY = -1, q = false;
  function read() {
    q = false;
    const y = scrollY;
    if (y > innerHeight * 1.2 && lastY > innerHeight * 1.2) return;
    lastY = y;
    PPFrame.write(() => els.forEach(o => o.style.setProperty("--drift", (-y * o.dataset.depth * .18).toFixed(1) + "px")));
  }
  addEventListener("scroll", () => { if (!q) { q = true; PPFrame.read(read); } }, { passive: true });
})();
