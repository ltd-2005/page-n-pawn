# Image manifest

51 image slots. Every image on the page is a placeholder until a real file is added.

**To add a photo:** put the original in a folder under the exact filename below and run `python3 scripts/make-photos.py <folder>`. It writes the sized JPG and the AVIF the page loads first into `assets/img/`; nothing else needs to change. Until a file exists, the slot shows a hatched card with its number, filename and description.

- Sizes are the recommended export size. Larger is fine; keep the same aspect ratio, because images are cropped to fill the slot (object-fit: cover).
- Aim for under 300 KB per image (JPG quality 75–80). Gallery and memory photos are lazy-loaded.
- The "Look around" photo wall and the lightbox reuse these same files (nothing extra to add). A photo you drop in shows up there and in its own section.
- Photo direction from the brief: warm window light, slightly raised shadows, hands over boards. No faces anywhere: no portraits, no blurring. People appear only as hands, or far away or facing away (at most 1 to 2 per photo, in a handful of slots), plus one team photo with everyone facing away.
- To change a description, filename or size, edit `PP.IMAGES` in `js/data.js` and run `node scripts/site.mjs manifest`.

| # | Filename | Size (px) | Ratio | Where it appears | What goes there |
|---|---|---|---|---|---|
| 01 | `assets/img/hero-table.jpg` | 2400 × 1600 | 3:2 | Hero · small tilted photo floating at the edge of the card fan, drifting gently (hero-table is the largest, upper left; hero-float-4 is spare). Keep the subject in the middle, edges get trimmed by rounded corners | Top-down view of a cafe table mid-game, board, two coffees, dice and a stack of paperbacks (floats at the lower left of the hero, tilted) |
| 02 | `assets/img/story-began.jpg` | 1080 × 1620 | 2:3 | Tales from the tables · card photo and story panel photo | Old wooden table propped up on a paperback, with a battered Carcassonne box beside it |
| 03 | `assets/img/story-longest.jpg` | 1080 × 1620 | 2:3 | Tales from the tables · card photo and story panel photo | A table covered in a late-game sprawl, four empty mugs, window dark outside |
| 04 | `assets/img/story-regulars.jpg` | 1080 × 1620 | 2:3 | Tales from the tables · card photo and story panel photo | Weathered hands around a mug with a name written on masking tape, a paperback beside it |
| 05 | `assets/img/story-shelf.jpg` | 1080 × 1620 | 2:3 | Tales from the tables · card photo and story panel photo | Behind the counter, game boxes stacked floor to ceiling, a ladder leaning on them, one hand reaching up for a box |
| 06 | `assets/img/story-meeple.jpg` | 1080 × 1620 | 2:3 | Tales from the tables · card photo and story panel photo | A single wooden meeple on a plate next to half a croissant |
| 07 | `assets/img/story-children.jpg` | 1080 × 1620 | 2:3 | Tales from the tables · card photo and story panel photo | Small hands placing tiles on a low table, crayons scattered |
| 08 | `assets/img/story-staffpicks.jpg` | 1080 × 1620 | 2:3 | Tales from the tables · card photo and story panel photo | A staff member's handwritten pick card tucked into a book |
| 09 | `assets/img/story-thisweek.jpg` | 1080 × 1620 | 2:3 | Tales from the tables · card photo and story panel photo | Chalkboard by the door with this week's events written out |
| 10 | `assets/img/greenpoint-lid.jpg` | 1200 × 900 | 4:3 | Location box lid (Three tables section) | Greenpoint storefront, tall print-shop windows, painted sign, bikes outside |
| 11 | `assets/img/greenpoint-1.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | The long communal table in Greenpoint under hanging lamps, one reader far down the table seen from behind |
| 12 | `assets/img/greenpoint-2.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | Old letterpress drawers on the wall now holding game pieces |
| 13 | `assets/img/greenpoint-3.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | Two small figures seen from behind, playing a strategy game at a table by the tall window |
| 14 | `assets/img/astoria-lid.jpg` | 1200 × 900 | 4:3 | Location box lid (Three tables section) | Astoria corner storefront with green awning and empty window seats |
| 15 | `assets/img/astoria-1.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | The back garden with string lights and picnic tables, a family game left mid-play |
| 16 | `assets/img/astoria-2.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | Family-game shelf with a child's hand reaching up for a box |
| 17 | `assets/img/astoria-3.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | Saturday tournament, tables laid out with chips and cards, a bracket on an easel, a cardboard trophy |
| 18 | `assets/img/motthaven-lid.jpg` | 1200 × 900 | 4:3 | Location box lid (Three tables section) | Mott Haven brick warehouse entrance with a warm lit doorway |
| 19 | `assets/img/motthaven-1.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | Low-lit booths along an exposed brick wall, one reader in the far booth seen from behind |
| 20 | `assets/img/motthaven-2.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | The comics and graphic novel wall, face-out covers, an armchair and floor lamp in front |
| 21 | `assets/img/motthaven-3.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | D&D night, dice tower, character sheets and a dungeon master screen |
| 22 | `assets/img/longtable-print-1.jpg` | 900 × 900 | 1:1 | A day at the long table · photo print lying on the table | Print lying on the long table, early afternoon, a reader far down the table by the window, seen from behind |
| 23 | `assets/img/longtable-print-2.jpg` | 900 × 900 | 1:1 | A day at the long table · photo print lying on the table | Print lying on the long table, early evening, hands over a spread of word cards, drinks beside them |
| 24 | `assets/img/longtable-print-3.jpg` | 900 × 900 | 1:1 | A day at the long table · photo print lying on the table | Print lying on the long table, closing time, chairs up, one lamp still on |
| 25 | `assets/img/setup-1.jpg` | 1200 × 900 | 4:3 | How a table works · numbered step | A free table by the window with a small reserved card, coats on hooks by the door |
| 26 | `assets/img/setup-2.jpg` | 1200 × 900 | 4:3 | How a table works · numbered step | A game box being lifted down from the wall and passed from one hand to another |
| 27 | `assets/img/setup-3.jpg` | 1200 × 900 | 4:3 | How a table works · numbered step | Coffee and a slice of cake being set down beside a game in progress |
| 28 | `assets/img/setup-4.jpg` | 1200 × 900 | 4:3 | How a table works · numbered step | A box being packed up carefully, pieces bagged, lid going back on |
| 29 | `assets/img/menu-drinks.jpg` | 1200 × 1200 | 1:1 | Menu score sheet header photo | Flat white and a cardamom latte on a wooden table, top-down |
| 30 | `assets/img/menu-bakes.jpg` | 1200 × 1200 | 1:1 | Menu score sheet header photo | Pastry board, morning buns, a slab of olive oil cake, cookies |
| 31 | `assets/img/menu-plates.jpg` | 1200 × 1200 | 1:1 | Menu score sheet header photo | Grilled cheese and tomato soup next to a hand of cards |
| 32 | `assets/img/staff-ines.jpg` | 900 × 1125 | 4:5 | People behind the counter · card showing that person's workspace, no people in frame | Ines's corner of the Greenpoint counter, a stack of books, reading glasses, a mug and a bookmarked paperback |
| 33 | `assets/img/staff-teddy.jpg` | 900 × 1125 | 4:5 | People behind the counter · card showing that person's workspace, no people in frame | Teddy's workbench, a battered toolbox, chair parts, wood glue and a game box |
| 34 | `assets/img/staff-rosa.jpg` | 900 × 1125 | 4:5 | People behind the counter · card showing that person's workspace, no people in frame | Rosa's game-master screen, a handful of dice, a campaign notebook and a mug at the Mott Haven booth |
| 35 | `assets/img/staff-yiannis.jpg` | 900 × 1125 | 4:5 | People behind the counter · card showing that person's workspace, no people in frame | Yiannis's stopwatch and whistle on a lanyard, resting on a picnic table in the Astoria garden |
| 36 | `assets/img/staff-priya.jpg` | 900 × 1125 | 4:5 | People behind the counter · card showing that person's workspace, no people in frame | Priya's espresso station, a milk pitcher, a freshly poured latte with a rosetta and a stack of cups |
| 37 | `assets/img/staff-marcus.jpg` | 900 × 1125 | 4:5 | People behind the counter · card showing that person's workspace, no people in frame | Marcus's sorting tray of tiny wooden game pieces at a workbench, his glasses beside it |
| 38 | `assets/img/memory-1.jpg` | 800 × 800 | 1:1 | Memory wall · polaroid (also shown large when opened) | Polaroid, a first-date Catan board between two lattes, two hands reaching for the same piece |
| 39 | `assets/img/memory-2.jpg` | 800 × 800 | 1:1 | Memory wall · polaroid (also shown large when opened) | Polaroid, a birthday table with a cake shaped like a d20, party hats and character sheets |
| 40 | `assets/img/memory-3.jpg` | 800 × 800 | 1:1 | Memory wall · polaroid (also shown large when opened) | Polaroid, a small tile game mid-play on a garden picnic table, a cardigan on one chair and two lemonades |
| 41 | `assets/img/memory-4.jpg` | 800 × 800 | 1:1 | Memory wall · polaroid (also shown large when opened) | Polaroid, a Halloween D&D table with a wizard hat, cardboard armour and a ukulele left on the chairs |
| 42 | `assets/img/memory-5.jpg` | 800 × 800 | 1:1 | Memory wall · polaroid (also shown large when opened) | Polaroid, a dented corduroy beanbag with an open book face-down and a mug on the floor |
| 43 | `assets/img/memory-6.jpg` | 800 × 800 | 1:1 | Memory wall · polaroid (also shown large when opened) | Polaroid, a glittery cardboard trophy on a table among gem-shaped poker chips |
| 44 | `assets/img/private-1.jpg` | 1600 × 1067 | 3:2 | Birthdays & private tables · photo print | A private party table at the long table, balloons tied to chair backs, cake and mezze laid out |
| 45 | `assets/img/private-2.jpg` | 1600 × 1067 | 3:2 | Birthdays & private tables · photo print | A team-night table set up for Codenames, a grid of word cards, lanyards and bags on the chairs |
| 46 | `assets/img/footer-skyline.jpg` | 2400 × 800 | 3:1 | Footer · wide dusk photo above the contact details | Dusk over the East River, rooftops of Brooklyn, Queens and the Bronx with warm lit cafe windows glowing in the foreground |
| 47 | `assets/img/staff-team.jpg` | 1800 × 900 | 2:1 | People behind the counter · wide photo of the whole crew at work, above the cards (the one photo with several people, all facing away) | The Page & Pawn crew working together at the counter and the game wall, seen from behind |
| 48 | `assets/img/hero-float-1.jpg` | 1200 × 1500 | 4:5 | Hero · small tilted photo floating at the edge of the card fan, drifting gently (hero-table is the largest, upper left; hero-float-4 is spare). Keep the subject in the middle, edges get trimmed by rounded corners | Hero floating photo, portrait: a hand sliding a card across a wooden table, warm window light |
| 49 | `assets/img/hero-float-2.jpg` | 1500 × 1200 | 5:4 | Hero · small tilted photo floating at the edge of the card fan, drifting gently (hero-table is the largest, upper left; hero-float-4 is spare). Keep the subject in the middle, edges get trimmed by rounded corners | Hero floating photo, landscape: stacked game boxes on a shelf, a ladder leaning against them |
| 50 | `assets/img/hero-float-3.jpg` | 1200 × 1200 | 1:1 | Hero · small tilted photo floating at the edge of the card fan, drifting gently (hero-table is the largest, upper left; hero-float-4 is spare). Keep the subject in the middle, edges get trimmed by rounded corners | Hero floating photo, square: two mugs and a handful of dice on a table, top-down |
| 51 | `assets/img/hero-float-4.jpg` | 1200 × 1500 | 4:5 | Hero · small tilted photo floating at the edge of the card fan, drifting gently (hero-table is the largest, upper left; hero-float-4 is spare). Keep the subject in the middle, edges get trimmed by rounded corners | Hero floating photo, portrait: a stack of paperbacks with a bookmark and a wooden meeple on top |

## Hero card fan (not photo slots)

The hero is a fan of nine game-box cards (`js/fan.js`, cards listed in `PP.CARDS` in `js/data.js`). Drag, swipe, arrow keys or the two buttons turn it; the card in front sets the big name behind the fan and its colour. The five floating photos above (hero-table and hero-float-1 to 4) sit at its edges.

**The 3D card.** The first card is Ticket to Ride: `assets/models/hero-box.glb` (optimised to about 1.5 MB, meshopt-compressed, 1024 px textures) drawn live by `js/hero3d.js` while that card is in front. Until the model has loaded (and always for reduced motion, Save-Data, 2G or no WebGL) the card shows `assets/img/hero-cutout.webp` (1200 × 900, transparent): a still render of the same model. To change the model or the still, see `scripts/hero3d/README.md`.

**Card art.** Each other card has an art window. Until you add a file it shows a floating-object PNG on a tinted panel. Save a square photo as `assets/img/card/<slug>.jpg` (900 × 900, JPG quality 78–82, under about 200 KB) and the page fills the art window with it; no script needed. The title, players, time and age on the card come from `PP.GAMES`. Prompts C01 to C09 in [image-prompts.md](image-prompts.md). To add a card, add a line to `PP.CARDS`.

| # | Filename | Size (px) | Card | Placeholder until the file exists |
|---|---|---|---|---|
| C01 | `assets/img/card/ticket-to-ride.jpg` | 900 × 900 | Ticket to Ride (#C5532F) | the live 3D box (the photo is a spare, not shown while the 3D card exists) |
| C02 | `assets/img/card/catan.jpg` | 900 × 900 | Catan (#E4A92F) | `assets/img/obj/token-stack.png` |
| C03 | `assets/img/card/wingspan.jpg` | 900 × 900 | Wingspan (#7FA38C) | `assets/img/obj/book.png` |
| C04 | `assets/img/card/codenames.jpg` | 900 × 900 | Codenames (#2B1D16) | `assets/img/obj/cards.png` |
| C05 | `assets/img/card/azul.jpg` | 900 × 900 | Azul (#3B7BA8) | `assets/img/obj/die-d6.png` |
| C06 | `assets/img/card/pandemic.jpg` | 900 × 900 | Pandemic (#2F5D50) | `assets/img/obj/die-d20.png` |
| C07 | `assets/img/card/carcassonne.jpg` | 900 × 900 | Carcassonne (#3B5C8A) | `assets/img/obj/meeple-blue.png` |
| C08 | `assets/img/card/root.jpg` | 900 × 900 | Root (#B8391F) | `assets/img/obj/meeple-red.png` |
| C09 | `assets/img/card/dixit.jpg` | 900 × 900 | Dixit (#B97AA8) | `assets/img/obj/bookmark.png` |

## Floating objects (14 transparent PNG cutouts, not photo slots)

Single isolated objects that drift in the margins of the other sections (the decorations in `js/decor.js`; a few double as placeholder art on the hero cards). Save each as a **transparent PNG** in `assets/img/obj/` under the exact filename below (no script needed: drop the file in and it replaces the flat placeholder). Square canvas, the object centred with a little empty margin, clean alpha edge, no baked-in shadow (the page adds its own hard shadow), no text, no faces. Keep each under about 150 KB. They show between about 45 and 130 px wide on screen, so 800 × 800 is plenty. Prompts: object prompts O01 to O14 in [image-prompts.md](image-prompts.md).

| # | Group | Filename | Size (px) | Where it floats | What it is |
|---|---|---|---|---|---|
| O01 | Game pieces | `assets/img/obj/meeple-red.png` | 800 × 800 | Margins (Tales, Menu, Memories and others) | A single glossy tomato-red wooden meeple standing upright, three-quarter view from slightly above |
| O02 | Game pieces | `assets/img/obj/meeple-blue.png` | 800 × 800 | Margins (Stories, Memories and others) | A single denim-blue wooden meeple lying tilted on its back, as if just tipped over |
| O03 | Game pieces | `assets/img/obj/pawns.png` | 800 × 800 | Margins (Tables, Menu and others) | Two turned wooden game pawns side by side, one mustard yellow, one tomato red, the second slightly behind |
| O04 | Game pieces | `assets/img/obj/token-stack.png` | 800 × 800 | Margins (Stories, How it works, Memories) | A short stack of five wooden game tokens in mustard, pine and cream, with one token leaning against the stack |
| O05 | Dice, cards and the game box | `assets/img/obj/die-d6.png` | 800 × 800 | Margins (top of page, Tables, Quiz, Photos and others) | One ivory six-sided die with espresso pips, a corner towards the viewer, three faces visible |
| O06 | Dice, cards and the game box | `assets/img/obj/die-d20.png` | 800 × 800 | Margins (Photos, Quiz and others) | One twenty-sided die in translucent pine-green resin with mustard numerals, a triangular face towards the viewer |
| O07 | Dice, cards and the game box | `assets/img/obj/cards.png` | 800 × 800 | Margins (Shelf, Rules and others); also the placeholder art on the Codenames card in the hero fan | A small fan of three playing cards with cream backs and a simple tomato-red pattern, no faces or letters |
| O08 | Dice, cards and the game box | `assets/img/obj/game-box.png` | 800 × 800 | Margin of the Locations section | A closed tabletop game box seen at a three-quarter angle, matte denim-blue lid with a plain cream label panel, no text |
| O09 | Dice, cards and the game box | `assets/img/obj/hourglass.png` | 800 × 800 | Margin of the This week section | A small wooden sand timer with brass-coloured end caps and tomato-red sand, upright, three-quarter view |
| O10 | Books and reading | `assets/img/obj/book.png` | 800 × 800 | Margins (Shelf, Rules) | A single closed pine-green clothbound hardback at an angle, mustard ribbon bookmark hanging from the bottom |
| O11 | Books and reading | `assets/img/obj/book-stack.png` | 800 × 800 | Margins (People, Private tables) | A stack of three worn paperbacks and hardbacks in tomato, denim and cream, spines facing the viewer, slightly offset |
| O12 | Books and reading | `assets/img/obj/bookmark.png` | 800 × 800 | Margins (top of page, People, Photos) | A tomato-red leather bookmark with a notched tail, tilted, a short tassel at the top |
| O13 | Cafe | `assets/img/obj/teacup.png` | 800 × 800 | Margin of the Menu section | A cream porcelain teacup on its saucer with a small teaspoon, seen from a raised side angle, light steam |
| O14 | Cafe | `assets/img/obj/mug.png` | 800 × 800 | Margin of the Menu section | A chunky mustard-glazed ceramic coffee mug with a loop handle, seen from the side and a little above |
