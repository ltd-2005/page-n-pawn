/* Page & Pawn · motion. Plain JS, no libraries. Loaded last, after main.js has rendered every section.
   - Section reveals (each section gets its own style via data-rv), split headlines
   - Pointer reactions: hero lamp + tilt + parallax, card glow, photo parallax, magnetic buttons, cursor lamp, decor that shies away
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
  const hero = $(".hero"), table = $("#heroTable"), objs = $$(".obj[data-depth]", table);
  const stamp = $(".stamp-text");
  const HOSTS = ".pw-tile, .sheet, .event, .person-front, .box-lid, .team-photo, .chalk, .quiz-card, .mem-polaroid, .setup li, .print";
  const PZ = ".pw-tile, .sheet, .person-front, .box-lid, .team-photo, .setup li, .mem-polaroid, .print";
  const MAGNETS = ".hero-cta .btn, .mast-actions .btn, .private-copy .btn, .footer .btn, .loc-actions .btn";
  $$(".hero-cta .btn, .mast-actions .btn, .private-copy .btn").forEach(b => b.setAttribute("data-magnet", ""));
  const magnets = $$(MAGNETS), dcs = $$(".decor .dc");
  const light = document.createElement("div"); light.className = "cursor-light"; light.setAttribute("aria-hidden", "true"); document.body.append(light);

  let px = innerWidth / 2, py = innerHeight / 2, lx = px, ly = py, raf = 0, hovered = null, lightRaf = 0;
  const reset = el => { el.style.setProperty("--px", 0); el.style.setProperty("--py", 0); };

  function lightLoop() {
    lx += (px - lx) * .16; ly += (py - ly) * .16;
    light.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`;
    lightRaf = Math.abs(px - lx) + Math.abs(py - ly) > .5 ? requestAnimationFrame(lightLoop) : 0;
  }

  function tick() {
    raf = 0;
    // hero: lamp light, table tilt, parallax objects
    if (hero) {
      const r = hero.getBoundingClientRect();
      const inside = py > r.top - 40 && py < r.bottom + 40;
      if (inside) {
        hero.style.setProperty("--mx", (px - (r.left + r.width / 2 - innerWidth / 2)).toFixed(0) + "px");
        hero.style.setProperty("--my", (py - r.top).toFixed(0) + "px");
        hero.style.setProperty("--lit", 1);
        const t = table.getBoundingClientRect();
        const nx = clamp((px - t.left) / t.width - .5, -.8, .8) * 2, ny = clamp((py - t.top) / t.height - .5, -.8, .8) * 2;
        table.style.setProperty("--ptx", (nx * 4).toFixed(2) + "deg"); table.style.setProperty("--pty", (-ny * 3).toFixed(2) + "deg");
        table.style.setProperty("--gx", ((px - t.left)).toFixed(0) + "px"); table.style.setProperty("--gy", ((py - t.top)).toFixed(0) + "px"); table.style.setProperty("--gl", 1);
        objs.forEach(o => { const d = +o.dataset.depth; o.style.setProperty("--ox", (-nx * d * 14).toFixed(1) + "px"); o.style.setProperty("--oy", (-ny * d * 10).toFixed(1) + "px"); });
      } else if (hero.style.getPropertyValue("--lit") !== "0") {
        hero.style.setProperty("--lit", 0); table.style.setProperty("--gl", 0);
        ["--ptx", "--pty"].forEach(k => table.style.setProperty(k, "0deg"));
        objs.forEach(o => { o.style.setProperty("--ox", "0px"); o.style.setProperty("--oy", "0px"); });
      }
    }
    // cards: glow follows the pointer, photos shift against it
    const host = document.elementFromPoint(px, py)?.closest(HOSTS) || null;
    if (hovered && hovered !== host) { reset(hovered); }
    if (host) {
      if (!host.classList.contains("gl")) { host.classList.add("gl"); if (host.matches(PZ)) host.classList.add("pz"); }
      if (!host.matches(".setup li") && !host.querySelector(":scope > .glow")) { const g = document.createElement("i"); g.className = "glow"; g.setAttribute("aria-hidden", "true"); host.append(g); }
      const r = host.getBoundingClientRect();
      host.style.setProperty("--gx", (px - r.left).toFixed(0) + "px"); host.style.setProperty("--gy", (py - r.top).toFixed(0) + "px");
      host.style.setProperty("--px", clamp((px - r.left) / r.width - .5, -.5, .5).toFixed(3)); host.style.setProperty("--py", clamp((py - r.top) / r.height - .5, -.5, .5).toFixed(3));
    }
    hovered = host;
    // magnetic buttons
    magnets.forEach(b => {
      const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy), reach = 90 + r.width / 4;
      if (d < reach && r.bottom > 0 && r.top < innerHeight) { const k = (1 - d / reach); b.style.setProperty("transform", `translate(${(dx * .22 * k * 1.6).toFixed(1)}px, ${(dy * .3 * k * 1.6).toFixed(1)}px)`); b.dataset.mag = 1; }
      else if (b.dataset.mag) { b.style.removeProperty("transform"); delete b.dataset.mag; }
    });
    // drifting decorations shy away from the pointer
    dcs.forEach(d => {
      if (!d.parentElement.classList.contains("on")) return;
      const r = d.getBoundingClientRect(), dx = r.left + r.width / 2 - px, dy = r.top + r.height / 2 - py, dist = Math.hypot(dx, dy);
      if (dist < 170) { const k = (170 - dist) / 170 * 46 / (dist || 1); d.style.translate = `${(dx * k).toFixed(1)}px ${(dy * k).toFixed(1)}px`; d.dataset.rep = 1; }
      else if (d.dataset.rep) { d.style.translate = ""; delete d.dataset.rep; }
    });
  }
  addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    px = e.clientX; py = e.clientY;
    if (!light.classList.contains("on")) { lx = px; ly = py; light.classList.add("on"); }
    if (!lightRaf) lightRaf = requestAnimationFrame(lightLoop);
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { light.classList.remove("on"); py = -9999; if (!raf) raf = requestAnimationFrame(tick); });
  // the page moving under a still pointer also moves what the pointer is over
  addEventListener("scroll", () => {
    if (stamp) stamp.style.setProperty("--sy", scrollY);
    if (light.classList.contains("on") && !raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
})();
