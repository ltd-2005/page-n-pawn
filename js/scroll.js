/* Page & Pawn · scroll engine. Plain JS, no libraries.
   Adapted from the Daybook scroll engine (smooth wheel glide, section jumps on one curve, scroll spy).
   - Mouse-wheel notches glide (exponential ease-out, starts on the first frame). Trackpads, touch and keyboard stay native.
   - Links to a section glide there on an ease-in-out curve; any wheel, touch or key during the glide takes over at once.
   - The nav, the side rail and the progress bar follow whichever section is on screen.
   - Never use CSS scroll-behavior: smooth with this: it fights both the glide and the jump.
   - prefers-reduced-motion: no glide, jumps are instant. Pop-ups mark their backdrop data-scroll-contain so the wheel stays inside them. */
(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const SPEED = 1.5;                       // one dial for section jumps: 1 = original pace
  const ms = t => Math.round(t / SPEED);
  const LERP = 0.15;                       // wheel glide: fraction of the remaining distance per 60Hz frame (0.15 settles in about half a second)

  /* ---------- sections ---------- */
  const NAV = [
    ["top", "Welcome"], ["stories", "Stories"], ["tables", "Locations"], ["long-table", "A day at the table"], ["shelf", "The shelf"],
    ["how", "How a table works"], ["menu", "Menu"], ["people", "People"], ["photos", "Look around"], ["memories", "Memory wall"], ["week", "This week"],
    ["quiz", "Pick your night"], ["private", "Private tables"], ["rules", "House rules"], ["contact", "Say hello"]
  ].filter(([id]) => document.getElementById(id));
  const ids = NAV.map(n => n[0]);
  const sectionOf = href => { const id = (href || "").replace(/^[^#]*#/, ""); return href && href.includes("#") && ids.includes(id) ? id : null; };

  /* ---------- wheel glide ---------- */
  const isNotch = e => e.deltaMode !== 0 || (Math.abs(e.deltaY) >= 40 && Number.isInteger(e.deltaY) && e.deltaX === 0);
  function canScroll(el, dir) {
    const root = el === document.scrollingElement;
    if (!root) { const oy = getComputedStyle(el).overflowY; if (oy !== "auto" && oy !== "scroll" && oy !== "overlay") return false; }
    else if (getComputedStyle(document.documentElement).overflowY === "hidden" || getComputedStyle(document.body).overflowY === "hidden") return false;
    if (el.scrollHeight <= el.clientHeight + 1) return false;
    return dir > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0;
  }
  const CONTAINED = "contained";
  function scrollerFor(target, dir) {
    let el = target instanceof Element ? target : null;
    while (el && el !== document.body && el !== document.documentElement) {
      if (canScroll(el, dir)) return el;
      if (el.hasAttribute("data-scroll-contain")) return CONTAINED;
      el = el.parentElement;
    }
    const root = document.scrollingElement;
    return root && canScroll(root, dir) ? root : null;
  }

  let el = null, pos = 0, to = 0, last = 0, lastPos = 0, raf = 0, lastWheel = 0, moved = false;
  const stop = () => { cancelAnimationFrame(raf); raf = 0; el = null; };
  function frame(now) {
    raf = 0;
    if (!el || !el.isConnected) return stop();
    if (Math.abs(el.scrollTop - lastPos) > 2) return stop();            // someone else moved it (scrollbar, keyboard, a jump)
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    pos += (to - pos) * (1 - Math.exp(-60 * LERP * dt));
    const done = Math.abs(to - pos) < 0.5;
    if (done) pos = to;
    el.scrollTo({ top: pos, behavior: "instant" });
    lastPos = el.scrollTop;
    if (done) stop(); else raf = requestAnimationFrame(frame);
  }
  function onWheel(e) {
    if (reduced.matches || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!isNotch(e)) {                                                  // trackpads stay native, except through a pop-up's backdrop
      if (e.deltaY && scrollerFor(e.target, Math.sign(e.deltaY)) === CONTAINED) e.preventDefault();
      return;
    }
    const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
    const dir = Math.sign(delta), now = performance.now();
    const found = scrollerFor(e.target, dir);
    if (found === CONTAINED) { e.preventDefault(); return; }
    let target = found;
    // keep scrolling what you started on while the mouse is held still, so the page doesn't stop dead when something slides under the pointer
    if (!moved && el && raf && now - lastWheel < 300 && Math.sign(to - pos) === dir && canScroll(el, dir)) target = el;
    lastWheel = now; moved = false;
    if (!target) return;
    e.preventDefault();
    const max = target.scrollHeight - target.clientHeight;
    if (el !== target || !raf) {
      cancelAnimationFrame(raf); raf = 0;
      el = target; pos = to = target.scrollTop;
      last = performance.now() - 1000 / 60;                             // count the first frame as a full frame so the next paint already moves
    }
    to = Math.max(0, Math.min(max, to + delta));                        // notches that land mid-glide add onto the destination
    lastPos = target.scrollTop;
    if (!raf) raf = requestAnimationFrame(frame);
  }
  let mx = -1, my = -1;
  const cancel = () => el && stop();
  addEventListener("wheel", onWheel, { passive: false });
  addEventListener("pointerdown", cancel, true);
  addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; if (Math.abs(e.clientX - mx) + Math.abs(e.clientY - my) > 3) moved = true; mx = e.clientX; my = e.clientY; }, { passive: true, capture: true });
  addEventListener("touchstart", cancel, { passive: true, capture: true });
  addEventListener("keydown", cancel, true);

  /* ---------- section jump ---------- */
  function ease(x) {                                                    // cubic-bezier(.65, 0, .35, 1) solved for y at time x
    const [x1, y1, x2, y2] = [0.65, 0, 0.35, 1];
    const bx = t => 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t;
    const by = t => 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t;
    let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 24; i++) { t = (lo + hi) / 2; if (bx(t) < x) lo = t; else hi = t; }
    return by(t);
  }
  const maxY = () => document.documentElement.scrollHeight - innerHeight;
  const clampY = y => Math.max(0, Math.min(maxY(), y));
  const sectionTop = id => id === ids[0] ? 0 : clampY(scrollY + document.getElementById(id).getBoundingClientRect().top);
  const elTop = (node, block) => clampY(scrollY + node.getBoundingClientRect().top - (block === "center" ? (innerHeight - node.offsetHeight) / 2 : 0));

  let jumping = null, jraf = 0, stopJump = null;
  function glideTo(getY, id) {
    stopJump?.(); stop();
    const from = scrollY, first = getY();
    if (reduced.matches || Math.abs(first - from) < 2) { scrollTo({ top: first, behavior: "instant" }); return; }
    const dist = Math.abs(first - from), dur = ms(Math.min(1300, 450 + dist * 0.06)), start = performance.now();
    jumping = id || "";
    const end = () => {
      cancelAnimationFrame(jraf); jumping = null; stopJump = null;
      removeEventListener("wheel", end); removeEventListener("touchstart", end); removeEventListener("keydown", end);
      queueSpy();
    };
    stopJump = end;
    addEventListener("wheel", end, { passive: true }); addEventListener("touchstart", end, { passive: true }); addEventListener("keydown", end);
    const step = now => {
      const p = Math.min(1, (now - start) / dur);
      scrollTo({ top: from + (getY() - from) * ease(p), behavior: "instant" });   // re-measured every frame in case layout above is still settling
      if (p < 1) jraf = requestAnimationFrame(step); else end();
    };
    jraf = requestAnimationFrame(step);
  }
  function toSection(id) { setActive(id); window.PPPhotos?.prioritize(document.getElementById(id)); glideTo(() => sectionTop(id), id); }
  function toEl(node, opts = {}) { if (!node) return; window.PPPhotos?.prioritize(node); glideTo(() => elTop(node, opts.block)); }
  window.PPScroll = { toSection, to: toEl, get jumping() { return jumping; } };

  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.("a[href]");
    if (!a || a.getAttribute("target")) return;
    const id = sectionOf(a.getAttribute("href"));
    if (!id) return;
    e.preventDefault(); e.stopPropagation(); a.blur();
    toSection(id);
    history.replaceState(history.state, "", id === ids[0] ? location.pathname + location.search : "#" + id);
  }, true);
  addEventListener("hashchange", () => { const id = sectionOf(location.hash); if (id) toSection(id); });

  /* ---------- nav, rail and progress ---------- */
  const navLinks = [...document.querySelectorAll(".nav a")];
  const navBox = document.querySelector(".nav");
  const inkBar = document.createElement("span"); inkBar.className = "nav-ink"; inkBar.setAttribute("aria-hidden", "true"); navBox?.append(inkBar);

  const rail = document.createElement("nav");
  rail.className = "rail"; rail.setAttribute("aria-label", "Page sections");
  rail.innerHTML = NAV.map(([id, label]) => `<a href="#${id}" data-id="${id}"><span class="rail-label">${label}</span><i></i></a>`).join("");
  document.body.append(rail);
  const bar = document.createElement("div"); bar.className = "progress"; bar.setAttribute("aria-hidden", "true"); bar.innerHTML = "<i></i>";
  document.body.append(bar);
  const railLinks = [...rail.querySelectorAll("a")];

  let active = ids[0];
  function setActive(id) {
    if (id === active && navBox?.dataset.ready) return;
    active = id;
    document.body.dataset.section = id;
    railLinks.forEach(a => { const on = a.dataset.id === id; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    let cur = null;
    navLinks.forEach(a => { const on = sectionOf(a.getAttribute("href")) === id; a.classList.toggle("active", on); if (on) { a.setAttribute("aria-current", "true"); cur = a; } else a.removeAttribute("aria-current"); });
    if (navBox) {
      if (cur) { inkBar.style.setProperty("--x", cur.offsetLeft + "px"); inkBar.style.setProperty("--w", cur.offsetWidth + "px"); inkBar.style.opacity = 1; }
      else inkBar.style.opacity = 0;
      navBox.dataset.ready = 1;
    }
  }

  // Section tops are measured once (and again whenever the page resizes or settles), so a scroll frame never has to ask the layout for anything.
  let tops = [], maxYc = 0, spyQ = false;
  function measure() { const y = scrollY; tops = ids.map(s => y + document.getElementById(s).getBoundingClientRect().top); maxYc = maxY(); }
  function spy() {
    spyQ = false;
    const y = scrollY, vh = innerHeight, line = y + vh * 0.35, atEnd = y + vh >= maxYc + vh - 2;
    const p = maxYc > 0 ? Math.min(1, Math.max(0, y / maxYc)) : 0;
    let id = ids[0];
    for (let i = 0; i < ids.length; i++) if (tops[i] <= line) id = ids[i];
    if (y < 4) id = ids[0]; else if (atEnd) id = ids[ids.length - 1];
    PPFrame.write(() => {
      bar.firstElementChild.style.transform = `scaleX(${p.toFixed(4)})`;
      if (jumping === null) setActive(id);
    });
  }
  function queueSpy() { if (!spyQ) { spyQ = true; PPFrame.read(spy); } }
  let measureT = 0;
  const remeasure = () => { clearTimeout(measureT); measureT = setTimeout(() => { measure(); queueSpy(); }, 60); };
  measure();
  addEventListener("scroll", queueSpy, { passive: true });
  addEventListener("resize", () => { navBox && delete navBox.dataset.ready; remeasure(); });
  addEventListener("load", remeasure);
  new ResizeObserver(remeasure).observe(document.body);
  document.fonts?.ready.then(() => { navBox && delete navBox.dataset.ready; remeasure(); });
  spy();

  // opening the page at #section lands there; once more after fonts and layout settle
  const start = sectionOf(location.hash);
  if (start) { const land = () => scrollTo({ top: sectionTop(start), behavior: "instant" }); land(); requestAnimationFrame(land); addEventListener("load", land, { once: true }); }
})();
