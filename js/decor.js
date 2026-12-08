/* Drifting game-piece decorations in the page margins.
   The hand-drawn objects (meeple, dice, pawn, cup, book, bookmark, score tag, card) live here once real photos fill the image slots.
   Purely decorative: aria-hidden, no pointer events, static under prefers-reduced-motion, paused while off screen. */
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
      `<span class="dc dc-${side} dc-${anim}" style="--top:${top}%;--s:${size}px;--c:${COLORS[col]};--r:${rot}deg;--d:${delay}s">${KINDS[k]}</span>`).join("");
    sec.classList.add("has-decor");
    sec.prepend(layer);
  });

  // Only animate what is near the viewport.
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("on", e.isIntersecting)), { rootMargin: "120px" });
    document.querySelectorAll(".decor").forEach(d => io.observe(d));
  } else document.querySelectorAll(".decor").forEach(d => d.classList.add("on"));
})();
