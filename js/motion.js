/* Page & Pawn · motion. Plain JS, no libraries. Loaded last, after main.js has rendered every section.
   - Section reveals (each section gets its own style via data-rv), split headlines
   - Pointer reactions: hero parallax of the decorative pieces
   - Expanders for the private-table packages
   All pointer work is for mouse and pen only, runs from one rAF-throttled listener, and is off under prefers-reduced-motion. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- split text into words (masked) or letters ---------- */
  function split(el, { chars = false } = {}) {
    if (!el || el.dataset.split) return;
    const label = el.textContent.replace(/\s+/g, " ").trim();
    el.dataset.split = 1; el.setAttribute("aria-label", label); el.classList.add("split");
    let wi = 0, ci = 0;
    const out = document.createDocumentFragment();
    el.childNodes.forEach(n => {
      if (n.nodeType !== 3) { out.append(n.cloneNode(true)); return; }       // keep <br>
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { out.append(document.createTextNode(" ")); return; }
        const w = document.createElement("span"); w.className = "w"; w.setAttribute("aria-hidden", "true");
        const inner = document.createElement("i"); inner.style.setProperty("--i", wi++);
        if (chars) [...part].forEach(c => { const s = document.createElement("span"); s.className = "ch"; s.style.setProperty("--i", ci++); s.textContent = c; inner.append(s); });
        else inner.textContent = part;
        w.append(inner); out.append(w);
      });
    });
    el.textContent = ""; el.append(out);
  }
  if (!reduced) {
    $$(".section-head h2, .private-copy h2, .quiz-head h2").forEach(h => split(h));
    split($("#hero-title")); split($("#signoff"), { chars: true });
  }

  /* ---------- reveals ---------- */
  const RV = [
    [".section-head", "head"], [".pw-tools", "rise"], [".pw-wrap", "wipe"], [".tales li", "pop"], [".shelf-tools", "rise"], [".bookcase", "wipe"], [".boxes .box", "lid"],
    [".setup li", "step"], [".sheet", "fan"], [".team-photo", "mask"], [".person", "tilt"], [".memories .tokens", "rise"], ["#cork", "wipe"],
    [".chalk", "board"], [".quiz-card", "card"], [".private-media .print", "fly"], [".private-copy", "slide"], [".rules-list .rule", "line"],
    [".skyline", "mask"], [".footer-inner", "rise"], [".menu-note, .shelf-empty", "rise"]
  ];
  RV.forEach(([sel, type]) => $$(sel).forEach((el, i, all) => {
    el.classList.add("rv"); el.dataset.rv = type;
    if (type === "fan") el.style.setProperty("--fx", (all.length - 1) / 2 * 80 - i * 80);
    if (type === "tilt" || type === "fly") el.style.setProperty("--d", i % 2 ? -1 : 1);
  }));
  $$(".rv").forEach(el => { if (!el.dataset.rv) el.dataset.rv = "rise"; });
  const io = new IntersectionObserver(es => {
    let i = 0;
    es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      if (!reduced && i) el.style.animationDelay = Math.min(i, 6) * 80 + "ms";
      el.classList.add("in"); io.unobserve(el); i++;
      el.querySelectorAll(".split").forEach(s => setTimeout(() => s.classList.add("done"), 1500));
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$(".rv").forEach(el => io.observe(el));
  // the hero headline plays on load
  const h1 = $("#hero-title");
  const playH1 = () => requestAnimationFrame(() => requestAnimationFrame(() => { h1.style.setProperty("--d0", "120ms"); h1.classList.add("go"); setTimeout(() => h1.classList.add("done"), 1700); }));
  if (h1?.classList.contains("split")) {
    const root = document.documentElement;   // the welcome screen holds the headline until its curtain opens
    if (root.classList.contains("sp") && !root.classList.contains("sp-go")) addEventListener("pp:hero", playH1, { once: true }); else playH1();
  }

  /* ---------- expanders (packages) ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest(".xp-btn"); if (!b) return;
    const li = b.parentElement; PP.exclusive(b, li, [...li.parentElement.children], ".xp-btn");
  });

  // hero 3D centrepiece: the poster (a still of the same model) shows until js/hero3d.js and the model are in; reduced motion, Save-Data, 2G and no-WebGL keep the poster
  (() => {
    const box = $("#hero3d"); if (!box || reduced) return;
    const net = navigator.connection || {};
    if (net.saveData || /(^|-)2g$/.test(net.effectiveType || "")) return;
    try { if (!document.createElement("canvas").getContext("webgl2")) return; } catch (e) { return; }
    const boot = () => {
      const s = document.createElement("script"); s.src = "js/hero3d.js";
      s.onload = () => {
        const h = window.PPHero = PPHero3D.start({ canvas: box.querySelector(".hero-canvas"), url: "assets/models/hero-box.glb", onReady: () => PPFrame.write(() => box.classList.add("live")) });
        new IntersectionObserver(([e]) => h.setActive(e.isIntersecting), { rootMargin: "50px" }).observe(box);
        if (fine) {                                  // mouse and pen turn the box toward the pointer (Đạt's request: the one cursor-follow on the site); touch never does
          addEventListener("pointermove", e => { if (e.pointerType !== "touch") h.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); }, { passive: true });
          document.documentElement.addEventListener("pointerleave", () => h.setPointer(0, 0));
        }
      };
      document.head.append(s);
    };
    const go = () => (window.requestIdleCallback ? requestIdleCallback(boot, { timeout: 1500 }) : setTimeout(boot, 200));
    document.readyState === "complete" ? go() : addEventListener("load", go, { once: true });
  })();

  // the floating photos only drift while the hero is on screen
  const heroEl = $(".hero");
  if (heroEl) new IntersectionObserver(([e]) => heroEl.classList.toggle("idle", !e.isIntersecting), { rootMargin: "100px" }).observe(heroEl);

  if (reduced || !fine) return;

  /* ---------- pointer reactions ---------- */
  // No cursor-follow motion in the hero: its floating photos drift on their own (CSS) and shift with scroll (main.js).
  const stamp = $(".stamp-disc");
  let heroSeen = true, lastSy = -1;

  // card tilt: the card under the pointer leans toward it (about 7 degrees at most), as one rigid piece; it eases back on leave.
  // Rects are measured in the read phase, vars are written in the write phase. Mouse and pen only (this code is behind the hover and motion checks).
  const CARDS = ".tale, .box, .sheet, .person, .event:not(.open), .setup li", TILT = 7;
  let tCard = null, tx = 0, ty = 0, tRaf = 0;
  const settle = c => { c.classList.remove("tilting"); c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); };
  function tiltTick() {
    tRaf = 0;
    const c = tCard, r = c && c.getBoundingClientRect();
    PPFrame.write(() => {
      if (!c || tCard !== c) return;
      const nx = clamp((tx - r.left) / r.width - .5, -.5, .5) * 2, ny = clamp((ty - r.top) / r.height - .5, -.5, .5) * 2;
      c.classList.add("tilting");
      c.style.setProperty("--ry", (nx * TILT).toFixed(2) + "deg"); c.style.setProperty("--rx", (-ny * TILT).toFixed(2) + "deg");
    });
  }
  const tiltWant = () => { if (!tRaf) { tRaf = 1; PPFrame.read(tiltTick); } };
  addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    const c = e.target.closest ? e.target.closest(CARDS) : null;
    if (c !== tCard) { const old = tCard; tCard = c; if (old) PPFrame.write(() => settle(old)); }
    if (c) { tx = e.clientX; ty = e.clientY; tiltWant(); }
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { const old = tCard; tCard = null; if (old) PPFrame.write(() => settle(old)); });
  // pressing a card straightens it quickly, so panels that open from its rectangle start from the flat card
  addEventListener("pointerdown", e => {
    const c = e.target.closest ? e.target.closest(CARDS) : null;
    if (!c || e.pointerType === "touch") return;
    PPFrame.write(() => { c.classList.add("snap"); settle(c); setTimeout(() => c.classList.remove("snap"), 400); });
  }, { passive: true, capture: true });

  // held left button (mouse or pen): the glove curls its finger down, see css/cursor.css
  const root = document.documentElement, up = () => root.classList.remove("pp-down");
  addEventListener("pointerdown", e => { if (e.pointerType !== "touch" && e.button === 0) root.classList.add("pp-down"); }, { passive: true, capture: true });
  ["pointerup", "pointercancel", "dragend", "blur"].forEach(t => addEventListener(t, up, true));
  document.addEventListener("pointerleave", up);

  // the stamp's ring only turns while the hero is on screen; the page moving under a still pointer also moves what the pointer is over
  const stampEl = $(".stamp");
  if (stampEl) new IntersectionObserver(([e]) => { heroSeen = e.isIntersecting; stampEl.classList.toggle("idle", !heroSeen); }, { rootMargin: "100px" }).observe(stampEl);
  addEventListener("scroll", () => {
    if (stamp && heroSeen) { const y = Math.round(scrollY / 4) * 4; if (y !== lastSy) { lastSy = y; PPFrame.write(() => stamp.style.setProperty("--sy", y)); } }
    if (pointerIn) want();
  }, { passive: true });
})();
