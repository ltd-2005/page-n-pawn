/* Page & Pawn · motion. Plain JS, no libraries. Loaded last, after main.js has rendered every section.
   - Section reveals (each section gets its own style via data-rv), split headlines
   - Pointer reactions: hero lamp + glare + parallax of the decorative pieces, card glow, photo parallax, cursor lamp, decor that shies away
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
    [".section-head", "head"], [".pw-tools", "rise"], [".pw-wrap", "wipe"], [".rings li", "pop"], [".shelf-tools", "rise"], [".bookcase", "wipe"], [".boxes .box", "lid"],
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
  if (h1?.classList.contains("split")) { requestAnimationFrame(() => requestAnimationFrame(() => { h1.style.setProperty("--d0", "120ms"); h1.classList.add("go"); setTimeout(() => h1.classList.add("done"), 1700); })); }

  /* ---------- expanders (packages) ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest(".xp-btn"); if (!b) return;
    const open = b.parentElement.classList.toggle("open"); b.setAttribute("aria-expanded", open);
  });

  if (reduced || !fine) return;

  /* ---------- pointer reactions ---------- */
  const hero = $(".hero"), table = $("#heroTable"), objs = $$(".obj[data-depth]", table).filter(o => o.tagName !== "BUTTON");
  const stamp = $(".stamp-disc");
  const HOSTS = ".pw-tile, .sheet, .event, .person-front, .box-lid, .team-photo, .chalk, .quiz-card, .mem-polaroid, .setup li, .print";
  const PZ = ".sheet, .team-photo, .setup li, .print";
  const dcs = $$(".decor .dc");
  const light = document.createElement("div"); light.className = "cursor-light"; light.setAttribute("aria-hidden", "true"); document.body.append(light);

  let px = innerWidth / 2, py = innerHeight / 2, lx = px, ly = py, raf = 0, hovered = null, lightRaf = 0;
  const reset = el => { el.style.setProperty("--px", 0); el.style.setProperty("--py", 0); };

  function lightLoop() {
    lx += (px - lx) * .16; ly += (py - ly) * .16;
    light.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`;
    lightRaf = Math.abs(px - lx) + Math.abs(py - ly) > .5 ? requestAnimationFrame(lightLoop) : 0;
  }

  // One pass per frame, in two phases: everything that needs layout is read first, then every style is written. No layout is forced in between.
  let heroSeen = true, lastSy = -1;
  function tick() {
    raf = 0;
    const hr = hero ? hero.getBoundingClientRect() : null;
    const inside = !!hr && py > hr.top - 40 && py < hr.bottom + 40;
    const tr = inside ? table.getBoundingClientRect() : null;
    const host = document.elementFromPoint(px, py)?.closest(HOSTS) || null;
    const rh = host ? host.getBoundingClientRect() : null;
    const ds = [];
    for (const d of dcs) if (d.parentElement.classList.contains("on")) ds.push([d, d.getBoundingClientRect()]);

    PPFrame.write(() => {
      // hero: lamp light, glare, parallax of the decorative pieces
      if (hero) {
        if (inside) {
          hero.style.setProperty("--mx", (px - (hr.left + hr.width / 2 - innerWidth / 2)).toFixed(0) + "px");
          hero.style.setProperty("--my", (py - hr.top).toFixed(0) + "px");
          hero.style.setProperty("--lit", 1);
          const nx = clamp((px - tr.left) / tr.width - .5, -.8, .8) * 2, ny = clamp((py - tr.top) / tr.height - .5, -.8, .8) * 2;
          table.style.setProperty("--gx", (px - tr.left).toFixed(0) + "px"); table.style.setProperty("--gy", (py - tr.top).toFixed(0) + "px"); table.style.setProperty("--gl", 1);
          objs.forEach(o => { const d = +o.dataset.depth; o.style.setProperty("--ox", (-nx * d * 14).toFixed(1) + "px"); o.style.setProperty("--oy", (-ny * d * 10).toFixed(1) + "px"); });
        } else if (hero.style.getPropertyValue("--lit") !== "0") {
          hero.style.setProperty("--lit", 0); table.style.setProperty("--gl", 0);
          objs.forEach(o => { o.style.setProperty("--ox", "0px"); o.style.setProperty("--oy", "0px"); });
        }
      }
      // cards: glow follows the pointer, photos shift against it
      if (hovered && hovered !== host) reset(hovered);
      if (host) {
        if (!host.classList.contains("gl")) { host.classList.add("gl"); if (host.matches(PZ)) host.classList.add("pz"); }
        if (!host.matches(".setup li") && !host.querySelector(":scope > .glow")) { const g = document.createElement("i"); g.className = "glow"; g.setAttribute("aria-hidden", "true"); host.append(g); }
        host.style.setProperty("--gx", (px - rh.left).toFixed(0) + "px"); host.style.setProperty("--gy", (py - rh.top).toFixed(0) + "px");
        host.style.setProperty("--px", clamp((px - rh.left) / rh.width - .5, -.5, .5).toFixed(3)); host.style.setProperty("--py", clamp((py - rh.top) / rh.height - .5, -.5, .5).toFixed(3));
      }
      hovered = host;
      // drifting decorations shy away from the pointer
      for (const [d, r] of ds) {
        const dx = r.left + r.width / 2 - px, dy = r.top + r.height / 2 - py, dist = Math.hypot(dx, dy);
        if (dist < 170) { const k = (170 - dist) / 170 * 46 / (dist || 1); d.style.translate = `${(dx * k).toFixed(1)}px ${(dy * k).toFixed(1)}px`; d.dataset.rep = 1; }
        else if (d.dataset.rep) { d.style.translate = ""; delete d.dataset.rep; }
      }
    });
  }
  const want = () => { if (!raf) { raf = 1; PPFrame.read(tick); } };
  addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    px = e.clientX; py = e.clientY;
    if (!light.classList.contains("on")) { lx = px; ly = py; light.classList.add("on"); }
    if (!lightRaf) lightRaf = requestAnimationFrame(lightLoop);
    want();
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { light.classList.remove("on"); py = -9999; want(); });

  // the stamp's ring only turns while the hero is on screen; the page moving under a still pointer also moves what the pointer is over
  const stampEl = $(".stamp");
  if (stampEl) new IntersectionObserver(([e]) => { heroSeen = e.isIntersecting; stampEl.classList.toggle("idle", !heroSeen); }, { rootMargin: "100px" }).observe(stampEl);
  addEventListener("scroll", () => {
    if (stamp && heroSeen) { const y = Math.round(scrollY / 4) * 4; if (y !== lastSy) { lastSy = y; PPFrame.write(() => stamp.style.setProperty("--sy", y)); } }
    if (light.classList.contains("on")) want();
  }, { passive: true });
})();
