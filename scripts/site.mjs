// Usage: node scripts/site.mjs manifest   -> rewrites images.md from js/data.js
//        node scripts/site.mjs check      -> fails if JS doesn't parse, slot count is outside 40–50, or images.md is stale
import fs from "node:fs";
import vm from "node:vm";

const root = new URL("..", import.meta.url).pathname;
const read = f => fs.readFileSync(root + f, "utf8");
const ctx = { window: {} }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(read("js/data.js"), ctx);
const PP = ctx.PP;

const WHERE = [
  [/^hero/, "Hero · small tilted photo floating around the big cutout, drifting gently (hero-table is the largest, lower left). Keep the subject in the middle, edges get trimmed by rounded corners"],
  [/^story-/, "Tales from the tables · card photo and story panel photo"],
  [/-lid$/, "Location box lid (Three tables section)"],
  [/^(greenpoint|astoria|motthaven)-\d/, "Location panel gallery (opens when a box lid is lifted)"],
  [/^longtable/, "A day at the long table · photo print lying on the table"],
  [/^setup/, "How a table works · numbered step"],
  [/^menu/, "Menu score sheet header photo"],
  [/^staff-team/, "People behind the counter · wide photo of the whole crew at work, above the cards (the one photo with several people, all facing away)"],
  [/^staff/, "People behind the counter · card showing that person's workspace, no people in frame"],
  [/^memory/, "Memory wall · polaroid (also shown large when opened)"],
  [/^private/, "Birthdays & private tables · photo print"],
  [/^footer/, "Footer · wide dusk photo above the contact details"]
];
const OBJ_GROUP = {"meeple-red": "Game pieces", "meeple-blue": "Game pieces", "pawns": "Game pieces", "token-stack": "Game pieces", "die-d6": "Dice, cards and the game box", "die-d20": "Dice, cards and the game box", "cards": "Dice, cards and the game box", "game-box": "Dice, cards and the game box", "hourglass": "Dice, cards and the game box", "book": "Books and reading", "book-stack": "Books and reading", "bookmark": "Books and reading", "teacup": "Cafe", "mug": "Cafe"};
const OBJ_WHERE = {
  "meeple-red": "Margins (Tales, Menu, Memories and others)", "meeple-blue": "Hero, left of the headline",
  "die-d6": "Margins (top of page, Tables, Quiz, Photos and others)", "die-d20": "Hero, top right",
  "pawns": "Hero, right of the headline, and margins", "cards": "Hero, far left, and margins",
  "book": "Margins (Shelf, Rules)", "book-stack": "Hero, lower left",
  "teacup": "Margin of the Menu section", "mug": "Margin of the Menu section",
  "game-box": "Margin of the Locations section", "bookmark": "Margins (top of page, People, Photos)",
  "token-stack": "Margins (Stories, How it works, Memories)", "hourglass": "Margin of the This week section"
};
function manifest() {
  const rows = Object.entries(PP.IMAGES).sort((a, b) => a[1].n - b[1].n);
  const ratio = (w, h) => { for (const [a, b] of [[3, 2], [2, 3], [4, 3], [1, 1], [4, 5], [3, 1]]) if (Math.abs(w / h - a / b) < 0.01) return `${a}:${b}`; const g = (a, b) => b ? g(b, a % b) : a; const k = g(w, h); return `${w / k}:${h / k}`; };
  let out = `# Image manifest\n\n${rows.length} image slots. Every image on the page is a placeholder until a real file is added.\n\n`;
  out += `**To add a photo:** put the original in a folder under the exact filename below and run \`python3 scripts/make-photos.py <folder>\`. It writes the sized JPG and the AVIF the page loads first into \`assets/img/\`; nothing else needs to change. ` +
    `Until a file exists, the slot shows a hatched card with its number, filename and description.\n\n` +
    `- Sizes are the recommended export size. Larger is fine; keep the same aspect ratio, because images are cropped to fill the slot (object-fit: cover).\n` +
    `- Aim for under 300 KB per image (JPG quality 75–80). Gallery and memory photos are lazy-loaded.\n` +
    `- The "Look around" photo wall and the lightbox reuse these same files (nothing extra to add). A photo you drop in shows up there and in its own section.\n` +
    `- Photo direction from the brief: warm window light, slightly raised shadows, hands over boards. No faces anywhere: no portraits, no blurring. People appear only as hands, or far away or facing away (at most 1 to 2 per photo, in a handful of slots), plus one team photo with everyone facing away.\n` +
    `- To change a description, filename or size, edit \`PP.IMAGES\` in \`js/data.js\` and run \`node scripts/site.mjs manifest\`.\n\n`;
  out += `| # | Filename | Size (px) | Ratio | Where it appears | What goes there |\n|---|---|---|---|---|---|\n`;
  for (const [k, m] of rows) out += `| ${String(m.n).padStart(2, "0")} | \`assets/img/${k}.jpg\` | ${m.w} × ${m.h} | ${ratio(m.w, m.h)} | ${WHERE.find(([re]) => re.test(k))?.[1] || ""} | ${m.alt} |\n`;
  out += `\n## Hero 3D centrepiece (not a photo slot)\n\n` +
    `The big object in the middle of the hero is a 3D model: \`assets/models/hero-box.glb\` (the Ticket to Ride box, optimised to about 1.5 MB, meshopt-compressed, 1024 px textures). ` +
    `The big "Pull up" line sits behind it and the outlined "a chair" line in front of it. \`js/hero3d.js\` loads it after the page has loaded and swaps in the live canvas.\n\n` +
    `- Until the model has loaded (and for visitors with reduced motion, Save-Data or no WebGL) the page shows \`assets/img/hero-cutout.webp\` (1200 × 900, transparent): a still render of the same model in its resting pose.\n` +
    `- To use another model or another still, see \`scripts/hero3d/README.md\` (optimise the GLB, rebuild nothing, re-render the poster).\n`;
  const objs = Object.entries(PP.OBJECTS).sort((a, b) => a[1].n - b[1].n);
  out += `\n## Floating objects (${objs.length} transparent PNG cutouts, not photo slots)\n\n` +
    `Single isolated objects that float around the hero (five of them) and drift in the margins of the other sections (the decorations in \`js/decor.js\`). ` +
    `Save each as a **transparent PNG** in \`assets/img/obj/\` under the exact filename below (no script needed: drop the file in and it replaces the flat placeholder). ` +
    `Square canvas, the object centred with a little empty margin, clean alpha edge, no baked-in shadow (the page adds its own hard shadow), no text, no faces. Keep each under about 150 KB. ` +
    `They show between about 45 and 130 px wide on screen, so 800 × 800 is plenty. Prompts: object prompts O01 to O14 in [image-prompts.md](image-prompts.md).\n\n`;
  out += `| # | Group | Filename | Size (px) | Where it floats | What it is |\n|---|---|---|---|---|---|\n`;
  for (const [k, m] of objs) out += `| O${String(m.n).padStart(2, "0")} | ${OBJ_GROUP[k]} | \`assets/img/obj/${k}.png\` | ${m.w} × ${m.h} | ${OBJ_WHERE[k] || ""} | ${m.alt} |\n`;
  return out;
}

const cmd = process.argv[2];
if (cmd === "manifest") { fs.writeFileSync(root + "images.md", manifest()); console.log("images.md written"); }
else if (cmd === "check") {
  let bad = 0;
  for (const f of ["js/data.js", "js/frame.js", "js/main.js", "js/scroll.js", "js/decor.js", "js/floaters.js", "js/motion.js", "js/gallery.js", "js/photos.js", "js/sound.js", "js/hero3d.js"]) { try { new vm.Script(read(f)); } catch (e) { console.error(`✗ ${f}: ${e.message}`); bad++; } }
  const n = Object.keys(PP.IMAGES).length;
  const nums = Object.values(PP.IMAGES).map(m => m.n);
  if (n < 40 || n > 60) { console.error(`✗ ${n} image slots; must be 40–60`); bad++; }
  if (new Set(nums).size !== n) { console.error("✗ duplicate slot numbers"); bad++; }
  if (read("images.md") !== manifest()) { console.error("✗ images.md is out of date: run node scripts/site.mjs manifest"); bad++; }
  const html = read("index.html");
  for (const m of html.matchAll(/data-img="([^"]+)"/g)) if (!PP.IMAGES[m[1]]) { console.error(`✗ index.html uses unknown slot ${m[1]}`); bad++; }
  const sections = (html.match(/<section\b/g) || []).length;
  if (sections < 10) { console.error(`✗ only ${sections} sections`); bad++; }
  if (bad) process.exit(1);
  console.log(`✓ scripts parse · ${n} image slots · ${sections} sections · manifest up to date`);
} else { console.error("usage: node scripts/site.mjs manifest|check"); process.exit(2); }
