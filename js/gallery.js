/* Page & Pawn · photo wall and lightbox. Plain JS, no libraries. Loaded after main.js.
   The wall is built from PP.IMAGES, so it follows the image manifest: drop a JPG into assets/img/ with the slot's filename
   and it appears here as well as in its own section. Missing files show the same labelled placeholder as everywhere else.
   Lightbox: any wall tile, location-panel gallery photo, team photo or party print opens it. Arrow keys, swipe, Esc. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const IM = PP.IMAGES;
  const ph = (key, eager = false) => {
    const m = IM[key], n = String(m.n).padStart(2, "0");
    return `<span class="ph" style="${PP.frame(key, m)}" data-n="#${n}" data-file="${key}.jpg · ${m.w}×${m.h}">${PP.pic(key, esc(m.alt), m.w, m.h, eager ? 'fetchpriority="high"' : 'loading="lazy"')}<span class="ph-desc">${esc(m.alt)}</span></span>`;
  };

  /* ---------- the wall ---------- */
  const ORDER = ["greenpoint-1", "menu-drinks", "astoria-lid", "staff-priya", "motthaven-1", "longtable-print-1", "setup-2", "staff-rosa", "astoria-1", "menu-bakes",
    "motthaven-lid", "staff-team", "greenpoint-lid", "setup-3", "astoria-3", "longtable-print-2", "staff-ines", "motthaven-3", "greenpoint-2", "menu-plates",
    "private-1", "staff-teddy", "astoria-2", "setup-4", "motthaven-2", "longtable-print-3", "staff-yiannis", "greenpoint-3", "private-2", "staff-marcus", "setup-1", "footer-skyline"]
    .filter(k => IM[k]);
  const LOC_NAME = { greenpoint: "Greenpoint", astoria: "Astoria", motthaven: "Mott Haven" };
  const GAMES = new Set(["setup-2", "setup-4", "astoria-3", "motthaven-3", "private-2", "greenpoint-2", "greenpoint-3"]);
  const EVENINGS = new Set(["longtable-print-1", "longtable-print-2", "longtable-print-3", "footer-skyline", "private-1", "motthaven-1", "astoria-1"]);
  const tagsOf = k => {
    const t = [], loc = k.split("-")[0];
    if (LOC_NAME[loc]) t.push(LOC_NAME[loc]);
    if (k.startsWith("menu-") || k === "setup-3") t.push("Food & drink");
    if (GAMES.has(k)) t.push("Games");
    if (k.startsWith("staff-")) t.push("Workspaces");
    if (EVENINGS.has(k)) t.push("Evenings");
    return t;
  };
  const sizeOf = k => { const r = IM[k].w / IM[k].h; return r >= 2.6 ? "pano" : r >= 1.8 ? "wide" : r >= 1.3 ? "land" : r >= .95 ? "sq" : "port"; };
  const FILTERS = ["All", "Greenpoint", "Astoria", "Mott Haven", "Food & drink", "Games", "Workspaces", "Evenings"];

  const grid = $("#pwGrid"), wrap = $("#pwWrap");
  if (grid) {
    grid.innerHTML = ORDER.map(k => {
      const tags = tagsOf(k), m = IM[k];
      return `<button class="pw-tile t-${sizeOf(k)}" data-key="${k}" data-tags="${esc(tags.join("|"))}" aria-label="View photo ${m.n}, ${esc(m.alt)}">${ph(k)}<span class="pw-cap"><b>${esc(tags[0] || "Page & Pawn")}</b><span>#${String(m.n).padStart(2, "0")}</span></span></button>`;
    }).join("");
    $("#pwFilters").innerHTML = FILTERS.map(f => `<button class="token" aria-pressed="${f === "All"}" data-pf="${esc(f)}">${esc(f)}</button>`).join("");

    const tiles = $$(".pw-tile", grid), count = $("#pwCount"), more = $("#pwMore");
    let filter = "All", expanded = false;
    const visible = () => tiles.filter(t => !t.hidden);
    const collapsedPx = () => { const cs = getComputedStyle(grid), row = parseFloat(cs.gridAutoRows), gap = parseFloat(cs.rowGap); return +cs.getPropertyValue("--vr") * (row + gap) - gap; };
    const settle = () => { wrap.classList.toggle("is-open", expanded); wrap.style.maxHeight = expanded ? "none" : collapsedPx() + "px"; };

    function apply(f, animate = true) {
      const before = new Map(tiles.map(t => [t, t.hidden ? null : t.getBoundingClientRect()])), h0 = wrap.offsetHeight;
      filter = f;
      tiles.forEach(t => { t.hidden = !(f === "All" || t.dataset.tags.split("|").includes(f)); });
      expanded = f !== "All" || more.getAttribute("aria-expanded") === "true";
      wrap.style.maxHeight = "none";
      const h1 = expanded ? wrap.scrollHeight : Math.min(wrap.scrollHeight, collapsedPx());
      $$("[data-pf]").forEach(b => b.setAttribute("aria-pressed", b.dataset.pf === f));
      const n = visible().length; count.textContent = f === "All" ? `${n} photos` : `${n} photo${n === 1 ? "" : "s"} · ${f}`;
      more.parentElement.hidden = f !== "All";
      if (!animate || reduced) { settle(); return; }
      // FLIP: tiles that stay slide from where they were; tiles that arrive pop in; the frame eases to its new height
      tiles.forEach(t => {
        if (t.hidden) return;
        const a = before.get(t), b = t.getBoundingClientRect();
        if (a) { const dx = a.left - b.left, dy = a.top - b.top; if (dx || dy) t.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], { duration: 650, easing: "cubic-bezier(.22,.9,.3,1)" }); }
        else t.animate([{ opacity: 0, scale: .84 }, { opacity: 1, scale: 1 }], { duration: 600, delay: 120, easing: "cubic-bezier(.34,1.36,.64,1)", fill: "backwards" });
      });
      wrap.style.maxHeight = h1 + "px";
      wrap.animate([{ height: h0 + "px" }, { height: h1 + "px" }], { duration: 600, easing: "cubic-bezier(.22,.9,.3,1)" }).onfinish = settle;
    }
    $("#pwFilters").addEventListener("click", e => { const b = e.target.closest("[data-pf]"); if (b && b.dataset.pf !== filter) apply(b.dataset.pf); });
    more.addEventListener("click", () => {
      const open = more.getAttribute("aria-expanded") !== "true";
      more.setAttribute("aria-expanded", open); more.textContent = open ? "Show fewer" : `Show all ${tiles.length} photos`;
      expanded = open;
      const from = wrap.offsetHeight; wrap.style.maxHeight = "none"; const to = open ? wrap.scrollHeight : collapsedPx();
      if (reduced) return settle();
      wrap.style.maxHeight = to + "px";
      wrap.animate([{ height: from + "px" }, { height: to + "px" }], { duration: 800, easing: "cubic-bezier(.22,.9,.3,1)" }).onfinish = settle;
      if (!open) PPScroll.to($("#photos"));
    });
    more.textContent = `Show all ${tiles.length} photos`;
    count.textContent = `${tiles.length} photos`;
    settle(); addEventListener("resize", () => { if (!expanded) settle(); });
  }

  /* ---------- lightbox ---------- */
  const lb = document.createElement("div");
  lb.className = "lb"; lb.hidden = true; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo viewer"); lb.setAttribute("data-scroll-contain", "");
  lb.innerHTML = `<div class="lb-scrim" data-lb-close></div>
    <figure class="lb-fig"><div class="lb-media" id="lbMedia"></div><figcaption id="lbCap"></figcaption></figure>
    <button class="icon-btn lb-close" data-lb-close aria-label="Close photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <button class="icon-btn lb-nav lb-prev" aria-label="Previous photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
    <button class="icon-btn lb-nav lb-next" aria-label="Next photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    <p class="lb-count" id="lbCount" aria-live="polite"></p>`;
  document.body.append(lb);
  const media = $("#lbMedia", lb), cap = $("#lbCap", lb), counter = $("#lbCount", lb);
  let items = [], idx = 0, origin = null, opener = null, busy = false;
  const rectOf = el => el?.isConnected ? el.getBoundingClientRect() : null;
  const inView = r => r && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;

  function show(i, dir = 0) {
    idx = (i + items.length) % items.length;
    const k = items[idx], m = IM[k];
    media.innerHTML = ph(k, true);
    media.style.setProperty("--ratio", (m.w / m.h).toFixed(4));
    cap.innerHTML = `<b>#${String(m.n).padStart(2, "0")}</b> ${esc(m.alt)}`;
    counter.textContent = items.length > 1 ? `${idx + 1} / ${items.length}` : "";
    lb.classList.toggle("single", items.length < 2);
    if (items.length > 1) window.PPPhotos?.warmKeys([items[(idx + 1) % items.length], items[(idx - 1 + items.length) % items.length], items[(idx + 2) % items.length]]);
    if (dir && !reduced) media.animate([{ opacity: 0, translate: `${dir * 70}px 0`, scale: .94 }, { opacity: 1, translate: "0 0", scale: 1 }], { duration: 520, easing: "cubic-bezier(.34,1.36,.64,1)" });
  }
  function open(list, i, from) {
    items = list; origin = from; opener = document.activeElement;
    lb.hidden = false; document.body.classList.add("locked"); window.PPSound?.play("sheet_open");
    show(i);
    lb.classList.remove("closing"); lb.classList.add("open");
    if (!reduced) {
      const a = rectOf(from), b = media.getBoundingClientRect();
      if (inView(a)) media.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, transformOrigin: "0 0", opacity: .7 }, { transform: "none", transformOrigin: "0 0", opacity: 1 }], { duration: 640, easing: "cubic-bezier(.22,.9,.3,1)" });
      else media.animate([{ opacity: 0, scale: .92 }, { opacity: 1, scale: 1 }], { duration: 400, easing: "cubic-bezier(.22,.9,.3,1)" });
    }
    $(".lb-close", lb).focus({ preventScroll: true });
  }
  function close() {
    if (lb.hidden || busy) return;
    window.PPSound?.play("sheet_close");
    const done = () => { lb.hidden = true; lb.classList.remove("open", "closing"); busy = false; if ($("#panelLayer")?.hidden !== false && $("#drawerLayer")?.hidden !== false) document.body.classList.remove("locked"); opener?.focus?.({ preventScroll: true }); };
    if (reduced) return done();
    busy = true; lb.classList.add("closing");
    const a = rectOf(items.length > 1 && origin?.dataset?.key !== items[idx] ? $(`.pw-tile[data-key="${items[idx]}"]`) : origin), b = media.getBoundingClientRect();
    const anim = inView(a)
      ? media.animate([{ transform: "none", transformOrigin: "0 0", opacity: 1 }, { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, transformOrigin: "0 0", opacity: 0 }], { duration: 480, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" })
      : media.animate([{ opacity: 1 }, { opacity: 0, scale: .94 }], { duration: 300, fill: "forwards" });
    anim.onfinish = () => { anim.cancel(); done(); };
  }
  const step = d => { if (items.length > 1 && !lb.hidden && !busy) show(idx + d, d); };

  lb.addEventListener("click", e => {
    if (e.target.closest("[data-lb-close]")) close();
    else if (e.target.closest(".lb-prev")) step(-1);
    else if (e.target.closest(".lb-next")) step(1);
  });
  // capture, so Esc and Tab never reach a panel that is open underneath
  addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); close(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); e.stopImmediatePropagation(); step(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); e.stopImmediatePropagation(); step(1); }
    else if (e.key === "Home" || e.key === "End") { if (items.length > 1) { e.preventDefault(); show(e.key === "Home" ? 0 : items.length - 1); } }
    else if (e.key === "Tab") {
      e.stopImmediatePropagation();
      const f = $$("button", lb).filter(b => b.offsetParent !== null);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
    }
  }, true);
  // swipe sideways to browse, drag down to close
  let drag = null;
  media.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, t: e.pointerType }; });
  addEventListener("pointerup", e => {
    if (!drag || lb.hidden) { drag = null; return; }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
  });

  /* ---------- what opens it ---------- */
  document.addEventListener("click", e => {
    const tile = e.target.closest(".pw-tile");
    if (tile) { const keys = $$(".pw-tile", grid).filter(t => !t.hidden).map(t => t.dataset.key); open(keys, keys.indexOf(tile.dataset.key), tile); return; }
    const g = e.target.closest(".gallery .ph-host[data-img]");
    if (g) { const keys = $$(".ph-host[data-img]", g.parentElement).map(h => h.dataset.img); open(keys, keys.indexOf(g.dataset.img), g); return; }
    const one = e.target.closest(".team-photo .ph-host[data-img], .private-media .ph-host[data-img]");
    if (one) open([one.dataset.img], 0, one);
  });
  document.addEventListener("keydown", e => {
    if ((e.key !== "Enter" && e.key !== " ") || e.target.getAttribute?.("role") !== "button") return;
    if (e.target.matches(".gallery .ph-host")) { e.preventDefault(); e.target.click(); }
  });
  const markViewable = root => $$(".gallery .ph-host, .team-photo .ph-host, .private-media .ph-host", root).forEach(h => { if (h.dataset.lb) return; h.dataset.lb = 1; h.tabIndex = 0; h.setAttribute("role", "button"); h.setAttribute("aria-label", "View photo larger"); });
  markViewable(document);
  new MutationObserver(() => markViewable($("#panel"))).observe($("#panel"), { childList: true });
})();

/* Mouse click-drag for the horizontal strips (touch already swipes). Snap is paused while dragging and comes back on release. */
(() => {
  const SEL = ".gallery, .strip, .shelf-row";
  let el = null, x0 = 0, s0 = 0, moved = false;
  document.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const t = e.target.closest(SEL);
    if (!t || t.scrollWidth <= t.clientWidth) return;
    el = t; x0 = e.clientX; s0 = t.scrollLeft; moved = false;
  });
  window.addEventListener("pointermove", e => {
    if (!el) return;
    const dx = e.clientX - x0;
    if (!moved && Math.abs(dx) < 5) return;
    moved = true; el.classList.add("dragging");
    el.scrollLeft = s0 - dx;
  });
  const end = () => { if (!el) return; el.classList.remove("dragging"); el = null; if (moved) setTimeout(() => { moved = false; }, 0); };
  window.addEventListener("pointerup", end); window.addEventListener("pointercancel", end);
  document.addEventListener("click", e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  document.addEventListener("dragstart", e => { if (e.target.closest?.(SEL)) e.preventDefault(); });
})();
