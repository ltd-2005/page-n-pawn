/* Page & Pawn · interactions. Plain JS, no build step. */
(() => {
"use strict";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rand = a => a[Math.floor(Math.random() * a.length)];
const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>';
const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>';
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_NAMES = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };
const todayKey = DAYS[new Date().getDay()];
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("pp:" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("pp:" + k, JSON.stringify(v)); } catch {} }
};
const LOC = PP.LOC_BY_ID;

/* ---------- Image slots ---------- */
// Missing images fall back to a labelled placeholder. Drop the real file into assets/img/ with the same name.
document.addEventListener("error", e => {
  const img = e.target;
  if (img.tagName === "IMG" && img.parentElement?.classList.contains("ph")) { img.parentElement.classList.add("is-empty"); img.remove(); }
}, true);
document.addEventListener("load", e => { if (e.target.tagName === "IMG") e.target.parentElement?.classList.add("has-img"); }, true);

function img(key, { cls = "", eager = false, small = false } = {}) {
  const m = PP.IMAGES[key];
  if (!m) return "";
  const n = String(m.n).padStart(2, "0");
  return `<span class="ph ${small ? "ph-small" : ""} ${cls}" style="--ar:${m.w}/${m.h}" data-n="#${n}" data-file="${key}.jpg · ${m.w}×${m.h}">` +
    `<img src="assets/img/${key}.jpg" alt="${esc(m.alt)}" width="${m.w}" height="${m.h}" ${eager ? "" : 'loading="lazy"'} decoding="async">` +
    `<span class="ph-desc">${esc(m.alt)}</span></span>`;
}
function hydrate(root = document) {
  $$(".ph-host[data-img]", root).forEach(el => { if (!el.dataset.done) { el.innerHTML = img(el.dataset.img, { eager: el.dataset.img === "hero-table" }); el.dataset.done = 1; } });
}

/* ---------- Sound (off by default) ---------- */
const sound = (() => {
  let on = false, ctx;
  const btn = $("#soundToggle");
  btn.addEventListener("click", () => {
    on = !on; btn.setAttribute("aria-pressed", on);
    btn.setAttribute("aria-label", on ? "Sound on. Turn sound off" : "Sound off. Turn sound on");
    if (on) { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); play("pop"); }
  });
  function noise(t0, dur, freq, gain, q = 1) {
    const len = Math.ceil(ctx.sampleRate * dur), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = buf; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q; g.gain.value = gain;
    s.connect(f).connect(g).connect(ctx.destination); s.start(t0);
  }
  function play(kind) {
    if (!on || !ctx) return;
    const t = ctx.currentTime;
    if (kind === "dice") for (let i = 0; i < 7; i++) noise(t + i * 0.07 + Math.random() * 0.03, 0.05, 2200 + Math.random() * 1600, 0.5, 4);
    else if (kind === "flip") noise(t, 0.28, 1400, 0.35, 0.6);
    else if (kind === "pop") noise(t, 0.06, 900, 0.5, 2);
  }
  return { play };
})();

/* ---------- Toast ---------- */
let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3600); }

/* ---------- Routing: hash = open item, so every panel can be shared ---------- */
let navDepth = 0;
function go(hash) { if (location.hash === hash) route(); else { navDepth++; location.hash = hash; } }
function closeRoute() {
  if (navDepth > 0) { navDepth--; history.back(); }
  else { history.replaceState(null, "", location.pathname + location.search); closeAll(); }
}
const routes = [];
function onRoute(prefix, fn) { routes.push([prefix, fn]); }
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  for (const [p, fn] of routes) if (h.startsWith(p)) { fn(h.slice(p.length)); return; }
  closeAll();
}
window.addEventListener("hashchange", () => route());
let closers = [];
function closeAll() { const c = closers; closers = []; c.forEach(f => f()); }

/* ---------- Focus trap for dialogs ---------- */
function trap(container, onEsc) {
  const last = document.activeElement;
  const key = e => {
    if (e.key === "Escape") { e.preventDefault(); onEsc(); }
    if (e.key !== "Tab") return;
    const f = $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', container).filter(el => el.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  };
  document.addEventListener("keydown", key);
  return () => { document.removeEventListener("keydown", key); last?.focus?.({ preventScroll: true }); };
}

/* ---------- Generic panel (expanding card) ---------- */
const layer = $("#panelLayer"), panel = $("#panel");
let panelState = null;
function openPanel(html, { from, small = false, label = "", onClose } = {}) {
  if (panelState) finishPanel(true);
  panel.className = "panel" + (small ? " small" : "");
  panel.innerHTML = `<button class="panel-close" data-close aria-label="Close">×</button>` + html;
  panel.setAttribute("aria-label", label);
  layer.hidden = false; layer.classList.remove("closing");
  document.body.classList.add("locked");
  hydrate(panel);
  const untrap = trap(panel, closeRoute);
  panelState = { from, onClose, untrap };
  if (from && !reduced) {
    const a = from.getBoundingClientRect(), b = panel.getBoundingClientRect();
    panel.animate([
      { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, transformOrigin: "0 0", opacity: .6, borderRadius: "24px" },
      { transform: "none", transformOrigin: "0 0", opacity: 1 }
    ], { duration: 780, easing: "cubic-bezier(.22,.9,.3,1)" });
  } else if (!reduced) panel.animate([{ transform: "translateY(24px) scale(.97)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 450, easing: "cubic-bezier(.22,.9,.3,1)" });
  panel.focus({ preventScroll: true });
  sound.play("flip");
  closers.push(() => finishPanel());
  return panel;
}
function finishPanel(instant = false) {
  if (!panelState) return;
  const { from, onClose, untrap } = panelState; panelState = null; untrap();
  const done = () => { layer.hidden = true; panel.innerHTML = ""; document.body.classList.remove("locked"); onClose?.(); };
  if (instant || reduced) return done();
  layer.classList.add("closing");
  let anim;
  if (from && from.isConnected) {
    const a = from.getBoundingClientRect(), b = panel.getBoundingClientRect();
    anim = panel.animate([{ transform: "none", transformOrigin: "0 0", opacity: 1 },
      { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, transformOrigin: "0 0", opacity: 0 }],
      { duration: 540, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" });
  } else anim = panel.animate([{ opacity: 1 }, { opacity: 0, transform: "translateY(20px)" }], { duration: 300, fill: "forwards" });
  anim.onfinish = () => { anim.cancel(); done(); };
}
layer.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeRoute(); });

/* ================= 1. HERO ================= */
const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
function setDie(el, v) {
  el.innerHTML = Array.from({ length: 9 }, (_, i) => PIPS[v].includes(i + 1) ? "<i></i>" : "<span></span>").join("");
  el.style.setProperty("--dr", (Math.random() * 30 - 15).toFixed(1) + "deg");
  el.dataset.v = v;
}
setDie($("#die1"), 5); setDie($("#die2"), 2);
function rollDice(dice, cb) {
  sound.play("dice");
  const vals = dice.map(() => 1 + Math.floor(Math.random() * 6));
  dice.forEach((d, i) => {
    d.classList.remove("rolling"); void d.offsetWidth;
    if (!reduced) {
      let k = 0; const t = setInterval(() => { setDie(d, 1 + Math.floor(Math.random() * 6)); if (++k > 6) { clearInterval(t); setDie(d, vals[i]); } }, 110);
      d.classList.add("rolling");
    } else setDie(d, vals[i]);
  });
  setTimeout(() => cb(vals), reduced ? 0 : 900);
}
$("#heroDice").addEventListener("click", () => {
  const rr = $("#rollResult"); rr.classList.remove("show");
  rollDice([$("#die1"), $("#die2")], ([a, b]) => {
    const loc = PP.LOCATIONS[(a + b) % 3];
    rr.innerHTML = `<h3>${loc.name}, ${loc.borough}</h3>
      <p class="small" style="margin:-.4rem 0 .9rem">${esc(loc.peek)}</p>
      <div class="row"><button class="btn btn-primary btn-sm" data-visit="${loc.id}">Visit this one</button><button class="btn btn-ghost btn-sm" data-reroll>Roll again</button></div>`;
    rr.classList.add("show");
    rr.dataset.loc = loc.id;
  });
});
$("#rollResult").addEventListener("click", e => {
  if (e.target.closest("[data-visit]")) { const id = e.target.closest("[data-visit]").dataset.visit; $("#rollResult").classList.remove("show"); $("#tables").scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); setTimeout(() => go("#table-" + id), reduced ? 0 : 700); }
  if (e.target.closest("[data-reroll]")) $("#heroDice").click();
});
$("#heroBook").addEventListener("click", () => { sound.play("flip"); $("#stories").scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); });
$("#heroCup").addEventListener("click", () => $("#menu").scrollIntoView({ behavior: reduced ? "auto" : "smooth" }));

/* ================= 2. STORIES ================= */
const seen = new Set(store.get("seen", []));
$("#rings").innerHTML = PP.STORIES.map(s => `<li><button class="ring-btn ${seen.has(s.id) ? "seen" : ""}" data-story="${s.id}" aria-label="Story: ${esc(s.label)}">
  <span class="ring"><span class="ring-in">${img(s.img, { small: true })}</span></span><span class="lbl">${esc(s.label)}</span></button></li>`).join("");
$("#rings").addEventListener("click", e => { const b = e.target.closest("[data-story]"); if (b) go("#story-" + b.dataset.story); });

const SV = { el: $("#storyViewer"), frame: $("#svFrame"), si: 0, i: 0, start: 0, elapsed: 0, paused: false, raf: 0, untrap: null, dur: 6500 };
function storyOpen(id) {
  const si = PP.STORIES.findIndex(s => s.id === id); if (si < 0) return closeAll();
  if (SV.el.hidden) {
    const ring = $(`[data-story="${id}"] .ring`);
    if (ring) { const r = ring.getBoundingClientRect(); SV.frame.style.setProperty("--fx", (r.left + r.width / 2 - innerWidth / 2) + "px"); SV.frame.style.setProperty("--fy", (r.top + r.height / 2 - innerHeight / 2) + "px"); }
    SV.el.hidden = false; SV.el.classList.remove("closing"); SV.el.classList.add("open");
    document.body.classList.add("locked");
    SV.untrap = trap(SV.el, closeRoute);
    closers.push(storyClose);
    $("#svClose").focus({ preventScroll: true });
  }
  SV.si = si; storyShow(0);
}
function storyShow(i) {
  const s = PP.STORIES[SV.si];
  SV.i = i; SV.start = performance.now(); SV.elapsed = 0; SV.paused = false; $("#svPause").innerHTML = ICON_PAUSE; $("#svPause").setAttribute("aria-label", "Pause");
  seen.add(s.id); store.set("seen", [...seen]); $(`[data-story="${s.id}"]`)?.classList.add("seen");
  $("#svTitle").textContent = s.label; $("#svRing").innerHTML = img(s.img, { small: true });
  $("#svBars").innerHTML = s.slides.map((_, k) => `<span><i style="width:${k < i ? 100 : 0}%"></i></span>`).join("");
  const sl = s.slides[i];
  const media = $("#svMedia"); media.innerHTML = img(s.img, { eager: true }); media.classList.toggle("dim", i > 0);
  let html = "";
  if (sl.poll) {
    const votes = store.get("poll:" + s.id + i, null);
    html = `<h3>${esc(sl.poll)}</h3><div class="sv-poll">${sl.opts.map((o, k) => `<button data-vote="${k}"><i></i><span>${esc(o)}<em></em></span></button>`).join("")}</div>`;
    setTimeout(() => votes !== null && showPoll(votes), 0);
  } else if (sl.dice) {
    html = `<h3>${esc(sl.t)}</h3><div class="sv-dice"><button class="die" id="svDie" aria-label="Roll for a shelf secret"></button><p id="svSecret">Every roll turns up something we've never written down before. Well, six things.</p></div>`;
  } else html = `<h3>${esc(sl.t)}</h3>${sl.s ? `<p>${esc(sl.s)}</p>` : ""}`;
  const tx = $("#svText"); tx.innerHTML = html; tx.classList.remove("anim"); void tx.offsetWidth; tx.classList.add("anim");
  if (sl.dice) setDie($("#svDie"), 6);
  SV.dur = sl.poll || sl.dice ? 9000 : 6500;
  cancelAnimationFrame(SV.raf); SV.raf = requestAnimationFrame(storyTick);
}
function showPoll(choice) {
  const s = PP.STORIES[SV.si], sl = s.slides[SV.i];
  const base = sl.opts.map((_, k) => 30 + ((s.id.length * 7 + k * 13) % 40));
  base[choice] += 1;
  const tot = base.reduce((a, b) => a + b, 0);
  $$(".sv-poll button").forEach((b, k) => { const pct = Math.round(base[k] / tot * 100); b.querySelector("i").style.width = pct + "%"; b.querySelector("em").textContent = pct + "%" + (k === choice ? " · yours" : ""); b.disabled = true; });
}
function storyTick(now) {
  if (SV.el.hidden) return;
  if (!SV.paused) SV.elapsed = now - SV.start;
  else SV.start = now - SV.elapsed;
  const p = clamp(SV.elapsed / SV.dur, 0, 1);
  const bar = $$("#svBars i")[SV.i]; if (bar) bar.style.width = p * 100 + "%";
  if (p >= 1) return storyNext();
  SV.raf = requestAnimationFrame(storyTick);
}
function storyNext() {
  const s = PP.STORIES[SV.si];
  if (SV.i < s.slides.length - 1) return storyShow(SV.i + 1);
  if (SV.si < PP.STORIES.length - 1) { const n = PP.STORIES[SV.si + 1].id; history.replaceState(null, "", "#story-" + n); storyOpen(n); }
  else closeRoute();
}
function storyPrev() {
  if (SV.i > 0) return storyShow(SV.i - 1);
  if (SV.si > 0) { const n = PP.STORIES[SV.si - 1].id; history.replaceState(null, "", "#story-" + n); SV.si--; storyShow(0); }
  else storyShow(0);
}
function storyPause(v) { SV.paused = v; $("#svPause").innerHTML = v ? ICON_PLAY : ICON_PAUSE; $("#svPause").setAttribute("aria-label", v ? "Play" : "Pause"); }
function storyClose() {
  cancelAnimationFrame(SV.raf); SV.untrap?.();
  const done = () => { SV.el.hidden = true; SV.el.classList.remove("open", "closing"); document.body.classList.remove("locked"); };
  if (reduced) return done();
  SV.el.classList.add("closing"); setTimeout(done, 300);
}
// tap / hold / swipe
let down = null;
SV.frame.addEventListener("pointerdown", e => {
  if (e.target.closest(".sv-top button, .sv-poll, .sv-dice")) return;
  down = { x: e.clientX, y: e.clientY, t: performance.now(), zone: e.target.closest(".sv-zone") };
  down.hold = setTimeout(() => storyPause(true), 220);
});
SV.frame.addEventListener("pointerup", e => {
  if (!down) return; clearTimeout(down.hold);
  const dy = e.clientY - down.y, dt = performance.now() - down.t;
  if (dy > 90) closeRoute();
  else if (dt < 220 && down.zone) down.zone.id === "svNext" ? storyNext() : storyPrev();
  else if (SV.paused) storyPause(false);
  down = null;
});
SV.frame.addEventListener("pointercancel", () => { if (down) clearTimeout(down.hold); down = null; });
$("#svNext").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); storyNext(); } });
$("#svPrev").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); storyPrev(); } });
$("#svClose").addEventListener("click", closeRoute);
$("#svPause").addEventListener("click", () => storyPause(!SV.paused));
SV.el.addEventListener("click", e => {
  const v = e.target.closest("[data-vote]");
  if (v) { const s = PP.STORIES[SV.si]; store.set("poll:" + s.id + SV.i, +v.dataset.vote); showPoll(+v.dataset.vote); sound.play("pop"); SV.start = performance.now() - SV.dur * 0.55; }
  if (e.target.closest("#svDie")) {
    rollDice([$("#svDie")], ([v]) => { $("#svSecret").textContent = PP.SHELF_SECRETS[v - 1]; SV.start = performance.now() - 1500; });
  }
});
document.addEventListener("keydown", e => {
  if (SV.el.hidden) return;
  if (e.key === "ArrowRight") storyNext();
  else if (e.key === "ArrowLeft") storyPrev();
  else if (e.key === " " && !e.target.closest("button")) { e.preventDefault(); storyPause(!SV.paused); }
});
onRoute("story-", storyOpen);

/* ================= 3. LOCATION BOXES ================= */
$("#boxes").innerHTML = PP.LOCATIONS.map(l => `
  <button class="box rv" data-loc="${l.id}" data-c="${l.accent}" aria-label="Open ${l.name}, ${l.borough}">
    <span class="box-base"><span class="peek">${esc(l.peek)}</span></span>
    <span class="box-lid">
      <span class="lid-art">${img(l.id + "-lid")}</span>
      <span class="lid-text"><h3>${l.name}</h3><span class="line">${esc(l.lidLine)}</span></span>
      <span class="lid-meta"><span>${l.since} · ${l.houseGames.length * 40 + 412} games</span><span class="open-cta">Lift the lid ↑</span></span>
    </span>
  </button>`).join("");
$$(".box").forEach(b => {
  if (!reduced) {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; b.style.setProperty("--ry", (x * 8).toFixed(2) + "deg"); b.style.setProperty("--rx", (-y * 6).toFixed(2) + "deg"); });
    b.addEventListener("pointerleave", () => { b.style.setProperty("--ry", "0deg"); b.style.setProperty("--rx", "0deg"); });
  }
  b.addEventListener("click", () => go("#table-" + b.dataset.loc));
});

function subBullet(line) { return `<span class="sub-bullet ${line === "6" ? "s6" : line}">${line}</span>`; }
function mapSVG(l) {
  const [px, py] = l.map.pin; const [stop, sx, sy] = l.map.stops[0];
  const c = { denim: "#3B5C8A", pine: "#2F5D50", mustard: "#E4A92F" }[l.accent];
  return `<svg viewBox="0 0 400 300" role="img" aria-label="Map of ${l.name}: ${esc(l.address)}, near ${esc(stop)} station">
    <rect width="400" height="300" fill="#EFE5D2"/>
    <path d="M0 210 C 90 200, 140 260, 220 300 L0 300Z" fill="#cfe0dc" opacity=".8"/>
    <g stroke="#fffaf0" stroke-width="14" stroke-linecap="round" fill="none"><path d="M-10 120 H410"/><path d="M-10 230 Q 200 215 410 240"/><path d="M110 -10 V310"/><path d="M290 -10 L 270 310"/></g>
    <g stroke="rgba(43,29,22,.12)" stroke-width="6" fill="none"><path d="M-10 60 H410"/><path d="M200 -10 V310"/><path d="M40 -10 V310"/><path d="M350 -10 V310"/></g>
    <g font-family="Figtree, sans-serif" font-size="11" font-weight="600" fill="#5A4638">
      <text x="8" y="112">${esc(l.map.streets[0])}</text><text x="8" y="222" transform="rotate(-2 8 222)">${esc(l.map.streets[1])}</text>
      <text x="118" y="20" transform="rotate(90 118 20)">${esc(l.map.streets[2])}</text><text x="298" y="20" transform="rotate(92 298 20)">${esc(l.map.streets[3])}</text></g>
    <g transform="translate(${sx * 4} ${sy * 3})"><circle r="9" fill="#2B1D16"/><text y="4" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="Figtree">M</text>
      <text x="14" y="4" font-size="12" font-weight="700" fill="#2B1D16" font-family="Figtree">${esc(stop)}</text></g>
    <g transform="translate(${px * 4} ${py * 3})"><ellipse cx="0" cy="4" rx="10" ry="4" fill="rgba(0,0,0,.2)"/><path d="M0 0 C -14 -16, -14 -34, 0 -34 C 14 -34, 14 -16, 0 0Z" fill="${c}"/><circle cy="-23" r="5" fill="#F4ECDD"/>
      <text x="16" y="-18" font-family="Fraunces, Georgia, serif" font-size="17" font-weight="600" fill="#2B1D16">we're here</text></g>
  </svg>`;
}
function coverColor(title) { return [...PP.GAMES, ...PP.BOOKS].find(x => x.title === title)?.color || "#7A6A52"; }
const lum = n => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(n >> 16) + .7152 * f((n >> 8) & 255) + .0722 * f(n & 255); };
const contrastWith = (hex, fg) => { const L = lum(parseInt(hex.slice(1), 16)), F = lum(fg); return (Math.max(L, F) + .05) / (Math.min(L, F) + .05); };
// true when dark text (espresso) reads better than white on this colour
function isLight(hex) { return contrastWith(hex, 0x2B1D16) > contrastWith(hex, 0xFFFFFF); }
// mid-tones where neither text colour reaches 4.5:1 get darkened until white text does
function readable(hex) {
  let c = hex, n = parseInt(hex.slice(1), 16), k = 1;
  while (Math.max(contrastWith(c, 0x2B1D16), contrastWith(c, 0xFFFFFF)) < 4.6 && k > .5) { k -= .04; c = "#" + [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(v * k).toString(16).padStart(2, "0")).join(""); }
  return c;
}
function tonight(locId) {
  const ev = (PP.WEEK[todayKey] || []).filter(e => e.loc === locId);
  if (!ev.length) return `<div class="tonight"><span class="hand">Tonight at this table</span><b>No event, just open tables.</b><span class="small" style="color:rgba(244,236,221,.75)">Walk in, pick a game, stay a while.</span></div>`;
  return `<div class="tonight"><span class="hand">Tonight at this table</span>${ev.map(e => `<b>${esc(e.title)}</b><span>${esc(e.time)} · ${esc(e.price)}</span>`).join("<br>")}</div>`;
}
function locationPanel(id) {
  const l = LOC[id]; if (!l) return closeAll();
  const box = $(`.box[data-loc="${id}"]`);
  box?.classList.add("lifting");
  document.body.dataset.accent = l.accent;
  sound.play("pop");
  const mini = (t, kind) => { const c = coverColor(t); return `<span class="mini-cover ${kind} ${isLight(c) ? "light" : ""}" style="background:${c};${isLight(c) ? "color:#2B1D16" : ""}">${esc(t)}</span>`; };
  const html = `
    <header class="loc-hero"><h2 class="display">${l.name}</h2><span class="hand">${esc(l.lidLine)}</span></header>
    <div class="gallery" id="gal">${l.gallery.map(g => `<div class="ph-host" data-img="${g}"></div>`).join("")}</div>
    <div class="gallery-nav">${l.gallery.map((_, i) => `<button aria-label="Photo ${i + 1}" class="${i ? "" : "on"}" data-g="${i}"></button>`).join("")}</div>
    <div class="loc-body">
      <div>
        <h3>The room</h3><p style="margin-top:0">${esc(l.desc)}</p>
        <p class="suits">Good for: ${esc(l.suits)}</p>
        <h3>House games</h3><div class="strip">${l.houseGames.map(t => mini(t, "game")).join("")}</div>
        <h3>Local shelf</h3><div class="strip">${l.shelf.map(t => mini(t, "")).join("")}</div>
        <div class="loc-actions">
          <button class="btn btn-primary" data-book data-loc="${l.id}">Book a table</button>
          <a class="btn btn-ghost" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.address)}" target="_blank" rel="noopener">Get directions</a>
          <button class="btn btn-ghost" data-mem="${l.id}">Memories from here</button>
        </div>
      </div>
      <div>
        <div class="map">${mapSVG(l)}</div>
        <dl class="facts">
          <div><dt>Address</dt><dd>${esc(l.address)}</dd></div>
          <div><dt>Hours</dt><dd class="hours">${l.hours.map(([d, h]) => `<span>${d}</span><span>${h}</span>`).join("")}</dd></div>
          <div><dt>Subway</dt><dd>${l.subway.map(([line, s]) => `<div style="border:0;padding:.1rem 0;display:block">${subBullet(line)}${esc(s)}</div>`).join("")}</dd></div>
          <div><dt>Access</dt><dd>${esc(l.access)}</dd></div>
          <div><dt>Dogs</dt><dd>${esc(l.dog)}</dd></div>
          <div><dt>Strollers</dt><dd>${esc(l.stroller)}</dd></div>
          <div><dt>Phone</dt><dd><a href="tel:${l.phone.replace(/\D/g, "")}">${l.phone}</a></dd></div>
        </dl>
        ${tonight(l.id)}
      </div>
    </div>`;
  const delay = box && !reduced && layer.hidden ? 260 : 0;
  setTimeout(() => {
    const p = openPanel(html, { from: box, label: `${l.name}, ${l.borough}`, onClose: () => { box?.classList.remove("lifting"); if (!$("#drawerLayer").hidden) return; delete document.body.dataset.accent; } });
    const gal = $("#gal", p);
    gal.addEventListener("scroll", () => { const i = Math.round(gal.scrollLeft / (gal.scrollWidth - gal.clientWidth || 1) * (l.gallery.length - 1)); $$(".gallery-nav button", p).forEach((b, k) => b.classList.toggle("on", k === i)); }, { passive: true });
    $(".gallery-nav", p).addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (b) gal.children[+b.dataset.g].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); });
    p.addEventListener("click", e => { const m = e.target.closest("[data-mem]"); if (m) { const id = m.dataset.mem; closeRoute(); setTimeout(() => { setMemFilter(id); $("#memories").scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); }, 450); } });
  }, delay);
}
onRoute("table-", locationPanel);

/* ================= 4. THE LONG TABLE (diorama) ================= */
const MEEPLE = `<svg viewBox="0 0 40 40"><path fill="currentColor" d="M20 4a6 6 0 0 1 6 6c0 2-1 3-2 4l9 4c2 1 3 3 1 5l-6 1 4 12h-8l-4-8-4 8H8l4-12-6-1c-2-2-1-4 1-5l9-4c-1-1-2-2-2-4a6 6 0 0 1 6-6z"/></svg>`;
(function longTable() {
  const track = $("#ltTrack"), sec = $("#long-table");
  const O = [];
  const o = (cls, x, y, extra = "", inner = "") => O.push(`<div class="lt-o ${cls}" style="left:${x}vw;top:${y}%;${extra}">${inner}</div>`);
  // stop 0: the quiet hour
  o("laptop", 34, 52, "transform:rotate(-6deg)"); o("mug", 56, 70); o("book open", 60, 34, "transform:rotate(8deg)");
  o("book", 22, 64, "background:#3B5C8A;transform:rotate(-14deg)"); o("pencil", 70, 80, "transform:rotate(30deg)");
  O.push(`<figure class="lt-o lt-print" style="left:78vw;top:42%;--rot:5deg;margin:0">${img("longtable-print-1")}<figcaption>2 pm, window seat</figcaption></figure>`);
  // stop 1: golden hour
  o("board", 128, 38, "transform:rotate(-4deg)"); o("mug", 160, 30); o("cards", 162, 62, "transform:rotate(12deg)"); o("cards red", 168, 60, "transform:rotate(-8deg)");
  o("plate", 184, 44); o("book", 196, 66, "background:#D6452F;transform:rotate(20deg)"); o("meeple", 142, 76, "color:#D6452F;transform:rotate(-20deg)", MEEPLE);
  // stop 2: first rounds
  o("cards", 226, 50, "transform:rotate(-20deg)"); o("cards", 232, 52, "transform:rotate(-4deg)"); o("cards red", 238, 50, "transform:rotate(14deg)");
  o("glass", 252, 30); o("glass", 262, 74); o("mug", 274, 36); o("die", 248, 66, "", ""); o("die", 252, 70, "", "");
  O.push(`<figure class="lt-o lt-print" style="left:282vw;top:40%;--rot:-6deg;margin:0">${img("longtable-print-2")}<figcaption>6:45, round one</figcaption></figure>`);
  // stop 3: late game
  o("score", 330, 40, "transform:rotate(-5deg)", "Ana &nbsp;&nbsp;12 · 31 · 58<br>Kofi &nbsp;19 · 33 · 55<br>Me &nbsp;&nbsp;&nbsp;&nbsp;8 · 26 · ??");
  o("pencil", 346, 82, "transform:rotate(-15deg)"); o("board", 360, 36, "transform:rotate(6deg);box-shadow:inset 0 0 0 8px #2F5D50");
  o("meeple", 372, 50, "color:#E4A92F", MEEPLE); o("meeple", 380, 62, "color:#3B5C8A;transform:rotate(30deg)", MEEPLE); o("die", 396, 74); o("plate", 400, 34);
  // stop 4: last round
  o("chair", 440, 82, "transform:rotate(180deg)"); o("chair", 470, 84, "transform:rotate(180deg)");
  o("lamp", 478, 36); o("mug", 450, 54); o("book", 496, 60, "background:#2F5D50;transform:rotate(-8deg)");
  O.push(`<figure class="lt-o lt-print" style="left:500vw;top:26%;--rot:4deg;margin:0;transform:translateX(-60%)">${img("longtable-print-3")}<figcaption>11:55, last lamp</figcaption></figure>`);
  // lamp pools that switch on as evening comes
  [[240, 50], [360, 50], [470, 40]].forEach(([x, y]) => O.push(`<div class="lt-o lamp-pool" style="left:${x - 18}vw;top:${y - 40}%;width:36vw;height:80%"></div>`));
  // notecards
  PP.LONGTABLE.forEach((s, i) => O.push(`<article class="lt-card" style="left:${105 * i + 4}vw;--rot:${i % 2 ? 2 : -2}deg"><span class="time">${s.time}</span><h3>${esc(s.title)}</h3><p>${esc(s.note)}</p></article>`));
  track.insertAdjacentHTML("beforeend", O.join(""));
  $$(".lt-o.die", track).forEach(d => setDie(d, 1 + Math.floor(Math.random() * 6)));
  $$(".lt-o.die", track).forEach(d => d.classList.add("die"));

  if (reduced) return;
  const clock = $("#ltClock"), bar = $("#ltBar");
  const mins = PP.LONGTABLE.map(s => { const [h, m] = s.time.split(/[: ]/); return ((+h % 12) + (s.time.includes("pm") ? 12 : 0)) * 60 + +m; });
  let ticking = false;
  function update() {
    ticking = false;
    const r = sec.getBoundingClientRect(), total = sec.offsetHeight - innerHeight;
    const p = clamp(-r.top / total, 0, 1);
    if (r.bottom < 0 || r.top > innerHeight) return;
    const vw = innerWidth, maxX = track.offsetWidth - vw;
    track.style.transform = `translate3d(${-p * maxX}px,0,0)`;
    sec.style.setProperty("--p", p.toFixed(4));
    // sun moves across: shadows swing from long-left to short, then lamplight casts down-right
    const sx = p < .6 ? -22 + p / .6 * 28 : 6 + (p - .6) * 20, sy = p < .6 ? 16 - p * 8 : 10 + (p - .6) * 10;
    track.style.setProperty("--sx", sx.toFixed(1) + "px"); track.style.setProperty("--sy", sy.toFixed(1) + "px");
    track.style.setProperty("--lamp", clamp((p - .45) / .3, 0, 1).toFixed(3));
    const f = p * (mins.length - 1), k = Math.min(Math.floor(f), mins.length - 2), m = mins[k] + (mins[k + 1] - mins[k]) * (f - k);
    const hh = Math.floor(m / 60), mm = Math.floor(m % 60 / 5) * 5;
    clock.textContent = `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, "0")} ${hh >= 12 ? "pm" : "am"}`;
    clock.parentElement.style.setProperty("--clock", (m / 720 * 360 % 360) + "deg");
    bar.parentElement.style.setProperty("--p", p.toFixed(4));
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update); update();
})();

/* ================= 5. THE SHELF ================= */
const FILTERS = ["All", "Quick games", "Cooperative", "For two", "Family", "Strategy", "Fiction", "Comics", "Non-fiction"];
let shelfFilter = "All";
$("#shelfFilters").innerHTML = FILTERS.map(f => `<button class="token" aria-pressed="${f === "All"}" data-f="${f}">${f}</button>`).join("");
const spine = (it, kind) => {
  const col = readable(it.color), light = isLight(col);
  return `<button class="spine ${kind} ${light ? "light" : ""}" style="--c:${col};--h:${kind === "game" ? it.h + 30 : it.h}px;--w:${kind === "game" ? Math.max(70, it.title.length * 7.4 + 14) : 30 + (it.title.length % 4) * 5}px"
    data-${kind}="${slug(it.title)}" data-tags="${it.tags.join("|")}" data-tip="${esc(it.title)}" aria-label="${esc(it.title)}${it.author ? " by " + esc(it.author) : ""}">${esc(it.title)}</button>`;
};
// decorative filler spines (unlabelled) so the shelf looks lived-in
const FILL = ["#6b5a48", "#8a3b2c", "#3f4f63", "#556b4f", "#a58b5f", "#4a3a5c", "#7d6b52", "#2f3e3a"];
const filler = (k, game) => `<span class="spine filler ${game ? "game" : ""}" aria-hidden="true" style="--c:${FILL[k % FILL.length]};--h:${game ? 96 + (k * 17) % 40 : 120 + (k * 23) % 56}px;--w:${game ? 70 + (k * 13) % 30 : 18 + (k * 7) % 14}px"></span>`;
const stack = `<span class="book-stack" aria-hidden="true"><i style="--c:#3B5C8A;width:120px"></i><i style="--c:#C5532F;width:108px"></i><i style="--c:#7A6A52;width:126px"></i><i style="--c:#2F5D50;width:112px"></i></span>`;
const plant = `<span class="shelf-plant" aria-hidden="true"><svg viewBox="0 0 60 90"><path d="M30 52 C 10 40, 6 20, 14 8 C 22 22, 28 34, 30 52 M30 52 C 50 40, 56 22, 48 6 C 40 22, 32 34, 30 52 M30 52 C 26 30, 30 14, 32 2 C 36 18, 34 34, 30 52" fill="#5E8B4A"/><path d="M12 52 h36 l-5 36 h-26z" fill="#C5532F"/></svg></span>`;
$("#bookRow").innerHTML = PP.BOOKS.map((b, i) => spine(b, "book") + (i % 2 ? filler(i, false) : "") + (i === 4 ? filler(i + 3, false) + filler(i + 5, false) : "") + (i === 6 ? stack : "") + (i === 10 ? plant : "")).join("") + filler(20, false) + filler(21, false) + `<span class="bookend" aria-hidden="true"></span>`;
$("#gameRow").innerHTML = PP.GAMES.map((g, i) => spine(g, "game") + (i % 4 === 3 ? filler(i, true) : "")).join("") + filler(30, true);
$("#shelfFilters").addEventListener("click", e => {
  const b = e.target.closest("[data-f]"); if (!b) return;
  shelfFilter = b.dataset.f; sound.play("pop");
  $$("#shelfFilters .token").forEach(t => t.setAttribute("aria-pressed", t === b));
  let any = 0;
  $$(".spine.filler, .book-stack, .shelf-plant").forEach(f => f.classList.toggle("dim", shelfFilter !== "All"));
  $$(".spine:not(.filler)").forEach(s => { const ok = shelfFilter === "All" || s.dataset.tags.split("|").includes(shelfFilter); s.classList.toggle("dim", !ok); any += ok; });
  $("#shelfEmpty").hidden = !!any;
});
const tip = document.createElement("div"); tip.className = "tip"; document.body.append(tip);
$(".bookcase").addEventListener("pointerover", e => { const s = e.target.closest(".spine"); if (!s) return; tip.textContent = s.dataset.tip; const r = s.getBoundingClientRect(); tip.style.left = r.left + r.width / 2 - tip.offsetWidth / 2 + "px"; tip.style.top = r.top - 44 + "px"; tip.classList.add("show"); });
$(".bookcase").addEventListener("pointerout", e => { if (e.target.closest(".spine")) tip.classList.remove("show"); });
$(".bookcase").addEventListener("click", e => { const s = e.target.closest(".spine"); if (!s) return; tip.classList.remove("show"); go(s.dataset.book ? "#book-" + s.dataset.book : "#game-" + s.dataset.game); });

function coverHTML(it, kind) {
  const light = isLight(it.color);
  return `<div class="cover ${kind} ${light ? "light" : ""}" style="--c:${it.color}"><small>${kind === "game" ? it.players + " players" : "Page &amp; Pawn shelf"}</small><b>${esc(it.title)}</b><small>${kind === "game" ? it.time : esc(it.author)}</small></div>`;
}
const whereList = w => w.map(id => `<span class="dot dot-${id}"></span>${LOC[id].name}`).join(" &nbsp; ");
function itemPanel(kind, s) {
  const it = (kind === "game" ? PP.GAMES : PP.BOOKS).find(x => slug(x.title) === s); if (!it) return closeAll();
  const sp = $(`.spine[data-${kind}="${s}"]`);
  sp?.classList.add("pulled"); sound.play("flip");
  const body = kind === "game"
    ? `<h2 class="display">${esc(it.title)}</h2><p class="by">${it.tags.join(" · ")}</p><p>${esc(it.desc)}</p>
       <div class="stats"><span class="stat">Players<b>${it.players}</b></span><span class="stat">Play time<b>${it.time}</b></span><span class="stat">Age<b>${it.age}</b></span></div>`
    : `<h2 class="display">${esc(it.title)}</h2><p class="by">${esc(it.author)}</p><p>“${esc(it.review)}”</p><div class="stats">${it.tags.map(t => `<span class="stat"><b>${t}</b></span>`).join("")}</div>`;
  setTimeout(() => openPanel(`<div class="item-card">${coverHTML(it, kind)}<div>${body}<p class="avail">On the shelf at: ${whereList(it.where)}</p>
    <button class="btn btn-primary btn-sm" data-book data-loc="${it.where[0]}">Save a table to ${kind === "game" ? "play" : "read"} it</button></div></div>`,
    { from: sp, small: true, label: it.title, onClose: () => sp?.classList.remove("pulled") }), sp && !reduced && layer.hidden ? 280 : 0);
}
onRoute("game-", s => itemPanel("game", s));
onRoute("book-", s => itemPanel("book", s));
$("#surpriseBtn").addEventListener("click", e => {
  const g = rand(PP.GAMES), b = rand(PP.BOOKS); sound.play("dice");
  openPanel(`<div class="double"><h2 class="display">Date night, sorted.</h2>
    <div class="double-pair">${coverHTML(g, "game")}<span class="amp">&amp;</span>${coverHTML(b, "book")}</div>
    <p><b>${esc(g.title)}</b> (${g.players} players, ${g.time}), then <b>${esc(b.title)}</b> by ${esc(b.author)} while you argue about the score.</p>
    <div class="row" style="display:flex;gap:.6rem;justify-content:center;flex-wrap:wrap;margin-top:1rem"><button class="btn btn-primary btn-sm" data-book data-loc="${g.where[0]}" data-group="2">Book it for two</button><button class="btn btn-ghost btn-sm" id="againBtn">Shuffle again</button></div></div>`,
    { from: e.currentTarget, small: true, label: "Date night double bill" });
  closers.push(() => {});
  $("#againBtn").addEventListener("click", () => $("#surpriseBtn").click());
});

/* ================= 6. SETUP (rulebook) ================= */
$("#setup").innerHTML = PP.SETUP.map(s => `<li class="rv"><span class="num">${s.n}</span>${img(s.img)}<h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("");

/* ================= 7. MENU ================= */
$("#menuGrid").innerHTML = PP.MENU.map((m, i) => `<article class="sheet rv" style="--rot:${[-1.2, .8, -.5][i]}deg">${img(m.img)}<div class="sheet-in">
  <h3>${esc(m.cat)}<small>round ${i + 1}</small></h3><table>${m.items.map(([n, p]) => `<tr><td>${esc(n)}</td><td>${p}</td></tr>`).join("")}</table></div></article>`).join("");

/* ================= 8. PEOPLE ================= */
$("#staff").innerHTML = PP.STAFF.map(p => `<button class="person rv" aria-label="${esc(p.name)}, ${esc(p.role)}. Flip card" aria-pressed="false">
  <span class="person-in"><span class="person-front">${img(p.img)}<h3>${esc(p.name)}</h3><p><span>${esc(p.role)}</span><span class="hand">${LOC[p.loc].name}</span></p></span>
  <span class="person-back"><span class="hand">Flip side</span><p>${esc(p.fact)}</p><span class="fav">Will happily teach you: <b>${esc(p.game)}</b></span></span></span></button>`).join("");
$("#staff").addEventListener("click", e => { const p = e.target.closest(".person"); if (!p) return; const f = p.classList.toggle("flipped"); p.setAttribute("aria-pressed", f); sound.play("flip"); });

/* ================= 9. MEMORY WALL ================= */
const NAPKIN = `<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M60 14a8 8 0 0 1 8 8c0 3-1 4-3 5l12 5c3 1 4 4 1 6l-8 1 5 16H64l-4-10-4 10H45l5-16-8-1c-3-2-2-5 1-6l12-5c-2-1-3-2-3-5a8 8 0 0 1 8-8z"/><path d="M30 78 h60 M38 62 v16 M82 62 v16 M34 62 h52"/><path d="M96 20 q8 -8 14 0 M100 30 q6 -6 10 0"/></svg>`;
let memories = [...store.get("myMemories", []), ...PP.MEMORIES];
let memFilter = "all";
function memHTML(m, i) {
  const rot = (((i * 37) % 9) - 4) * 0.9 + (m.type === "bookmark" ? 3 : 0);
  let inner = "";
  if (m.type === "polaroid") inner = `<span class="mem-polaroid" style="display:block;position:relative">${img(m.img)}<span class="cap">${esc(m.front)}</span></span>`;
  else if (m.type === "note") inner = `<span class="mem-note ${m.loc}" style="display:block">${esc(m.text)}<small>${esc(m.by)}</small></span>`;
  else if (m.type === "ticket") inner = `<span class="mem-ticket" style="display:block">${esc(m.text)}<small>${esc(m.by)}</small></span>`;
  else if (m.type === "score") inner = `<span class="mem-score" style="display:block"><b>${esc(m.title)}</b>${m.rows.map(([n, s]) => `<span>${esc(n)}<span>${s}</span></span>`).join("")}<small>${esc(m.by)}</small></span>`;
  else if (m.type === "bookmark") inner = `<span class="mem-bookmark" style="display:block">${esc(m.text)}<small>${esc(m.by)}</small></span>`;
  else if (m.type === "napkin") inner = `<span class="mem-napkin">${NAPKIN}<span>${esc(m.by)}</span></span>`;
  return `<button class="mem" style="--rot:${rot.toFixed(1)}deg" data-mem-i="${i}" data-loc="${m.loc}" aria-label="Memory from ${LOC[m.loc].name}: ${esc(m.front || m.text || m.title)}"><span class="pin ${m.loc}"></span>${inner}</button>`;
}
function renderWall(dropFirst = false) {
  $("#cork").innerHTML = memories.map(memHTML).join("") + `<button class="mem mem-add-btn" style="--rot:-2deg" id="pinBtn"><span class="mem-add">+ Pin your memory<span>Add a note to the wall. We read every one.</span></span></button>`;
  if (dropFirst) $("#cork .mem")?.classList.add("drop");
  applyMemFilter();
}
function applyMemFilter() { $$("#cork .mem[data-loc]").forEach(m => m.classList.toggle("dim", memFilter !== "all" && m.dataset.loc !== memFilter)); }
function setMemFilter(f) {
  memFilter = f;
  $$("#memFilters .token").forEach(t => t.setAttribute("aria-pressed", t.dataset.mf === f));
  if (!reduced) {
    const items = $$("#cork .mem"), first = items.map(el => el.getBoundingClientRect());
    applyMemFilter();
    items.forEach((el, i) => { const r = el.getBoundingClientRect(); const dx = first[i].left - r.left, dy = first[i].top - r.top; if (dx || dy) el.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], { duration: 500, easing: "cubic-bezier(.22,.9,.3,1)" }); });
  } else applyMemFilter();
}
$("#memFilters").innerHTML = [["all", "All"], ["greenpoint", "Brooklyn"], ["astoria", "Queens"], ["motthaven", "Bronx"]]
  .map(([k, n]) => `<button class="token" data-mf="${k}" aria-pressed="${k === "all"}">${k !== "all" ? `<span class="dot dot-${k}"></span>` : ""}${n}</button>`).join("");
$("#memFilters").addEventListener("click", e => { const b = e.target.closest("[data-mf]"); if (b) { setMemFilter(b.dataset.mf); sound.play("pop"); } });
renderWall();
$("#cork").addEventListener("click", e => {
  if (e.target.closest("#pinBtn")) return go("#pin");
  const m = e.target.closest("[data-mem-i]"); if (m) go("#memory-" + m.dataset.memI);
});
onRoute("memory-", i => {
  const m = memories[+i]; if (!m) return closeAll();
  const from = $(`[data-mem-i="${i}"]`);
  const where = `<p class="small"><span class="dot dot-${m.loc}"></span>${LOC[m.loc].name}, ${LOC[m.loc].borough}</p>`;
  let html;
  if (m.type === "polaroid") html = `<div class="mem-open"><button class="flip" id="flip" aria-label="Flip the photo"><span class="flip-in"><span class="flip-front">${img(m.img)}<span class="cap">${esc(m.front)}</span></span><span class="flip-back">${esc(m.back)}</span></span></button><p class="hand">tap to flip it over</p>${where}</div>`;
  else if (m.type === "score") html = `<div class="mem-open"><p class="mem-big">${esc(m.title)}: ${m.rows.map(r => r.join(" ")).join(", ")}.<br>${esc(m.by)}</p>${where}</div>`;
  else if (m.type === "napkin") html = `<div class="mem-open"><div style="width:min(320px,100%)">${NAPKIN.replace('aria-hidden="true"', 'style="stroke:#3B5C8A;fill:none;stroke-width:2.2;stroke-linecap:round"')}</div><p class="mem-big">A meeple taking the afternoon off. ${esc(m.by)}</p>${where}</div>`;
  else html = `<div class="mem-open"><p class="mem-big">${esc(m.text)}</p><p class="hand">${esc(m.by)}</p>${where}${m.pending ? `<p class="small">Waiting for a staff member to pin it properly.</p>` : ""}</div>`;
  const p = openPanel(html, { from, small: true, label: "Memory" });
  const f = $("#flip", p);
  if (f) { f.addEventListener("click", () => { f.classList.toggle("flipped"); sound.play("flip"); }); if (!reduced) setTimeout(() => f.classList.add("flipped"), 700); }
});
onRoute("pin", () => {
  const p = openPanel(`<form class="mem-form" id="memForm"><h2 class="display">Pin your memory</h2>
    <label>Your name (or initials)<input name="name" required maxlength="40"></label>
    <label>Which table?<select name="loc">${PP.LOCATIONS.map(l => `<option value="${l.id}">${l.name}, ${l.borough}</option>`).join("")}</select></label>
    <label>Your note<textarea name="text" required maxlength="160" placeholder="The time we…"></textarea></label>
    <label>Photo (optional)<input type="file" name="photo" accept="image/*"></label>
    <button class="btn btn-primary">Pin it</button><p class="small">Notes are read by a human before they go on the real wall.</p></form>`, { from: $("#pinBtn"), small: true, label: "Pin your memory" });
  $("#memForm", p).addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const m = { type: "note", loc: fd.get("loc"), text: fd.get("text").trim(), by: "— " + fd.get("name").trim(), pending: true };
    const mine = store.get("myMemories", []); mine.unshift(m); store.set("myMemories", mine);
    memories.unshift(m);
    closeRoute();
    setTimeout(() => { if (memFilter !== "all" && memFilter !== m.loc) setMemFilter("all"); renderWall(true); sound.play("flip"); $("#cork").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); toast("You are on the wall. Come and find your note."); }, 500);
  });
});

/* ================= 10. THIS WEEK ================= */
const WEEK_ORDER = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
let activeDay = todayKey;
$("#days").innerHTML = WEEK_ORDER.map(d => `<button class="day" role="tab" id="tab-${d}" aria-controls="events" aria-selected="${d === activeDay}" tabindex="${d === activeDay ? 0 : -1}" data-day="${d}">${DAY_NAMES[d].slice(0, 3)}${d === todayKey ? '<span class="today">today</span>' : ""}</button>`).join("");
function renderDay(d, openId) {
  activeDay = d;
  $$(".day").forEach(b => { const on = b.dataset.day === d; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
  $("#events").setAttribute("aria-labelledby", "tab-" + d);
  $("#events").innerHTML = PP.WEEK[d].map(e => `<div class="event ${e.id === openId ? "open" : ""}" id="ev-${e.id}">
    <button class="ev-toggle" style="all:unset;cursor:pointer;display:grid;gap:.35rem" aria-expanded="${e.id === openId}" data-ev="${e.id}">
      <span class="loc"><span class="dot dot-${e.loc}"></span>${LOC[e.loc].name}, ${LOC[e.loc].borough}</span><h3>${esc(e.title)}</h3><span class="when">${esc(e.time)}</span></button>
    <div class="more"><div><p>${esc(e.desc)}</p><div class="meta"><span><b>Host</b> ${esc(e.host)}</span><span><b>Price</b> ${esc(e.price)}</span></div>
      <div class="acts"><button class="btn btn-primary btn-sm" data-book data-loc="${e.loc}" data-event="${esc(e.title)}">Reserve a seat</button><button class="btn btn-ghost btn-sm" data-ics="${e.id}">Add to calendar</button></div></div></div></div>`).join("");
}
renderDay(activeDay);
$("#days").addEventListener("click", e => { const b = e.target.closest("[data-day]"); if (b) { renderDay(b.dataset.day); sound.play("pop"); } });
$("#days").addEventListener("keydown", e => {
  const i = WEEK_ORDER.indexOf(activeDay);
  const n = e.key === "ArrowRight" ? (i + 1) % 7 : e.key === "ArrowLeft" ? (i + 6) % 7 : -1;
  if (n < 0) return; e.preventDefault(); renderDay(WEEK_ORDER[n]); $("#tab-" + WEEK_ORDER[n]).focus();
});
$("#events").addEventListener("click", e => {
  const t = e.target.closest("[data-ev]");
  if (t) { const ev = t.closest(".event"); const open = ev.classList.toggle("open"); t.setAttribute("aria-expanded", open); if (open) history.replaceState(null, "", "#event-" + t.dataset.ev); }
  const c = e.target.closest("[data-ics]"); if (c) downloadICS(c.dataset.ics);
});
onRoute("event-", id => {
  const d = WEEK_ORDER.find(k => PP.WEEK[k].some(e => e.id === id)); if (!d) return;
  renderDay(d, id); setTimeout(() => $("#ev-" + id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" }), 50);
});
function parseTime(str) {
  const parts = str.split("–").map(s => s.trim().toLowerCase());
  const conv = (s, mer) => {
    if (s === "noon") return [12, 0]; if (s === "midnight") return [24, 0]; if (s === "close") return null;
    const m = s.match(/(\d+)(?::(\d+))?\s*(am|pm)?/); if (!m) return null;
    let h = +m[1]; const mm = +(m[2] || 0); const ap = m[3] || mer;
    if (ap === "pm" && h < 12) h += 12; if (ap === "am" && h === 12) h = 0; return [h, mm];
  };
  const mer2 = (parts[1].match(/am|pm/) || [])[0];
  const a = conv(parts[0], mer2); let b = conv(parts[1]);
  if (!b) b = [a[0] + 3, a[1]];
  return [a, b];
}
function downloadICS(id) {
  const d = WEEK_ORDER.find(k => PP.WEEK[k].some(e => e.id === id)); const ev = PP.WEEK[d].find(e => e.id === id); const l = LOC[ev.loc];
  const date = new Date(); const target = DAYS.indexOf(d); date.setDate(date.getDate() + ((target - date.getDay() + 7) % 7));
  const [[h1, m1], [h2, m2]] = parseTime(ev.time);
  const stamp = (h, m) => { const x = new Date(date); x.setHours(h, m, 0, 0); const p = n => String(n).padStart(2, "0"); return `${x.getFullYear()}${p(x.getMonth() + 1)}${p(x.getDate())}T${p(x.getHours())}${p(x.getMinutes())}00`; };
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Page & Pawn//Events//EN", "BEGIN:VEVENT", `UID:${id}-${stamp(h1, m1)}@pageandpawn.nyc`, `DTSTAMP:${stamp(new Date().getHours(), 0)}`,
    `DTSTART;TZID=America/New_York:${stamp(h1, m1)}`, `DTEND;TZID=America/New_York:${stamp(h2, m2)}`, `SUMMARY:${ev.title} · Page & Pawn ${l.name}`,
    `LOCATION:${l.address.replace(/,/g, "\\,")}`, `DESCRIPTION:${ev.desc.replace(/,/g, "\\,")} Host: ${ev.host}. ${ev.price}.`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = `page-and-pawn-${id}.ics`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast("Calendar file downloaded. See you there.");
}

/* ================= 11. QUIZ ================= */
let answers = [];
function quizRender() {
  const body = $("#quizBody");
  if (answers.length < PP.QUIZ.length) {
    const q = PP.QUIZ[answers.length];
    body.innerHTML = `<span class="quiz-step">Question ${answers.length + 1} of ${PP.QUIZ.length}</span><p class="quiz-q">${q.q}</p><div class="quiz-opts">${q.opts.map(([t, v]) => `<button class="token" data-a="${v}">${t}</button>`).join("")}</div>`;
    return;
  }
  const [who, mood, read] = answers;
  const score = { greenpoint: 0, astoria: 0, motthaven: 0 };
  ({ solo: ["greenpoint"], two: ["greenpoint", "motthaven"], group: ["astoria"], family: ["astoria", "astoria"] })[who].forEach(k => score[k]++);
  ({ quiet: ["greenpoint", "motthaven"], comp: ["astoria"], loud: ["astoria"], long: ["motthaven", "greenpoint"] })[mood].forEach(k => score[k]++);
  ({ fiction: ["greenpoint"], comics: ["motthaven", "motthaven"], nonfic: ["astoria"], none: [] })[read].forEach(k => score[k]++);
  const loc = LOC[Object.entries(score).sort((a, b) => b[1] - a[1])[0][0]];
  const games = { solo: { quiet: "Wingspan", comp: "Wingspan", loud: "Sushi Go Party!", long: "Terraforming Mars" }, two: { quiet: "Patchwork", comp: "Jaipur", loud: "Codenames", long: "Root" },
    group: { quiet: "Hanabi", comp: "Splendor", loud: "Codenames", long: "Root" }, family: { quiet: "Kingdomino", comp: "Ticket to Ride", loud: "Dixit", long: "Carcassonne" } };
  const books = { fiction: { greenpoint: "Piranesi", astoria: "Kitchen", motthaven: "The Brief Wondrous Life of Oscar Wao" }, comics: { greenpoint: "Persepolis", astoria: "Nimona", motthaven: "Saga, Vol. 1" }, nonfic: { greenpoint: "Just Kids", astoria: "Braiding Sweetgrass", motthaven: "Persepolis" } };
  const game = games[who][mood], book = read === "none" ? null : books[read][loc.id];
  document.body.dataset.accent = loc.accent;
  $("#quizBody").innerHTML = `<div class="quiz-result"><span class="quiz-step">Your night</span><p class="verdict">${loc.name}, ${esc(game)}${book ? ", and " + esc(book) : ", and a second coffee"}.</p>
    <div class="trio"><div><small>Table</small><b>${loc.name}</b><br><span class="small">${esc(loc.lidLine)}</span></div><div><small>Game</small><b>${esc(game)}</b></div><div><small>${book ? "Book" : "Instead of a book"}</small><b>${book ? esc(book) : "Morning bun"}</b></div></div>
    <div class="row"><button class="btn btn-primary" data-book data-loc="${loc.id}" data-group="${{ solo: 1, two: 2, group: 6, family: 4 }[who]}">Book this table</button><button class="btn btn-ghost" id="quizAgain">Play again</button></div></div>`;
}
$("#quizBody").addEventListener("click", e => {
  const a = e.target.closest("[data-a]"); if (a) { answers.push(a.dataset.a); sound.play("pop"); quizRender(); $("#quizBody .token, #quizBody .btn")?.focus({ preventScroll: true }); }
  if (e.target.closest("#quizAgain")) { answers = []; delete document.body.dataset.accent; quizRender(); }
});
quizRender();

/* ================= 13. HOUSE RULES ================= */
$("#rulesList").innerHTML = PP.RULES.map(([q, a], i) => `<div class="rule"><button aria-expanded="false" aria-controls="ans-${i}" id="q-${i}"><span class="n">${i + 1}.</span><span>${esc(q)}</span><span class="pm" aria-hidden="true"></span></button>
  <div class="ans" id="ans-${i}" role="region" aria-labelledby="q-${i}"><div><p>${esc(a)}</p></div></div></div>`).join("");
$("#rulesList").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const r = b.parentElement; const o = r.classList.toggle("open"); b.setAttribute("aria-expanded", o); });

/* ================= FOOTER ================= */
$("#footerLocs").innerHTML = PP.LOCATIONS.map(l => `<div><b><span class="dot dot-${l.id}"></span>${l.name}</b><p>${esc(l.address)}</p><p>${l.phone}</p></div>`).join("");
(function signoff() {
  const h = new Date().getHours();
  $("#signoff").textContent = h >= 5 && h < 11 ? "The kettle is on." : h < 17 ? "Plenty of tables this afternoon." : h < 21 ? "The lamps are on." : "Last round?";
})();
$("#year").textContent = new Date().getFullYear();
$("#newsletter").addEventListener("submit", e => { e.preventDefault(); $("#nlMsg").textContent = "You're in. First pairing arrives Friday."; e.target.reset(); });

/* ================= BOOKING DRAWER ================= */
const dl = $("#drawerLayer"), drawer = $("#drawer");
let bk = { loc: null, size: 2 }, drawerUntrap = null, drawerFormHTML = $("#drawerBody").innerHTML;
function bookingWire() {
  $("#locTokens").innerHTML = PP.LOCATIONS.map(l => `<button type="button" class="token" data-bl="${l.id}" aria-pressed="false"><span class="dot dot-${l.id}"></span>${l.name}</button>`).join("");
  const sel = $("#bkTime"); const opts = [];
  for (let m = 9 * 60; m <= 22 * 60; m += 30) { const h = Math.floor(m / 60), mm = m % 60; opts.push(`<option>${((h + 11) % 12) + 1}:${String(mm).padStart(2, "0")} ${h >= 12 ? "pm" : "am"}</option>`); }
  sel.innerHTML = opts.join(""); sel.value = "6:30 pm";
  const d = new Date(), iso = new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  $("#bkDate").min = iso; $("#bkDate").value = iso;
  $("#bkDate").addEventListener("change", bookingNote);
  $("#bkByo").addEventListener("change", e => $("#byoLabel").textContent = e.target.checked ? "We're bringing our own game" : "We'll borrow a game");
}
function bookingSetLoc(id) {
  bk.loc = id; $$("#locTokens .token").forEach(t => t.setAttribute("aria-pressed", t.dataset.bl === id));
  document.body.dataset.accent = LOC[id].accent; bookingNote();
}
function bookingNote() {
  const n = $("#bkNote"); if (!n) return;
  if (!bk.loc) { n.textContent = "Pick a table and we'll hold it for you."; return; }
  const day = DAYS[new Date($("#bkDate").value + "T12:00").getDay()];
  const l = LOC[bk.loc];
  n.textContent = (day === "Mon" && l.id !== "greenpoint") ? `${l.name} is closed on Mondays. Greenpoint is open, or try Tuesday?` : `${l.name}: ${l.address}. ${bk.size > 8 ? "For groups over 8 we'll call to confirm." : "Tables are held for 15 minutes."}`;
}
function openDrawer(pre = {}) {
  if (!dl.hidden) return;
  $("#drawerBody").innerHTML = drawerFormHTML; bookingWire();
  bk = { loc: null, size: +pre.group || 2 }; $("#bkSize").textContent = bk.size;
  dl.hidden = false; dl.classList.remove("closing");
  document.body.classList.add("locked");
  if (pre.loc) bookingSetLoc(pre.loc); else bookingNote();
  if (pre.event) $("#bkNote").textContent = `Reserving for ${pre.event}. ` + $("#bkNote").textContent;
  drawerUntrap = trap(drawer, closeDrawer);
  setTimeout(() => (pre.loc ? $("#bkDate") : $("#locTokens .token")).focus({ preventScroll: true }), 50);
}
function closeDrawer() {
  if (dl.hidden) return;
  drawerUntrap?.();
  const done = () => { dl.hidden = true; if (!panelState) document.body.classList.remove("locked"); if (!panelState && !answers.length) delete document.body.dataset.accent; };
  if (reduced) return done();
  dl.classList.add("closing"); setTimeout(done, 340);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-book]"); if (!b) return;
  e.preventDefault(); openDrawer({ loc: b.dataset.loc, group: b.dataset.group, event: b.dataset.event });
});
dl.addEventListener("click", e => {
  if (e.target.closest("[data-close-drawer]")) return closeDrawer();
  const t = e.target.closest("[data-bl]"); if (t) { bookingSetLoc(t.dataset.bl); sound.play("pop"); }
  const s = e.target.closest("[data-step]"); if (s) { bk.size = clamp(bk.size + +s.dataset.step, 1, 30); $("#bkSize").textContent = bk.size; bookingNote(); }
});
drawer.addEventListener("submit", e => {
  e.preventDefault();
  const f = drawer;
  if (!bk.loc) { $("#bkNote").textContent = "Which table? Pick one of the three above."; $("#locTokens .token").focus(); return; }
  for (const n of ["name", "contact"]) if (!f.elements[n].value.trim()) { f.elements[n].focus(); $("#bkNote").textContent = n === "name" ? "We need a name for the reservation card." : "A phone number or email, so we can confirm."; return; }
  const l = LOC[bk.loc], date = new Date($("#bkDate").value + "T12:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  $("#drawerBody").innerHTML = `<div class="booked"><span class="hand">Saved. We'll keep a seat warm.</span>
    <div class="ticket"><b>${esc(f.elements.name.value)}, party of ${bk.size}</b><span>${l.name}, ${date} at ${$("#bkTime").value}</span><span class="small">${$("#bkByo").checked ? "Bringing your own game" : "Borrowing from the wall"} · ${esc(l.address)}</span></div>
    <p class="small">A confirmation goes to ${esc(f.elements.contact.value)} within the hour. Running late? Call ${l.phone}.</p>
    <button type="button" class="btn btn-ghost" data-close-drawer>Done</button></div>`;
  sound.play("dice");
});

/* ================= Scroll niceties ================= */
const heroTable = $("#heroTable"), objs = $$(".obj[data-depth]");
const mast = $("#masthead"); let lastY = scrollY;
function onScroll() {
  const y = scrollY;
  if (!reduced && y < innerHeight * 1.2) {
    const k = Math.min(y / innerHeight, 1);
    heroTable.style.setProperty("--tilt", (k * 14).toFixed(2) + "deg");
    heroTable.style.setProperty("--lift", (k * -20).toFixed(1) + "px");
    objs.forEach(o => o.style.setProperty("--drift", (-y * o.dataset.depth * .18).toFixed(1) + "px"));
  }
  mast.classList.toggle("hide", y > 500 && y > lastY && !document.body.classList.contains("locked"));
  lastY = y;
}
let sTick = false;
addEventListener("scroll", () => { if (!sTick) { sTick = true; requestAnimationFrame(() => { sTick = false; onScroll(); }); } }, { passive: true });

$$(".section-head, .private-copy, .quiz-card, .rules-list").forEach(el => el.classList.add("rv"));
// Items that enter together (a row of cards, the staff grid) arrive 70ms apart; the delay is cleared afterwards so hover transitions stay instant.
const io = new IntersectionObserver(es => {
  let i = 0;
  es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    if (!reduced && i) { el.style.transitionDelay = Math.min(i, 5) * 70 + "ms"; setTimeout(() => { el.style.transitionDelay = ""; }, 1100); }
    el.classList.add("in"); io.unobserve(el); i++;
  });
}, { rootMargin: "0px 0px -8% 0px" });
$$(".rv").forEach(el => io.observe(el));
const navLinks = $$(".nav a");
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach(a => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });

hydrate();
route();
})();
