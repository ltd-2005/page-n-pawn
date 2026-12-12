/* Page & Pawn · font combo switcher (DEMO, remove before launch).
   Open the site with ?fonts to show the panel (it stays on for this browser); ?fonts=off hides it and goes back to the default pair.
   Picking a combo swaps --f-display / --f-body, loads only that combo's Google Fonts, and remembers the pick in localStorage.
   To remove: delete this file, css/fontswitch.css and their two tags in index.html. */
(function () {
  var COMBOS = [
    { n: "Fraunces + Figtree (current)", d: '"Fraunces", "Recoleta", Georgia, serif', b: '"Figtree", "DM Sans", system-ui, sans-serif', q: null },
    { n: "Young Serif + Inter", d: '"Young Serif", Georgia, serif', b: '"Inter", system-ui, sans-serif', q: "family=Young+Serif&family=Inter:wght@400;500;600;700" },
    { n: "Bricolage Grotesque + DM Sans", d: '"Bricolage Grotesque", system-ui, sans-serif', b: '"DM Sans", system-ui, sans-serif', q: "family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=DM+Sans:opsz,wght@9..40,400..700" },
    { n: "Gloock + Manrope", d: '"Gloock", Georgia, serif', b: '"Manrope", system-ui, sans-serif', q: "family=Gloock&family=Manrope:wght@400..700" },
    { n: "DM Serif Display + Work Sans", d: '"DM Serif Display", Georgia, serif', b: '"Work Sans", system-ui, sans-serif', q: "family=DM+Serif+Display&family=Work+Sans:wght@400..700" },
    { n: "Playfair Display + Nunito", d: '"Playfair Display", Georgia, serif', b: '"Nunito", system-ui, sans-serif', q: "family=Playfair+Display:wght@400..900&family=Nunito:wght@400..700" },
    { n: "Rubik + Source Serif 4", d: '"Rubik", system-ui, sans-serif', b: '"Source Serif 4", Georgia, serif', q: "family=Rubik:wght@300..900&family=Source+Serif+4:opsz,wght@8..60,400..700" },
    { n: "Bagel Fat One + Figtree", d: '"Bagel Fat One", system-ui, sans-serif', b: '"Figtree", "DM Sans", system-ui, sans-serif', q: "family=Bagel+Fat+One&family=Figtree:wght@400..700" }
  ];
  var KEY = "pp-fonts", ON = "pp-fonts-demo";
  var ls = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }, del: function (k) { try { localStorage.removeItem(k); } catch (e) {} } };

  var q = /[?&]fonts(=([^&]*))?/.exec(location.search);
  if (q && q[2] === "off") { ls.del(ON); ls.del(KEY); return; }
  if (q) ls.set(ON, "1");
  if (!ls.get(ON)) return;

  var style = document.createElement("style");
  style.id = "pp-fonts-style";
  document.head.appendChild(style);
  var loaded = {}, cur = 0, token = 0;

  function load(i, done) {
    var c = COMBOS[i];
    if (!c.q || loaded[i]) return done();
    var l = document.createElement("link");
    l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?" + c.q + "&display=swap";
    var fin = function () { loaded[i] = 1; done(); }, t = setTimeout(fin, 3000);
    l.onload = function () { clearTimeout(t); var fam = c.d.split(",")[0].replace(/"/g, ""); (document.fonts && document.fonts.load ? document.fonts.load("600 1em " + c.d.split(",")[0]).then(fin, fin) : fin()); };
    l.onerror = function () { clearTimeout(t); fin(); };
    document.head.appendChild(l);
  }

  function apply(i) {
    var c = COMBOS[i];
    /* font-synthesis none: the single-weight display faces (Young Serif, Gloock, DM Serif Display, Bagel Fat One) must not get a smeared fake bold. */
    style.textContent = i === 0 ? "" : ":root{--f-display:" + c.d + ";--f-body:" + c.b + "}html,body{font-synthesis:none}";
    document.documentElement.setAttribute("data-fonts", String(i));
    var fire = function () { window.dispatchEvent(new Event("resize")); };
    (document.fonts && document.fonts.ready ? document.fonts.ready.then(fire) : fire());
  }

  function pick(i, save) {
    cur = i; var my = ++token;
    if (save !== false) ls.set(KEY, String(i));
    if (ui) mark(i, true);
    load(i, function () { if (my !== token) return; apply(i); if (ui) mark(i, false); });
  }

  var ui, list, status;
  function mark(i, busy) {
    var bs = list.children;
    for (var k = 0; k < bs.length; k++) { bs[k].setAttribute("aria-checked", k === i ? "true" : "false"); }
    status.textContent = busy ? "Loading…" : "";
  }

  function build() {
    ui = document.createElement("div");
    ui.className = "fsw"; ui.setAttribute("data-scroll-contain", "");
    ui.innerHTML = '<button type="button" class="fsw-tab" aria-expanded="false">Aa <span class="fsw-cur"></span></button>' +
      '<div class="fsw-panel" hidden><p class="fsw-h">Font combo <span class="fsw-status" aria-live="polite"></span></p><div class="fsw-list" role="radiogroup" aria-label="Font combo"></div>' +
      '<p class="fsw-foot"><a href="?fonts=off">Hide switcher</a></p></div>';
    list = ui.querySelector(".fsw-list"); status = ui.querySelector(".fsw-status");
    COMBOS.forEach(function (c, i) {
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
      b.innerHTML = '<b>' + i + '</b><span>' + c.n + '</span>';
      b.addEventListener("click", function () { pick(i); label(); });
      list.appendChild(b);
    });
    var tab = ui.querySelector(".fsw-tab"), panel = ui.querySelector(".fsw-panel");
    tab.addEventListener("click", function () { var o = panel.hidden; panel.hidden = !o; tab.setAttribute("aria-expanded", String(o)); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) { panel.hidden = true; tab.setAttribute("aria-expanded", "false"); }
    });
    document.body.appendChild(ui);
    label(); mark(cur, false);
  }
  function label() { if (ui) ui.querySelector(".fsw-cur").textContent = cur; }

  var saved = parseInt(ls.get(KEY), 10);
  if (saved > 0 && saved < COMBOS.length) { cur = saved; pick(saved, false); }
  var qi = /[?&]combo=(\d+)/.exec(location.search);
  if (qi && +qi[1] < COMBOS.length) pick(+qi[1]);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
