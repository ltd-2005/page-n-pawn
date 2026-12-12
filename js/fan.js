/* Page & Pawn · hero card fan carousel.
   A hand of game-box cards fanned around a point below them. Drag, swipe, arrow keys or the two buttons turn the fan; the card in front sets the big name behind it
   (and its colour). Plain CSS 3D transforms, one rAF loop through PPFrame that only runs while something moves. Cards come from PP.CARDS (js/data.js).
   Ticket to Ride is the 3D card: its box is the live three.js model (js/hero3d.js, loaded after the page, never for reduced motion, Save-Data, 2G or no WebGL;
   the transparent still stays otherwise). Card art slots: assets/img/card/<slug>.jpg (see images.md). */
(() => {
  "use strict";
  const fan = document.getElementById("fan"), host = document.getElementById("fanCards"), stage = document.getElementById("heroStage");
  if (!fan || !host || !stage || !window.PP || !PP.CARDS) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const cards = PP.CARDS, N = cards.length;
  const nameEl = document.getElementById("heroName"), nameSpan = nameEl.firstElementChild;
  const metaEl = document.getElementById("fanMeta"), liveEl = document.getElementById("fanLive");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- build ---------- */
  const lum = hex => { const n = parseInt(hex.slice(1), 16), f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(n >> 16) + .7152 * f((n >> 8) & 255) + .0722 * f(n & 255); };
  const placeNames = ids => { const n = (ids || []).map(id => PP.LOC_BY_ID?.[id]?.name || id); return n.length > 1 ? n.slice(0, -1).join(", ") + " and " + n[n.length - 1] : n[0] || ""; };
  host.innerHTML = cards.map((c, i) => {
    const dark = lum(c.color) < .28;
    const art = c.three
      ? `<div class="fc-art three"><div class="fc-3d" id="hero3d"><img class="hero-poster" src="assets/img/hero-cutout.webp" width="1200" height="900" alt="" fetchpriority="high" decoding="async" draggable="false"><canvas class="hero-canvas"></canvas></div></div>`
      : `<div class="fc-art"><img src="assets/img/obj/${c.fallback}.png" alt="" width="800" height="800" loading="lazy" decoding="async" draggable="false"></div>`;
    return `<div class="fc" role="group" aria-roledescription="slide" aria-label="${esc(c.title)}, ${i + 1} of ${N}">` +
      `<div class="fc-body" style="--c:${c.color};--cink:${dark ? "var(--paper)" : "var(--espresso)"}">${art}` +
      `<h2 class="fc-title">${esc(c.title)}</h2>` +
      `<p class="fc-meta"><span>${esc(c.players)} players</span><span>${esc(c.time)}</span><span>${esc(c.age)}</span></p></div></div>`;
  }).join("");
  const els = [...host.children], bodies = els.map(e => e.firstElementChild);
  // your own art replaces the placeholder once its file exists (assets/img/card/<slug>.png); probed when the browser is idle
  const probe = () => cards.forEach((c, i) => {
    if (c.three) return;
    const im = new Image(); im.onload = () => { const t = bodies[i].querySelector(".fc-art img"); t.src = im.src; t.closest(".fc-art").classList.add("photo"); };
    im.src = `assets/img/card/${c.slug}.jpg`;
  });
  (window.requestIdleCallback || (f => setTimeout(f, 600)))(probe);

  /* ---------- state ---------- */
  let pos = 0, target = 0, active = -1, busy = false, drag = null, step = 160, deg = 10, vis = 3.1, mobile = false, inView = true, hover = false, lastTouch = -1e9;
  const wrap = x => x - N * Math.round(x / N);
  const readSizes = () => {
    const cs = getComputedStyle(stage);
    deg = parseFloat(cs.getPropertyValue("--fan-step")) || 10; vis = parseFloat(cs.getPropertyValue("--fan-vis")) || 3.1;
    const w = els[0].offsetWidth || 240; step = w * (innerWidth <= 860 ? .62 : .5); mobile = innerWidth <= 860;
  };

  /* ---------- draw: one write per frame, no layout reads ---------- */
  function render() {
    for (let i = 0; i < N; i++) {
      const d = wrap(i - pos), a = Math.abs(d), el = els[i], b = bodies[i];
      if (a > vis) { if (!el.dataset.hide) { el.dataset.hide = 1; } continue; }
      if (el.dataset.hide) delete el.dataset.hide;
      const lift = Math.max(0, 1 - a);
      el.style.transform = `rotate(${(d * deg).toFixed(2)}deg)`;
      el.style.opacity = a < vis - .8 ? 1 : ((vis - a) / .8).toFixed(3);
      el.style.zIndex = 100 - Math.round(a * 10);
      b.style.transform = `perspective(1100px) translateY(${(-lift * (mobile ? 10 : 22)).toFixed(1)}px) rotateY(${(d * -7).toFixed(2)}deg) scale(${(1 + .1 * lift).toFixed(3)})`;
      b.style.setProperty("--dim", (Math.min(a, 1.4) * .16).toFixed(3));
    }
    const a = ((Math.round(pos) % N) + N) % N;
    if (a !== active) setActive(a);
  }
  function tick() {
    busy = false;
    const now = performance.now(), dt = Math.min((now - (tick.t || now)) / 1000, .05); tick.t = now;
    if (!(drag && drag.moved)) {
      if (reduced) pos = target;
      else { pos += (target - pos) * (1 - Math.exp(-dt * 8)); if (Math.abs(target - pos) < .0008) pos = target; }
    }
    render();
    if ((drag && drag.moved) || pos !== target) kick(true);
  }
  function kick(keep) { if (busy) return; busy = true; if (!keep) tick.t = performance.now(); PPFrame.write(tick); }

  /* ---------- the featured card ---------- */
  let liveT = 0, firstSet = true;
  function setActive(a) {
    const c = cards[a]; active = a;
    stage.style.setProperty("--c", c.color);
    nameEl.style.setProperty("--n", Math.max(c.title.length, 5));
    nameSpan.textContent = c.title;
    if (!firstSet && !reduced && nameSpan.animate) nameSpan.animate([{ opacity: 0, transform: "translateY(.14em)" }, { opacity: 1, transform: "none" }], { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" });
    firstSet = false;
    metaEl.innerHTML = `<b>${String(a + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}</b> ${c.where ? "On the shelf at " + esc(placeNames(c.where)) + "." : ""}`;
    els.forEach((e, i) => e.setAttribute("aria-current", i === a ? "true" : "false"));
    clearTimeout(liveT); liveT = setTimeout(() => { liveEl.textContent = `${c.title}, ${c.players} players, ${c.time}. ${a + 1} of ${N}.`; }, 450);
    if (hero) hero.setActive(!!c.three && inView);
  }
  const go = n => { target = Math.round(target) + n; kick(); };
  const goTo = i => { const d = Math.round(wrap(i - Math.round(pos))); go(d); };
  const touched = () => { lastTouch = performance.now(); };

  /* ---------- input ---------- */
  fan.addEventListener("pointerdown", e => {
    if (e.button > 0) return;
    touched();
    drag = { x: e.clientX, y: e.clientY, pos, moved: false, id: e.pointerId, s: [[e.clientX, e.timeStamp]] };
  });
  fan.addEventListener("pointermove", e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(e.clientY - drag.y) > Math.abs(dx) * 1.2 && e.pointerType === "touch") return;
      drag.moved = true; fan.classList.add("dragging"); try { fan.setPointerCapture(e.pointerId); } catch (_) {}
    }
    pos = drag.pos - dx / step; target = pos;
    drag.s.push([e.clientX, e.timeStamp]); while (drag.s.length > 2 && e.timeStamp - drag.s[0][1] > 110) drag.s.shift();
    kick();
  });
  const end = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null; touched(); fan.classList.remove("dragging");
    if (e.type === "pointercancel") { target = Math.round(pos); kick(); return; }
    if (d.moved) {
      const s = d.s, dt = Math.max(e.timeStamp - s[0][1], 1), v = (e.clientX - s[0][0]) / dt;      // px per ms
      const fling = Math.max(-2, Math.min(2, (-v * 260) / step));
      target = Math.round(pos + fling); kick();
    } else {
      const card = e.target.closest(".fc");
      if (card && els.indexOf(card) !== active) goTo(els.indexOf(card));
    }
  };
  fan.addEventListener("pointerup", end); fan.addEventListener("pointercancel", end);
  fan.addEventListener("keydown", e => {
    const k = e.key;
    if (k === "ArrowRight") { e.preventDefault(); touched(); go(1); }
    else if (k === "ArrowLeft") { e.preventDefault(); touched(); go(-1); }
    else if (k === "Home") { e.preventDefault(); touched(); goTo(0); }
    else if (k === "End") { e.preventDefault(); touched(); goTo(N - 1); }
  });
  document.getElementById("fanPrev").addEventListener("click", () => { touched(); go(-1); });
  document.getElementById("fanNext").addEventListener("click", () => { touched(); go(1); });
  fan.addEventListener("pointerenter", () => { hover = true; }); fan.addEventListener("pointerleave", () => { hover = false; });
  fan.addEventListener("focusin", () => { hover = true; }); fan.addEventListener("focusout", () => { hover = false; });

  /* ---------- auto-turn: the next card every 1.5 s, looping. Paused while the fan is dragged, hovered or focused and for 2.5 s after any manual turn;
     off while the hero is off screen, the tab is hidden or the welcome screen is up; never under reduced motion ---------- */
  if (!reduced) {
    setInterval(() => {
      if (drag || hover || !inView || document.hidden || document.documentElement.classList.contains("sp-lock")) return;
      if (performance.now() - lastTouch < 2500) return;
      go(1);
    }, 1500);
  }

  /* ---------- visibility, size ---------- */
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (hero) hero.setActive(inView && active === 0); }, { rootMargin: "60px" }).observe(stage);
  let rT = 0; addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(() => PPFrame.read(() => { readSizes(); PPFrame.write(render); }), 120); });

  /* ---------- the 3D box ---------- */
  let hero = null;
  const box = document.getElementById("hero3d");
  const net = navigator.connection || {};
  let can3d = !!box && !reduced && !net.saveData && !/(^|-)2g$/.test(net.effectiveType || "");
  if (can3d) { try { can3d = !!document.createElement("canvas").getContext("webgl2"); } catch (_) { can3d = false; } }
  if (can3d) {
    const boot = () => {
      const s = document.createElement("script"); s.src = "js/hero3d.js";
      s.onload = () => {
        hero = window.PPHero = PPHero3D.start({ canvas: box.querySelector(".hero-canvas"), url: "assets/models/hero-box.glb", onReady: () => PPFrame.write(() => box.classList.add("live")) });
        hero.setActive(active === 0 && inView);
        if (fine) {                                  // mouse and pen turn the box toward the pointer (Đạt's request: the one cursor-follow on the site); touch never does
          addEventListener("pointermove", e => { if (e.pointerType !== "touch") hero.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); }, { passive: true });
          document.documentElement.addEventListener("pointerleave", () => hero.setPointer(0, 0));
        }
      };
      document.head.append(s);
    };
    const go3 = () => (window.requestIdleCallback ? requestIdleCallback(boot, { timeout: 1500 }) : setTimeout(boot, 200));
    document.readyState === "complete" ? go3() : addEventListener("load", go3, { once: true });
  }

  readSizes(); render();
  window.PPFan = { go, goTo };
})();
