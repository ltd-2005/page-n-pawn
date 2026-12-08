/* Drifting game-piece decorations in the page margins.
   The hand-drawn objects (meeple, dice, pawn, cup, book, bookmark, score tag, card) live here once real photos fill the image slots.
   Purely decorative: aria-hidden, static under prefers-reduced-motion, paused while off screen.
   Placement is solved from layout: each icon keeps clear of every text node and control in its section (drift and hover hop included),
   sliding up or down its margin to the nearest free slot, or hidden when there is none. Measured in PPFrame.read, applied in PPFrame.write. */
(() => {
  const S = (vb, body) => `<svg viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
  const KINDS = {
    meeple: S("0 0 40 40", `<path fill="var(--c)" d="M20 4a6 6 0 0 1 6 6c0 2-1 3-2 4l9 4c2 1 3 3 1 5l-6 1 4 12h-8l-4-8-4 8H8l4-12-6-1c-2-2-1-4 1-5l9-4c-1-1-2-2-2-4a6 6 0 0 1 6-6z"/>`),
    die: S("0 0 40 40", `<rect x="5" y="5" width="30" height="30" rx="7" fill="#fffaf0" stroke="rgba(43,29,22,.25)" stroke-width="1.5"/><g fill="var(--c)"><circle cx="13" cy="13" r="3"/><circle cx="27" cy="13" r="3"/><circle cx="20" cy="20" r="3"/><circle cx="13" cy="27" r="3"/><circle cx="27" cy="27" r="3"/></g>`),
    pawn: S("0 0 40 40", `<path fill="var(--c)" d="M20 4a6 6 0 0 1 3.6 10.8c2 1.4 3.4 4 3.4 7.2 0 2-.6 3.6-1.4 5H29l3 5v2H8v-2l3-5h3.4C13.6 25.6 13 24 13 22c0-3.2 1.4-5.8 3.4-7.2A6 6 0 0 1 20 4z"/>`),
    cup: S("0 0 48 40", `<g fill="none" stroke="var(--c)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 18h26v8a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 26z" fill="rgba(250,245,234,.9)"/><path d="M34 21h3a4 4 0 0 1 0 8h-4"/><path d="M16 12c-2-3 2-4 0-8M24 12c-2-3 2-4 0-8"/></g>`),
    book: S("0 0 40 48", `<rect x="6" y="4" width="28" height="40" rx="3" fill="var(--c)"/><rect x="6" y="4" width="5" height="40" rx="2" fill="rgba(0,0,0,.2)"/><path d="M16 14h14M16 20h10" stroke="rgba(250,245,234,.85)" stroke-width="2" stroke-linecap="round"/><path d="M27 4v14l3-3 3 3V4z" fill="#E4A92F"/>`),
    card: S("0 0 36 48", `<rect x="4" y="4" width="28" height="40" rx="4" fill="#fffaf0" stroke="rgba(43,29,22,.25)" stroke-width="1.5"/><path d="M18 31c-8-5-8-11-3.5-11 2 0 3 1.2 3.5 2.4.5-1.2 1.5-2.4 3.5-2.4C26 20 26 26 18 31z" fill="var(--c)"/><circle cx="10" cy="11" r="2" fill="var(--c)"/>`),
    tag: S("0 0 40 52", `<path fill="var(--c)" d="M5 0h30v52l-15-9-15 9z"/><path d="M12 14h16M12 21h11" stroke="rgba(250,245,234,.85)" stroke-width="2.4" stroke-linecap="round"/>`),
    token: S("0 0 40 40", `<circle cx="20" cy="20" r="16" fill="var(--c)"/><circle cx="20" cy="20" r="11" fill="none" stroke="rgba(250,245,234,.7)" stroke-width="2" stroke-dasharray="3 3"/>`)
  };
  const COLORS = { tomato: "#D6452F", mustard: "#E4A92F", pine: "#2F5D50", denim: "#3B5C8A", cork: "#B88A5A", espresso: "#3D2A20" };

  // [kind, side, top %, size px, colour, rotation deg, animation, delay s]
  const PLAN = {
    top:      [["meeple","l",58,54,"tomato",-14,"a",0],["die","r",8,44,"tomato",12,"b",-3],["pawn","l",8,40,"denim",8,"c",-6],["tag","r",78,36,"mustard",-10,"a",-2]],
    stories:  [["pawn","r",18,42,"mustard",10,"b",0],["token","l",64,36,"pine",0,"c",-4]],
    tables:   [["meeple","l",14,46,"denim",-12,"a",-1],["die","r",70,44,"mustard",16,"b",-5]],
    shelf:    [["book","l",10,52,"pine",-8,"c",-2],["card","r",60,48,"tomato",12,"a",-6]],
    how:      [["pawn","r",12,44,"tomato",-8,"b",-3],["token","l",72,34,"mustard",0,"a",-7]],
    menu:     [["cup","r",10,64,"espresso",6,"c",-4],["meeple","l",66,44,"mustard",-16,"b",-1]],
    people:   [["tag","l",14,36,"tomato",8,"a",-2],["die","r",62,42,"denim",-14,"c",-5]],
    photos:   [["die","l",12,42,"mustard",10,"b",-2],["tag","r",64,38,"denim",-8,"a",-5]],
    memories: [["token","r",12,36,"tomato",0,"b",-3],["meeple","l",58,48,"pine",12,"a",0]],
    week:     [["card","l",16,46,"mustard",-10,"c",-6],["pawn","r",66,42,"pine",10,"b",-1]],
    quiz:     [["die","l",12,46,"tomato",14,"a",-4],["meeple","r",60,50,"denim",-10,"c",-2]],
    private:  [["token","r",10,38,"mustard",0,"a",-5],["card","l",62,48,"pine",8,"b",-3]],
    rules:    [["meeple","l",12,46,"mustard",-8,"b",-2],["book","r",60,50,"tomato",10,"c",-6]]
  };

  const sections = Object.keys(PLAN).map(id => document.getElementById(id)).filter(Boolean);
  sections.forEach(sec => {
    const layer = document.createElement("div");
    layer.className = "decor"; layer.setAttribute("aria-hidden", "true");
    layer.innerHTML = PLAN[sec.id].map(([k, side, top, size, col, rot, anim, delay]) =>
      `<span class="dc dc-${side} dc-${anim}" data-top="${top}" style="--top:${top}%;--s:${size}px;--c:${COLORS[col]};--r:${rot}deg;--d:${delay}s">${KINDS[k]}</span>`).join("");
    sec.classList.add("has-decor");
    sec.prepend(layer);
  });

  /* ---------- keep clear of text ---------- */
  const STEP = 8, TEXT_PAD = 10;
  const skip = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "svg", "path"]);
  const CONTROLS = "button, .btn, input, select, textarea, img, picture, .ph, .token, .day";

  function solve(sec) {
    const layer = sec.firstElementChild, lr = layer.getBoundingClientRect(), H = lr.height, W = lr.width;
    if (!H || getComputedStyle(layer).display === "none") return null;
    // text and control boxes in layer coordinates
    const boxes = [], add = r => { if (r.width > 1 && r.height > 1) boxes.push([r.left - lr.left, r.top - lr.top, r.right - lr.left, r.bottom - lr.top]); };
    const tw = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT, { acceptNode: n => !n.nodeValue.trim() || skip.has(n.parentNode.nodeName) || n.parentNode.closest(".decor") ? 2 : 1 });
    const rg = document.createRange();
    for (let n; (n = tw.nextNode());) { rg.selectNodeContents(n); for (const r of rg.getClientRects()) add(r); }
    sec.querySelectorAll(CONTROLS).forEach(e => { if (!e.closest(".decor")) add(e.getBoundingClientRect()); });
    const out = [], placed = [];
    for (const d of layer.children) {
      const s = d.offsetWidth * (innerWidth <= 900 ? .75 : 1), cx0 = d.offsetLeft + (d.offsetWidth - s) / 2;
      // clearance: drift (up to ~14px down, 12 up, 8 sideways), rotation and scale, plus the hover hop
      const padX = TEXT_PAD + 12 + s * .12, padT = TEXT_PAD + 16 + s * .12 + 12, padB = TEXT_PAD + 16 + s * .12;
      const pref = H * d.dataset.top / 100;
      const free = t => {
        const x0 = cx0 - padX, x1 = cx0 + s + padX, y0 = t - padT, y1 = t + s + padB;
        if (x0 < 0 || x1 > W || y0 < 0 || y1 > H) return false;
        for (const b of boxes) if (b[0] < x1 && b[2] > x0 && b[1] < y1 && b[3] > y0) return false;
        for (const p of placed) if (p[0] < x1 && p[2] > x0 && p[1] < y1 && p[3] > y0) return false;
        return true;
      };
      let best = null;
      for (let k = 0; k * STEP <= H && best === null; k++) for (const t of k ? [pref - k * STEP, pref + k * STEP] : [pref]) if (free(t)) { best = t; break; }
      if (best !== null) placed.push([cx0 - padX, best - padT, cx0 + s + padX, best + s + padB]);
      out.push([d, best]);
    }
    return out;
  }

  let queued = false;
  function layout() {
    if (queued) return; queued = true;
    PPFrame.read(() => {
      queued = false;
      const res = sections.map(sec => solve(sec));
      PPFrame.write(() => res.forEach(r => r && r.forEach(([d, t]) => {
        if (t === null) d.classList.add("off"); else { d.classList.remove("off"); d.style.setProperty("--top", t + "px"); }
      })));
    });
  }
  let tm = 0; const later = (ms = 150) => { clearTimeout(tm); tm = setTimeout(layout, ms); };
  (document.fonts && document.fonts.ready || Promise.resolve()).then(layout);
  addEventListener("load", layout); addEventListener("resize", () => later());
  document.addEventListener("click", () => later(500), true);  // tabs, filters and expanders change what is on screen
  if ("ResizeObserver" in window) { const ro = new ResizeObserver(() => later(100)); sections.forEach(s => ro.observe(s)); }

  // Only animate what is near the viewport.
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("on", e.isIntersecting)), { rootMargin: "120px" });
    document.querySelectorAll(".decor").forEach(d => io.observe(d));
  } else document.querySelectorAll(".decor").forEach(d => d.classList.add("on"));
})();
