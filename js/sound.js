/* Page & Pawn sound: small UI sounds from the Daybook pack (assets/audio, see README there).
   Nothing loads or plays before the first click, tap or key press. Never plays on scroll. */
(() => {
  const KEY = "pp-sound";
  const FILES = ["click_down", "click_up", "hover_hover", "tab_select", "sheet_open", "sheet_close", "switch_on", "switch_off",
    "tick_check", "tick_uncheck", "over_enter", "pickup_pickup", "drop_drop", "success_done"];
  const GAIN = { hover_hover: 0.45, click_up: 0.7, success_done: 0.8 };
  /* names used by older calls in main.js */
  const ALIAS = { pop: "tab_select", flip: "pickup_pickup", dice: "drop_drop" };
  const MASTER = 0.4 * 1.85 * 2; /* 0.74 -> 1.48: 100% louder than before; loudest source peaks at -10 dBFS so this stays under the -3 dB limiter */
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  let on = stored ? stored === "on" : !reduced;
  let ctx = null, master = null, started = false;
  const bufs = {};

  const btn = document.getElementById("soundToggle");
  function paint() {
    if (!btn) return;
    btn.setAttribute("aria-pressed", on);
    btn.setAttribute("aria-label", on ? "Sound on. Turn sound off" : "Sound off. Turn sound on");
  }
  paint();

  function load(name) {
    return fetch(`assets/audio/${name}.mp3`).then(r => r.arrayBuffer()).then(b => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no)))
      .then(b => { bufs[name] = b; }).catch(() => {});
  }
  function start() {
    if (started) { if (ctx && ctx.state === "suspended") ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    started = true;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = MASTER;
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.1;
    master.connect(lim).connect(ctx.destination);
    /* small files, fetched one at a time in idle time so photos keep the network */
    const queue = FILES.slice();
    const next = () => { const n = queue.shift(); if (n) load(n).then(() => (window.requestIdleCallback ? requestIdleCallback(next, { timeout: 800 }) : setTimeout(next, 60))); };
    next();
  }

  function play(name, vol = 1) {
    name = ALIAS[name] || name;
    if (!on || !ctx || ctx.state === "closed") return;
    if (ctx.state === "suspended") ctx.resume();
    const b = bufs[name]; if (!b) return;
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = b; s.playbackRate.value = 0.97 + Math.random() * 0.06;
    g.gain.value = (GAIN[name] || 1) * vol;
    s.connect(g).connect(master); s.start();
  }

  function set(v) {
    on = v; paint();
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (e) {}
  }
  if (btn) btn.addEventListener("click", () => {
    start();
    if (on) { play("switch_off"); set(false); }
    else { set(true); setTimeout(() => play("switch_on"), 30); }
  });

  /* first gesture unlocks audio; only when sound is on */
  const unlock = () => { if (on) start(); };
  addEventListener("pointerdown", unlock, { capture: true, passive: true });
  addEventListener("keydown", unlock, { capture: true, passive: true });

  const PRESS = "button, .btn, .token, .icon-btn";
  let pressed = false;
  document.addEventListener("pointerdown", e => {
    if (e.button > 0) return;
    const t = e.target.closest(PRESS);
    pressed = !!t && t !== btn && !t.closest("[role=tab], .day, [data-day], [data-mf], [data-f], [data-a], [data-bl], .tale, .person, .pw-tile, [data-lb-close], .panel-close");
    if (pressed) play("click_down");
  }, { passive: true });
  document.addEventListener("pointerup", () => { if (pressed) { pressed = false; play("click_up"); } }, { passive: true });

  /* jumping to a section from the nav, rail or brand */
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && !a.classList.contains("btn") && a.getAttribute("href").length > 1 && !a.closest("#panel")) play("over_enter");
  }, { passive: true });

  document.addEventListener("change", e => {
    const t = e.target;
    if (t.matches && t.matches('input[type="checkbox"], input[type="radio"]')) play(t.checked ? "tick_check" : "tick_uncheck");
  });

  /* hover: mouse and pen only, never touch */
  let lastHover = 0, lastEl = null;
  document.addEventListener("pointerover", e => {
    if (e.pointerType === "touch") return;
    const t = e.target.closest && e.target.closest(".btn, .token, .day, .tale, .pw-tile, .nav a, .icon-btn, .person");
    if (!t || t === lastEl || t.contains(e.relatedTarget)) return;
    lastEl = t;
    const now = performance.now();
    if (now - lastHover < 120) return;
    lastHover = now; play("hover_hover");
  }, { passive: true });
  document.addEventListener("pointerout", e => { if (lastEl && !lastEl.contains(e.relatedTarget)) lastEl = null; }, { passive: true });

  window.PPSound = { play };
})();
