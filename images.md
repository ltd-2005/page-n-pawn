# Image manifest

46 image slots. Every image on the page is a placeholder until a real file is added.

**To add a photo:** save it as a JPG with the exact filename below and put it in `assets/img/`. The page picks it up automatically; nothing else needs to change. Until a file exists, the slot shows a hatched card with its number, filename and description.

- Sizes are the recommended export size. Larger is fine; keep the same aspect ratio, because images are cropped to fill the slot (object-fit: cover).
- Aim for under 300 KB per image (JPG quality 75–80). Gallery and memory photos are lazy-loaded.
- Photo direction from the brief: warm window light, slightly raised shadows, hands over boards, faces turned away or softly blurred.
- To change a description, filename or size, edit `PP.IMAGES` in `js/data.js` and run `node scripts/site.mjs manifest`.

| # | Filename | Size (px) | Ratio | Where it appears | What goes there |
|---|---|---|---|---|---|
| 01 | `assets/img/hero-table.jpg` | 2400 × 1600 | 3:2 | Hero · the open table. Once the photo is in, the drawn board and grain hide (the score sheet and meeple drift in the page margins instead); the clickable book (left), cup (top right) and dice (bottom right) stay on top, so leave those areas fairly clear | Top-down view of a cafe table mid-game: board, two coffees, dice and a stack of paperbacks |
| 02 | `assets/img/story-began.jpg` | 1080 × 1620 | 2:3 | Story rings · ring thumbnail and full-screen story background | Old wooden table propped up on a paperback, with a battered Carcassonne box beside it |
| 03 | `assets/img/story-longest.jpg` | 1080 × 1620 | 2:3 | Story rings · ring thumbnail and full-screen story background | A table covered in a late-game sprawl, four empty mugs, window dark outside |
| 04 | `assets/img/story-regulars.jpg` | 1080 × 1620 | 2:3 | Story rings · ring thumbnail and full-screen story background | A regular's hands holding a mug with their name written on masking tape |
| 05 | `assets/img/story-shelf.jpg` | 1080 × 1620 | 2:3 | Story rings · ring thumbnail and full-screen story background | Behind the counter: game boxes stacked floor to ceiling, a ladder leaning on them |
| 06 | `assets/img/story-meeple.jpg` | 1080 × 1620 | 2:3 | Story rings · ring thumbnail and full-screen story background | A single wooden meeple on a plate next to half a croissant |
| 07 | `assets/img/story-children.jpg` | 1080 × 1620 | 2:3 | Story rings · ring thumbnail and full-screen story background | Small hands placing tiles on a low table, crayons scattered |
| 08 | `assets/img/story-staffpicks.jpg` | 1080 × 1620 | 2:3 | Story rings · ring thumbnail and full-screen story background | A staff member's handwritten pick card tucked into a book |
| 09 | `assets/img/story-thisweek.jpg` | 1080 × 1620 | 2:3 | Story rings · ring thumbnail and full-screen story background | Chalkboard by the door with this week's events written out |
| 10 | `assets/img/greenpoint-lid.jpg` | 1200 × 900 | 4:3 | Location box lid (Three tables section) | Greenpoint storefront: tall print-shop windows, painted sign, bikes outside |
| 11 | `assets/img/greenpoint-1.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | The long communal table in Greenpoint under hanging lamps |
| 12 | `assets/img/greenpoint-2.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | Old letterpress drawers on the wall now holding game pieces |
| 13 | `assets/img/greenpoint-3.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | Two people playing a strategy game by the tall window |
| 14 | `assets/img/astoria-lid.jpg` | 1200 × 900 | 4:3 | Location box lid (Three tables section) | Astoria corner storefront with green awning and window seats |
| 15 | `assets/img/astoria-1.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | The back garden with string lights and picnic tables |
| 16 | `assets/img/astoria-2.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | Family-game shelf with a child reaching for a box |
| 17 | `assets/img/astoria-3.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | Saturday tournament: several tables, a score board on an easel |
| 18 | `assets/img/motthaven-lid.jpg` | 1200 × 900 | 4:3 | Location box lid (Three tables section) | Mott Haven brick warehouse entrance with a warm lit doorway |
| 19 | `assets/img/motthaven-1.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | Low-lit booths along an exposed brick wall |
| 20 | `assets/img/motthaven-2.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | The comics and graphic novel wall, face-out covers |
| 21 | `assets/img/motthaven-3.jpg` | 1600 × 1067 | 3:2 | Location panel gallery (opens when a box lid is lifted) | D&D night: dice tower, character sheets and a dungeon master screen |
| 22 | `assets/img/longtable-print-1.jpg` | 900 × 900 | 1:1 | A day at the long table · photo print lying on the table | Print lying on the long table: early afternoon, someone reading by the window |
| 23 | `assets/img/longtable-print-2.jpg` | 900 × 900 | 1:1 | A day at the long table · photo print lying on the table | Print lying on the long table: early evening, a group laughing over cards |
| 24 | `assets/img/longtable-print-3.jpg` | 900 × 900 | 1:1 | A day at the long table · photo print lying on the table | Print lying on the long table: closing time, chairs up, one lamp still on |
| 25 | `assets/img/setup-1.jpg` | 1200 × 900 | 4:3 | How a table works · numbered step | Host greeting a couple at the door and pointing to a free table |
| 26 | `assets/img/setup-2.jpg` | 1200 × 900 | 4:3 | How a table works · numbered step | A game librarian pulling a box down from the wall |
| 27 | `assets/img/setup-3.jpg` | 1200 × 900 | 4:3 | How a table works · numbered step | Coffee and a slice of cake being set down beside a game in progress |
| 28 | `assets/img/setup-4.jpg` | 1200 × 900 | 4:3 | How a table works · numbered step | A box being packed up carefully, pieces bagged, lid going back on |
| 29 | `assets/img/menu-drinks.jpg` | 1200 × 1200 | 1:1 | Menu score sheet header photo | Flat white and a cardamom latte on a wooden table, top-down |
| 30 | `assets/img/menu-bakes.jpg` | 1200 × 1200 | 1:1 | Menu score sheet header photo | Pastry board: morning buns, a slab of olive oil cake, cookies |
| 31 | `assets/img/menu-plates.jpg` | 1200 × 1200 | 1:1 | Menu score sheet header photo | Grilled cheese and tomato soup next to a hand of cards |
| 32 | `assets/img/staff-ines.jpg` | 900 × 1125 | 4:5 | People behind the counter · portrait card | Portrait of Ines, co-founder, at the Greenpoint counter |
| 33 | `assets/img/staff-teddy.jpg` | 900 × 1125 | 4:5 | People behind the counter · portrait card | Portrait of Teddy, co-founder, with a toolbox and a game box |
| 34 | `assets/img/staff-rosa.jpg` | 900 × 1125 | 4:5 | People behind the counter · portrait card | Portrait of Rosa, Mott Haven manager, behind a DM screen |
| 35 | `assets/img/staff-yiannis.jpg` | 900 × 1125 | 4:5 | People behind the counter · portrait card | Portrait of Yiannis, Astoria manager, in the garden |
| 36 | `assets/img/staff-priya.jpg` | 900 × 1125 | 4:5 | People behind the counter · portrait card | Portrait of Priya, head barista, pouring latte art |
| 37 | `assets/img/staff-marcus.jpg` | 900 × 1125 | 4:5 | People behind the counter · portrait card | Portrait of Marcus, game librarian, counting pieces at a workbench |
| 38 | `assets/img/memory-1.jpg` | 800 × 800 | 1:1 | Memory wall · polaroid (also shown large when opened) | Polaroid: a couple on their first date over a Catan board |
| 39 | `assets/img/memory-2.jpg` | 800 × 800 | 1:1 | Memory wall · polaroid (also shown large when opened) | Polaroid: a birthday table with a cake shaped like a d20 |
| 40 | `assets/img/memory-3.jpg` | 800 × 800 | 1:1 | Memory wall · polaroid (also shown large when opened) | Polaroid: grandmother and grandson playing Kingdomino in the garden |
| 41 | `assets/img/memory-4.jpg` | 800 × 800 | 1:1 | Memory wall · polaroid (also shown large when opened) | Polaroid: a D&D party in costume on Halloween |
| 42 | `assets/img/memory-5.jpg` | 800 × 800 | 1:1 | Memory wall · polaroid (also shown large when opened) | Polaroid: someone asleep on a beanbag under an open book |
| 43 | `assets/img/memory-6.jpg` | 800 × 800 | 1:1 | Memory wall · polaroid (also shown large when opened) | Polaroid: tournament winners holding a cardboard trophy |
| 44 | `assets/img/private-1.jpg` | 1600 × 1067 | 3:2 | Birthdays & private tables · photo print | A private party at the long table, balloons tied to chair backs |
| 45 | `assets/img/private-2.jpg` | 1600 × 1067 | 3:2 | Birthdays & private tables · photo print | An office team mid-game of Codenames, one person mid-shout |
| 46 | `assets/img/footer-skyline.jpg` | 2400 × 800 | 3:1 | Footer · wide dusk photo above the contact details | Dusk over the East River: rooftops of Brooklyn, Queens and the Bronx with warm lit cafe windows glowing in the foreground |
