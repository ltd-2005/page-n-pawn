// Usage: node scripts/shift-check.cjs [baseUrl]   (serve the site first, e.g. python3 -m http.server 8123)
// Opens and closes every kind of panel and checks that nothing behind it moves, resizes or scrolls, on desktop and phone widths.
const { chromium } = require("playwright");
const base = process.argv[2] || "http://localhost:8123/";
const SIZES = [{ name: "desktop", width: 1440, height: 900 }, { name: "phone", width: 390, height: 844, isMobile: false }];

// Everything outside the pop-ups: rect of every visible element, rounded to 0.01px, plus page metrics.
const SNAP = () => {
  const skip = e => e.closest("#panelLayer, #drawerLayer, .lb, .grain, .splash, #cursor, .cursor");
  const out = {};
  document.querySelectorAll("body *").forEach((e, i) => {
    if (skip(e)) return;
    const cs = getComputedStyle(e); if (cs.display === "none") return;
    const r = e.getBoundingClientRect(); if (!r.width && !r.height) return;
    // elements that animate on their own (marquee, drifting decor, hero rotation) are skipped by their transform animation
    if (e.getAnimations && e.getAnimations().some(a => a.playState === "running")) return;
    if (cs.animationName !== "none" && cs.animationIterationCount === "infinite") return;
    out[i + ":" + e.tagName + "." + (e.className && e.className.baseVal === undefined ? e.className : "")] = [r.left, r.top, r.width, r.height].map(n => Math.round(n * 100) / 100);
  });
  const de = document.documentElement;
  out.__page = [de.clientWidth, de.scrollWidth, innerWidth, scrollY];
  out.__bar = [innerWidth - de.clientWidth];
  return out;
};

const ACTIONS = [
  ["story panel (tales card)", async p => { await p.click(".tale >> nth=0"); await p.waitForSelector("#panelLayer:not([hidden])"); }, "panel"],
  ["location panel (box lid)", async p => { await p.click(".box >> nth=0"); await p.waitForSelector("#panelLayer:not([hidden])"); }, "panel"],
  ["memory panel", async p => { await p.click("#cork .mem >> nth=0"); await p.waitForSelector("#panelLayer:not([hidden])"); }, "panel"],
  ["booking drawer", async p => { await p.click("[data-book] >> nth=0"); await p.waitForSelector("#drawerLayer:not([hidden])"); }, "drawer"],
  ["photo lightbox", async p => { await p.click(".pw-tile >> nth=0"); await p.waitForSelector(".lb:not([hidden])"); }, "lb"],
  ["dice (hero die)", async p => { await p.click("#die1", { force: true }); }, null],
  ["rulebook accordion", async p => { await p.click(".rule > button >> nth=0"); }, null],
  ["party accordion", async p => { await p.click(".xp-btn >> nth=0"); }, null],
  ["event accordion", async p => { await p.click(".event button >> nth=0"); }, null],
];
const CLOSE = async (p, kind) => {
  if (!kind) return;
  await p.keyboard.press("Escape");
  await p.waitForTimeout(700);
  if (kind === "panel" || kind === "drawer") { const sel = kind === "panel" ? "#panelLayer" : "#drawerLayer"; if (await p.$(sel + ":not([hidden])")) { await p.click(sel + " [data-close]").catch(() => {}); await p.waitForTimeout(500); } }
};
function diff(a, b) {
  const bad = [];
  for (const k of Object.keys(a)) { if (!(k in b)) continue; if (a[k].some((v, i) => Math.abs(v - b[k][i]) > 0.5)) bad.push(`${k} ${JSON.stringify(a[k])} -> ${JSON.stringify(b[k])}`); }
  return bad;
}
(async () => {
  const browser = await chromium.launch({ ignoreDefaultArgs: ["--hide-scrollbars"] }); let fails = 0;
  for (const size of SIZES) {
    const ctx = await browser.newContext({ viewport: { width: size.width, height: size.height }, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.addInitScript(() => sessionStorage.setItem("pp-splash", "1"));
    await page.goto(base); await page.waitForTimeout(1500);
    for (const [name, open, kind] of ACTIONS) {
      // put the trigger on screen the way a visitor would, then freeze that scroll position
      const trig = { "story": ".tale", "location": ".box", "memory": "#cork .mem", "booking": "[data-book]", "photo": ".pw-tile", "dice": "#die1", "rulebook": ".rule", "party": ".xp-btn", "event": ".event" }[name.split(" ")[0]];
      await page.evaluate(sel => { const e = document.querySelector(sel); e.scrollIntoView({ block: "center", behavior: "instant" }); }, trig);
      await page.waitForTimeout(900);
      await page.waitForTimeout(500);
      await page.mouse.move(2, 2); await page.waitForTimeout(500);
      const before = await page.evaluate(SNAP);
      try { await open(page); } catch (e) { console.log(`  ${size.name} · ${name}: could not open (${e.message.split("\n")[0]})`); fails++; continue; }
      await page.waitForTimeout(700);
      const during = await page.evaluate(SNAP);
      const barDuring = await page.evaluate(() => innerWidth - document.documentElement.clientWidth);
      await CLOSE(page, kind); await page.waitForTimeout(700);
      // accordions toggle: second click closes them
      if (!kind && !name.startsWith("dice")) { await open(page).catch(() => {}); await page.waitForTimeout(700); }
      await page.evaluate(() => document.activeElement?.blur()); await page.mouse.move(2, 2); await page.waitForTimeout(600);
      const after = await page.evaluate(SNAP);
      const d1 = diff(before, during), d2 = diff(before, after);
      const bar = before.__bar[0];
      const ok = !d1.length && !d2.length && barDuring === bar;
      // accordions/dice change layout only inside their own section; judge those by page width + scroll + bar (their own box may grow)
      const own = !kind;
      const hard = [...d1, ...d2].filter(l => !own || /^__/.test(l));
      const pass = own ? (!hard.length && barDuring === bar) : ok;
      console.log(`${pass ? "PASS" : "FAIL"}  ${size.name.padEnd(7)} ${name}  (bar ${bar}px → ${barDuring}px, ${d1.length} moved while open, ${d2.length} after close)`);
      if (!pass) { fails++; [...d1, ...d2].slice(0, 6).forEach(l => console.log("      " + l)); }
    }
    await ctx.close();
  }
  await browser.close(); process.exit(fails ? 1 : 0);
})();
