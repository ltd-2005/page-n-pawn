/* Page & Pawn · photo loading. Plain JS, no libraries. Loaded after the sections are rendered.
   Native lazy loading waits until a photo is nearly on screen, so a fast scroll or a nav jump lands on empty frames. This takes over once the first screen is in:
   1. anything within two screens loads now, and keeps doing so as you scroll
   2. after the page has loaded, every other photo comes in during idle time, nearest first, three at a time
   3. a photo is shown only once it has loaded and decoded, so it paints in one go and fades in instead of popping
   4. a nav jump asks for the target section's photos before the glide starts; the lightbox warms its neighbours
   Save-Data and 2G only get step 1. While no real photos have been dropped in yet (the hero file is missing) only step 1 runs, so there is no burst of failed requests. */
(() => {
  "use strict";
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const net = navigator.connection || {};
  const lean = !!net.saveData || /(^|-)2g$/.test(net.effectiveType || "");

  // resolves when the photo is loaded and decoded (or has failed), so it can be shown in one paint
  const settle = img => new Promise(res => {
    const done = () => { if (img.naturalWidth) { img.decode ? img.decode().then(() => { show(img); res(); }, () => { show(img); res(); }) : (show(img), res()); } else res(); };
    if (img.complete) done();
    else { img.addEventListener("load", done, { once: true }); img.addEventListener("error", res, { once: true }); }
  });
  const show = img => img.closest(".ph")?.classList.add("has-img");
  const fetchNow = img => img._ahead || (img.loading = "eager", img._ahead = settle(img));

  const jobs = [];                                                       // { el, run }: el places the job on the page
  const warmed = new Set();
  // photos with no element yet are warmed in the format this browser will actually request
  const fmt = new Promise(res => { const t = new Image(); t.onload = () => res("avif"); t.onerror = () => res("jpg"); t.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAIQAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAQAAAAEAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAKW1kYXQSAAoIGAAGiAhoNCAyExlHh4Yhh5555oAAAJBAyRxhQr4="; });
  const warmKey = key => { if (warmed.has(key)) return Promise.resolve(); warmed.add(key); return fmt.then(f => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.decoding = "async"; i.src = `assets/img/${key}.${f}`; })); };

  function prioritize(root) { if (root) $$("img[loading='lazy']", root).forEach(fetchNow); }
  function warmKeys(keys) { keys.forEach(warmKey); }
  window.PPPhotos = { prioritize, warmKeys };

  // anything that is already loaded when the listener never saw it (cache, back/forward) still gets shown
  const sweep = () => $$(".ph img").forEach(i => { if (i.complete && i.naturalWidth) show(i); });
  addEventListener("load", () => { sweep(); setTimeout(sweep, 1500); });
  addEventListener("pageshow", sweep);

  function startAhead(hasPhotos) {
    const lazy = $$("img[loading='lazy']");
    const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { near.unobserve(e.target); fetchNow(e.target); } }), { rootMargin: "200% 0px" });
    lazy.forEach(i => near.observe(i));
    if (lean || !hasPhotos) return;
    lazy.forEach(i => jobs.push({ el: i, run: () => fetchNow(i) }));
    // photos with no element on the page yet (location galleries open in a panel, the lightbox) come after the rest
    const inDom = new Set(lazy.map(i => i.getAttribute("src")));   // the JPG fallback path names the slot
    Object.keys(PP.IMAGES).forEach(k => { if (!inDom.has(`assets/img/${k}.jpg`)) jobs.push({ el: null, later: 2, run: () => warmKey(k) }); });
    const idle = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 500 }) : f => setTimeout(f, 60);
    const go = () => {
      const mid = innerHeight / 2;
      const q = jobs.map(j => {
        let d = (j.later || 0) * innerHeight * 3;
        if (j.el) { const r = j.el.getBoundingClientRect(); d += Math.abs(r.top + r.height / 2 - mid) + (r.left > innerWidth ? (r.left - innerWidth) * .5 : r.right < 0 ? -r.right * .5 : 0); }
        return { run: j.run, d };
      }).sort((a, b) => a.d - b.d);
      const next = () => { const j = q.shift(); if (j) j.run().then(next, next); };
      for (let k = 0; k < 3; k++) next();                                // the network sets the pace after this
    };
    document.readyState === "complete" ? idle(go) : addEventListener("load", () => idle(go), { once: true });
  }

  // the hero photo goes first; everything else waits for it (or for 2.6 s, so a slow network never holds the rest back)
  const hero = document.querySelector(".hero .ph img");
  const heroDone = hero ? Promise.race([settle(hero), new Promise(r => setTimeout(r, 2600))]) : Promise.resolve();
  heroDone.then(() => startAhead(!document.querySelector('.hero [data-img="hero-table"] .ph.is-empty')));
})();
