/* Page & Pawn: all site content lives here so it can be edited without touching layout code.
   Image slots are defined once in IMAGES; images.md is the human-readable manifest of the same list. */

window.PP = {};

/* ---------- Image slots (51) ---------- */
PP.IMAGES = {
  "hero-table":        { n: 1,  w: 2400, h: 1600, alt: "Top-down view of a cafe table mid-game, board, two coffees, dice and a stack of paperbacks (floats at the lower left of the hero, tilted)" },
  "hero-float-1":      { n: 48, w: 1200, h: 1500, alt: "Hero floating photo, portrait: a hand sliding a card across a wooden table, warm window light" },
  "hero-float-2":      { n: 49, w: 1500, h: 1200, alt: "Hero floating photo, landscape: stacked game boxes on a shelf, a ladder leaning against them" },
  "hero-float-3":      { n: 50, w: 1200, h: 1200, alt: "Hero floating photo, square: two mugs and a handful of dice on a table, top-down" },
  "hero-float-4":      { n: 51, w: 1200, h: 1500, alt: "Hero floating photo, portrait: a stack of paperbacks with a bookmark and a wooden meeple on top" },

  "story-began":       { n: 2,  w: 1080, h: 1620, alt: "Old wooden table propped up on a paperback, with a battered Carcassonne box beside it" },
  "story-longest":     { n: 3,  w: 1080, h: 1620, alt: "A table covered in a late-game sprawl, four empty mugs, window dark outside" },
  "story-regulars":    { n: 4,  w: 1080, h: 1620, alt: "Weathered hands around a mug with a name written on masking tape, a paperback beside it" },
  "story-shelf":       { n: 5,  w: 1080, h: 1620, alt: "Behind the counter, game boxes stacked floor to ceiling, a ladder leaning on them, one hand reaching up for a box" },
  "story-meeple":      { n: 6,  w: 1080, h: 1620, alt: "A single wooden meeple on a plate next to half a croissant" },
  "story-children":    { n: 7,  w: 1080, h: 1620, alt: "Small hands placing tiles on a low table, crayons scattered" },
  "story-staffpicks":  { n: 8,  w: 1080, h: 1620, alt: "A staff member's handwritten pick card tucked into a book" },
  "story-thisweek":    { n: 9,  w: 1080, h: 1620, alt: "Chalkboard by the door with this week's events written out" },

  "greenpoint-lid":    { n: 10, w: 1200, h: 900,  alt: "Greenpoint storefront, tall print-shop windows, painted sign, bikes outside" },
  "greenpoint-1":      { n: 11, w: 1600, h: 1067, alt: "The long communal table in Greenpoint under hanging lamps, one reader far down the table seen from behind" },
  "greenpoint-2":      { n: 12, w: 1600, h: 1067, alt: "Old letterpress drawers on the wall now holding game pieces" },
  "greenpoint-3":      { n: 13, w: 1600, h: 1067, alt: "Two small figures seen from behind, playing a strategy game at a table by the tall window" },
  "astoria-lid":       { n: 14, w: 1200, h: 900,  alt: "Astoria corner storefront with green awning and empty window seats" },
  "astoria-1":         { n: 15, w: 1600, h: 1067, alt: "The back garden with string lights and picnic tables, a family game left mid-play" },
  "astoria-2":         { n: 16, w: 1600, h: 1067, alt: "Family-game shelf with a child's hand reaching up for a box" },
  "astoria-3":         { n: 17, w: 1600, h: 1067, alt: "Saturday tournament, tables laid out with chips and cards, a bracket on an easel, a cardboard trophy" },
  "motthaven-lid":     { n: 18, w: 1200, h: 900,  alt: "Mott Haven brick warehouse entrance with a warm lit doorway" },
  "motthaven-1":       { n: 19, w: 1600, h: 1067, alt: "Low-lit booths along an exposed brick wall, one reader in the far booth seen from behind" },
  "motthaven-2":       { n: 20, w: 1600, h: 1067, alt: "The comics and graphic novel wall, face-out covers, an armchair and floor lamp in front" },
  "motthaven-3":       { n: 21, w: 1600, h: 1067, alt: "D&D night, dice tower, character sheets and a dungeon master screen" },

  "longtable-print-1": { n: 22, w: 900,  h: 900,  alt: "Print lying on the long table, early afternoon, a reader far down the table by the window, seen from behind" },
  "longtable-print-2": { n: 23, w: 900,  h: 900,  alt: "Print lying on the long table, early evening, hands over a spread of word cards, drinks beside them" },
  "longtable-print-3": { n: 24, w: 900,  h: 900,  alt: "Print lying on the long table, closing time, chairs up, one lamp still on" },

  "setup-1":           { n: 25, w: 1200, h: 900,  alt: "A free table by the window with a small reserved card, coats on hooks by the door" },
  "setup-2":           { n: 26, w: 1200, h: 900,  alt: "A game box being lifted down from the wall and passed from one hand to another" },
  "setup-3":           { n: 27, w: 1200, h: 900,  alt: "Coffee and a slice of cake being set down beside a game in progress" },
  "setup-4":           { n: 28, w: 1200, h: 900,  alt: "A box being packed up carefully, pieces bagged, lid going back on" },

  "menu-drinks":       { n: 29, w: 1200, h: 1200, alt: "Flat white and a cardamom latte on a wooden table, top-down" },
  "menu-bakes":        { n: 30, w: 1200, h: 1200, alt: "Pastry board, morning buns, a slab of olive oil cake, cookies" },
  "menu-plates":       { n: 31, w: 1200, h: 1200, alt: "Grilled cheese and tomato soup next to a hand of cards" },

  "staff-ines":        { n: 32, w: 900,  h: 1125, alt: "Ines's corner of the Greenpoint counter, a stack of books, reading glasses, a mug and a bookmarked paperback" },
  "staff-teddy":       { n: 33, w: 900,  h: 1125, alt: "Teddy's workbench, a battered toolbox, chair parts, wood glue and a game box" },
  "staff-rosa":        { n: 34, w: 900,  h: 1125, alt: "Rosa's game-master screen, a handful of dice, a campaign notebook and a mug at the Mott Haven booth" },
  "staff-yiannis":     { n: 35, w: 900,  h: 1125, alt: "Yiannis's stopwatch and whistle on a lanyard, resting on a picnic table in the Astoria garden" },
  "staff-priya":       { n: 36, w: 900,  h: 1125, alt: "Priya's espresso station, a milk pitcher, a freshly poured latte with a rosetta and a stack of cups" },
  "staff-marcus":      { n: 37, w: 900,  h: 1125, alt: "Marcus's sorting tray of tiny wooden game pieces at a workbench, his glasses beside it" },
  "staff-team":        { n: 47, w: 1800, h: 900,  alt: "The Page & Pawn crew working together at the counter and the game wall, seen from behind" },

  "memory-1":          { n: 38, w: 800,  h: 800,  alt: "Polaroid, a first-date Catan board between two lattes, two hands reaching for the same piece" },
  "memory-2":          { n: 39, w: 800,  h: 800,  alt: "Polaroid, a birthday table with a cake shaped like a d20, party hats and character sheets" },
  "memory-3":          { n: 40, w: 800,  h: 800,  alt: "Polaroid, a small tile game mid-play on a garden picnic table, a cardigan on one chair and two lemonades" },
  "memory-4":          { n: 41, w: 800,  h: 800,  alt: "Polaroid, a Halloween D&D table with a wizard hat, cardboard armour and a ukulele left on the chairs" },
  "memory-5":          { n: 42, w: 800,  h: 800,  alt: "Polaroid, a dented corduroy beanbag with an open book face-down and a mug on the floor" },
  "memory-6":          { n: 43, w: 800,  h: 800,  alt: "Polaroid, a glittery cardboard trophy on a table among gem-shaped poker chips" },

  "private-1":         { n: 44, w: 1600, h: 1067, alt: "A private party table at the long table, balloons tied to chair backs, cake and mezze laid out" },
  "private-2":         { n: 45, w: 1600, h: 1067, alt: "A team-night table set up for Codenames, a grid of word cards, lanyards and bags on the chairs" },

  "footer-skyline":    { n: 46, w: 2400, h: 800,  alt: "Dusk over the East River, rooftops of Brooklyn, Queens and the Bronx with warm lit cafe windows glowing in the foreground" }
};

/* ---------- Locations ---------- */
PP.LOCATIONS = [
  {
    id: "greenpoint", name: "Greenpoint", borough: "Brooklyn", accent: "denim",
    lidLine: "The old print shop", peek: "Open until midnight on Fridays.",
    since: "Since 2017",
    desc: "Our first room, in what was Franklin Press for forty-one years. The ink is gone but the windows stayed, eleven feet tall, facing west, so the light at four o'clock does most of our decorating. There is one long communal table down the middle, eighteen seats, and an unwritten rule that you say hello to whoever sits down next to you.",
    suits: "Strategy players, people who read the last page first, laptop workers before 5 pm.",
    address: "118 Franklin Street, Brooklyn, NY 11222",
    hours: [["Mon to Thu", "8 am to 11 pm"], ["Fri", "8 am to midnight"], ["Sat", "9 am to midnight"], ["Sun", "9 am to 10 pm"]],
    subway: [["G", "Greenpoint Av, 6 min walk"], ["G", "Nassau Av, 9 min walk"]],
    access: "Step-free entrance on Franklin St. Accessible restroom at the back. Large-print rule cards for 40 games.",
    dog: "Dogs welcome, water bowl by the door.", stroller: "Stroller parking under the stairs.",
    phone: "(718) 555-0142",
    houseGames: ["Root", "Terraforming Mars", "Wingspan", "Jaipur", "The Crew"],
    shelf: ["Piranesi", "Tomorrow, and Tomorrow, and Tomorrow", "Just Kids", "The Remains of the Day", "Homo Ludens"],
    map: { streets: ["Franklin St", "Greenpoint Ave", "Kent St", "Manhattan Ave"], stops: [["Greenpoint Av", 70, 30]], pin: [38, 55] },
    gallery: ["greenpoint-1", "greenpoint-2", "greenpoint-3"]
  },
  {
    id: "astoria", name: "Astoria", borough: "Queens", accent: "pine",
    lidLine: "The corner with the garden", peek: "Garden opens April to October.",
    since: "Since 2019",
    desc: "A corner space on 30th Avenue with a green awning, eight window seats and a back garden that we spent a whole summer digging out. It is the loudest of the three on purpose. Saturdays are tournament days, and the family shelf is the biggest we have, sorted by age rather than alphabet.",
    suits: "Families with kids 7 and up, groups of six or more, anyone who likes a scoreboard.",
    address: "34-02 30th Avenue, Astoria, NY 11103",
    hours: [["Mon", "Closed"], ["Tue to Thu", "9 am to 10 pm"], ["Fri", "9 am to 11 pm"], ["Sat to Sun", "9 am to 11 pm"]],
    subway: [["N", "30 Av, 4 min walk"], ["W", "30 Av, 4 min walk"]],
    access: "Step-free entrance and garden. Accessible restroom. Booster seats and a quiet corner for kids who need a break.",
    dog: "Dogs welcome in the garden only.", stroller: "Strollers fine everywhere, there is room.",
    phone: "(718) 555-0187",
    houseGames: ["Ticket to Ride", "Kingdomino", "Dixit", "Sushi Go Party!", "Codenames"],
    shelf: ["Pachinko", "Kitchen", "The Little Prince", "Watership Down", "Braiding Sweetgrass"],
    map: { streets: ["30th Ave", "34th St", "31st St", "Newtown Ave"], stops: [["30 Av", 22, 30]], pin: [60, 52] },
    gallery: ["astoria-1", "astoria-2", "astoria-3"]
  },
  {
    id: "motthaven", name: "Mott Haven", borough: "The Bronx", accent: "mustard",
    lidLine: "The warehouse with the booths", peek: "D&D night every Wednesday at 7.",
    since: "Since 2022",
    desc: "A converted brick warehouse two blocks from the water. We kept it low and warm, with six deep booths, lamps at elbow height, and a wall of comics and graphic novels that our regulars keep adding to. Wednesday nights belong to Dungeons & Dragons, and if you have never played, Rosa will roll you a character in ten minutes.",
    suits: "Late nights, long campaigns, comics readers, first-time role players.",
    address: "141 Bruckner Boulevard, Bronx, NY 10454",
    hours: [["Mon", "Closed"], ["Tue to Thu", "11 am to 11 pm"], ["Fri to Sat", "11 am to 1 am"], ["Sun", "11 am to 9 pm"]],
    subway: [["6", "3 Av to 138 St, 7 min walk"], ["6", "Cypress Av, 11 min walk"]],
    access: "Ramp at the side door on Alexander Ave. Accessible restroom. Two booths have removable benches for wheelchairs.",
    dog: "Dogs welcome, ask for a treat.", stroller: "Strollers fine before 6 pm.",
    phone: "(718) 555-0163",
    houseGames: ["Pandemic", "Love Letter", "Hanabi", "Splendor", "Azul"],
    shelf: ["Persepolis", "Saga, Vol. 1", "Nimona", "Ms. Marvel, No Normal", "The Brief Wondrous Life of Oscar Wao"],
    map: { streets: ["Bruckner Blvd", "Alexander Ave", "E 135th St", "Lincoln Ave"], stops: [["3 Av to 138 St", 75, 22]], pin: [35, 60] },
    gallery: ["motthaven-1", "motthaven-2", "motthaven-3"]
  }
];

/* ---------- Stories ---------- */
PP.STORIES = [
  { id: "began", teaser: "A broken table leg, a borrowed game and a lot of pierogi.", label: "How it began", img: "story-began", slides: [
    { t: "It started with a broken table leg and a borrowed copy of Carcassonne.", s: "Ines and Teddy, flatmates, 2015. The table was propped up on a library book. Nobody returned either." },
    { t: "Then came the Sunday nights.", s: "Six friends became fourteen. The flat was not built for fourteen. The downstairs neighbour, Mrs. Kowalczyk, started bringing pierogi instead of complaints." },
    { t: "Franklin Press closed in 2016.", s: "We signed the lease on a Tuesday and spent the next eight months sanding. Mrs. Kowalczyk still has her own mug behind the counter." }
  ]},
  { id: "longest", teaser: "Eleven hours, four friends and one very patient barista.", label: "Longest game", img: "story-longest", slides: [
    { t: "Eleven hours, four friends, and one very patient barista.", s: "Twilight Imperium, Greenpoint, February 2019. They arrived at noon. Priya made them dinner at seven." },
    { t: "Nobody won.", s: "At 11 pm they agreed it was a draw and booked the table for the rematch. The rematch is still pending." }
  ]},
  { id: "regulars", teaser: "The window seat, the night nurses and a nine year old champion.", label: "Regulars", img: "story-regulars", slides: [
    { t: "Walt has had the window seat every Tuesday since 2018.", s: "Black coffee, a Patrick O'Brian novel, and one game of Patchwork against whoever looks lonely." },
    { t: "The Thursday Crew.", s: "Five nurses from Lincoln Hospital, straight off the night shift. They play The Crew. They have never once discussed the name." },
    { t: "Esme, aged nine.", s: "Undefeated at Kingdomino in Astoria for three years running. She accepts challengers on Saturdays, between 10 and 12." }
  ]},
  { id: "shelf", teaser: "Every book here was finished by whoever recommends it.", label: "Behind the shelf", img: "story-shelf", slides: [
    { t: "Every book here was recommended by someone who actually finished it.", s: "That is the only rule for the shelves. No bestseller tables. No books bought by the metre." },
    { t: "612 games, counted twice a month.", s: "Marcus checks every box. Missing pieces get replaced from a drawer of eight thousand spares, sorted by colour, in old letterpress trays." },
    { t: "Roll the die for a shelf secret.", dice: true, s: "" }
  ]},
  { id: "meeple", teaser: "We found it in a croissant. We are not saying whose.", label: "The lost meeple", img: "story-meeple", slides: [
    { t: "We found it in a croissant.", s: "We are not saying whose." },
    { t: "A blue farmer, missing from Carcassonne copy #4 for six weeks.", s: "Our pastry comes from a bakery two doors down. They swear it was not them. The investigation is closed but not solved." },
  ]},
  { id: "children", teaser: "Saturday mornings in Astoria belong to the under twelves.", label: "Children's table", img: "story-children", slides: [
    { t: "Saturday mornings in Astoria are for the under-twelves.", s: "Story hour at 10, then games. Parents are encouraged to drink their coffee while it is hot, which is the actual point." },
    { t: "Our youngest champion is six.", s: "Tobias beat his father at Ticket to Ride by building a route to Miami that nobody saw coming, including Tobias." },
    { t: "Kids eat free on Sundays before noon.", s: "One kid per paying adult. Pancakes, or the grilled cheese cut into triangles. Squares by request." }
  ]},
  { id: "staffpicks", teaser: "Three people, three favourites, one non-negotiable latte.", label: "Staff picks", img: "story-staffpicks", slides: [
    { t: "Priya picks Jaipur, and a cardamom latte.", s: "Two players, thirty minutes, and you will want to play it again immediately. The latte is non-negotiable." },
    { t: "Rosa picks Saga, Volume One.", s: "Read it in one booth sitting. Then come back on Wednesday and roll a character." },
    { t: "Marcus picks The Crew.", s: "A card game where nobody can talk about their cards. It is the most honest game we own." }
  ]},
  { id: "thisweek", teaser: "Reading club, D&D and a cardboard trophy.", label: "This week", img: "story-thisweek", slides: [
    { t: "Monday is silent reading club in Greenpoint.", s: "Bring a book or borrow one. Phones in the basket. Talking resumes at 8.30 sharp." },
    { t: "Wednesday is D&D night in Mott Haven.", s: "Three tables, one for complete beginners. Dice provided. Snacks encouraged." },
    { t: "Saturday is the Astoria Open.", s: "Monthly Splendor tournament. Twenty-four seats. The prize is a cardboard trophy and lifelong bragging rights." }
  ]}
];

PP.SHELF_SECRETS = [
  "The ladder behind the Greenpoint counter came from the print shop. It has its own name. The name is Gerald.",
  "There are three copies of Catan in Astoria because two of them are always missing a robber.",
  "The comics wall in Mott Haven started with 40 books. Regulars have donated 1,100 more.",
  "Every game box has a hand-written card inside with the number of pieces. Marcus counts them on Mondays.",
  "Our most borrowed book is The Little Prince. Our least returned is also The Little Prince.",
  "We have one copy of Monopoly. It is kept on the top shelf. Nobody has asked for it since 2020."
];

/* ---------- Shelf: games & books ---------- */
PP.GAMES = [
  { title: "Catan", tags: ["Strategy", "Family"], players: "3 to 4", time: "60 to 120 min", age: "10+", color: "#C5532F", h: 86, desc: "Trade, build and argue about sheep. The game that has ended more friendships here than any other, and started a few marriages.", where: ["greenpoint", "astoria", "motthaven"] },
  { title: "Carcassonne", tags: ["Family", "For two"], players: "2 to 5", time: "35 min", age: "7+", color: "#3B5C8A", h: 80, desc: "Lay tiles, build a medieval countryside, place your little wooden people. Copy #4 is missing a blue farmer. You know why.", where: ["greenpoint", "astoria", "motthaven"] },
  { title: "Wingspan", tags: ["Strategy"], players: "1 to 5", time: "40 to 70 min", age: "10+", color: "#7FA38C", h: 92, desc: "Attract birds to your wildlife preserves. Calm, beautiful, and secretly very competitive.", where: ["greenpoint", "astoria"] },
  { title: "Codenames", tags: ["Quick games", "Family"], players: "2 to 8", time: "15 min", age: "10+", color: "#2B1D16", h: 70, desc: "Two teams, one-word clues, and the moment someone says \"octopus\" and everyone looks at them.", where: ["greenpoint", "astoria", "motthaven"] },
  { title: "Azul", tags: ["Quick games", "For two", "Family"], players: "2 to 4", time: "30 to 45 min", age: "8+", color: "#3B7BA8", h: 76, desc: "Draft coloured tiles to decorate a palace wall. Pretty enough that people photograph it before they play.", where: ["motthaven", "astoria"] },
  { title: "Pandemic", tags: ["Cooperative", "Strategy"], players: "2 to 4", time: "45 min", age: "8+", color: "#2F5D50", h: 84, desc: "Work together to stop four diseases. You will lose the first time. That is the game working as intended.", where: ["motthaven", "greenpoint"] },
  { title: "Patchwork", tags: ["For two", "Quick games"], players: "2", time: "15 to 30 min", age: "8+", color: "#E4A92F", h: 64, desc: "A quilting game for two. Walt's choice every Tuesday. Ask him for a game, he is usually happy to.", where: ["greenpoint", "astoria", "motthaven"] },
  { title: "Jaipur", tags: ["For two", "Quick games"], players: "2", time: "30 min", age: "12+", color: "#A2352B", h: 60, desc: "Trade spices, leather and camels as rival merchants. Priya's pick, best with a cardamom latte.", where: ["greenpoint"] },
  { title: "Dixit", tags: ["Family", "Quick games"], players: "3 to 8", time: "30 min", age: "8+", color: "#B97AA8", h: 78, desc: "Dreamlike cards and vague clues. Rewards people who think sideways and children who think in straight lines.", where: ["astoria"] },
  { title: "The Crew", tags: ["Cooperative", "Quick games"], players: "2 to 5", time: "20 min", age: "10+", color: "#24314F", h: 58, desc: "A co-op trick-taking game with fifty missions. The Thursday Crew are on mission 41.", where: ["greenpoint", "motthaven"] },
  { title: "Hanabi", tags: ["Cooperative", "Quick games"], players: "2 to 5", time: "25 min", age: "8+", color: "#D6452F", h: 54, desc: "Hold your cards backwards and build a fireworks show with only your friends' hints. Beautifully stressful.", where: ["motthaven"] },
  { title: "Root", tags: ["Strategy"], players: "2 to 4", time: "60 to 90 min", age: "10+", color: "#C77A2B", h: 90, desc: "Woodland creatures at war, each playing by different rules. Ask a Greenpoint regular to teach you; it helps.", where: ["greenpoint"] },
  { title: "Kingdomino", tags: ["Family", "Quick games", "For two"], players: "2 to 4", time: "15 min", age: "8+", color: "#5E8B4A", h: 62, desc: "Build a little kingdom out of domino tiles. Esme, aged nine, is waiting for you on Saturdays.", where: ["astoria"] },
  { title: "Splendor", tags: ["Strategy", "For two"], players: "2 to 4", time: "30 min", age: "10+", color: "#5B4A7A", h: 68, desc: "Collect gems, buy mines, attract nobles. The poker chips alone are worth the visit. Monthly tournament in Astoria.", where: ["astoria", "motthaven"] }
];

/* ---------- Hero card fan carousel (js/fan.js) ----------
   Each card is a game box. Title, players, time and age come from PP.GAMES (Ticket to Ride is not on that list, so its facts are here).
   Art: drop a photo at assets/img/card/<slug>.jpg (square, 900 x 900) and it fills the card's art window in place of the placeholder (a floating-object PNG on a tinted panel).
   The first card is the 3D Ticket to Ride box (assets/models/hero-box.glb), drawn live while that card is in front. */
PP.CARDS = [
  { slug: "ticket-to-ride", title: "Ticket to Ride", color: "#C5532F", fallback: "game-box", players: "2 to 5", time: "30 to 60 min", age: "8+", where: ["astoria"], three: true },
  { slug: "catan",          title: "Catan",          color: "#E4A92F", fallback: "token-stack" },
  { slug: "wingspan",       title: "Wingspan",       color: "#7FA38C", fallback: "book" },
  { slug: "codenames",      title: "Codenames",      color: "#2B1D16", fallback: "cards" },
  { slug: "azul",           title: "Azul",           color: "#3B7BA8", fallback: "die-d6" },
  { slug: "pandemic",       title: "Pandemic",       color: "#2F5D50", fallback: "die-d20" },
  { slug: "carcassonne",    title: "Carcassonne",    color: "#3B5C8A", fallback: "meeple-blue" },
  { slug: "root",           title: "Root",           color: "#B8391F", fallback: "meeple-red" },
  { slug: "dixit",          title: "Dixit",          color: "#B97AA8", fallback: "bookmark" }
].map(c => { const g = PP.GAMES.find(x => x.title === c.title); return g ? { players: g.players, time: g.time, age: g.age, where: g.where, ...c } : c; });

PP.BOOKS = [
  { title: "Piranesi", author: "Susanna Clarke", tags: ["Fiction"], color: "#3B5C8A", h: 150, review: "A house of endless halls and tides. Short enough for one afternoon, strange enough for a week.", where: ["greenpoint"] },
  { title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin", tags: ["Fiction"], color: "#D6452F", h: 176, review: "Two friends making games for thirty years. Required reading for anyone who has rage-quit a board game.", where: ["greenpoint", "astoria"] },
  { title: "The Remains of the Day", author: "Kazuo Ishiguro", tags: ["Fiction"], color: "#7A6A52", h: 160, review: "A butler drives to the coast and slowly realises what he has missed. Bring tissues and a second coffee.", where: ["greenpoint"] },
  { title: "Persepolis", author: "Marjane Satrapi", tags: ["Comics", "Non-fiction"], color: "#1E1A17", h: 168, review: "A childhood in Tehran told in black and white panels. Funny, furious, unforgettable.", where: ["motthaven"] },
  { title: "Saga, Vol. 1", author: "Brian K. Vaughan & Fiona Staples", tags: ["Comics", "Fiction"], color: "#B04A6A", h: 164, review: "Space opera about new parents on the run. Rosa's favourite, and she will ask what you thought.", where: ["motthaven"] },
  { title: "Nimona", author: "ND Stevenson", tags: ["Comics", "Fiction"], color: "#C5532F", h: 156, review: "A shapeshifter becomes a villain's sidekick. Starts as a joke, ends as something much bigger.", where: ["motthaven", "astoria"] },
  { title: "Braiding Sweetgrass", author: "Robin Wall Kimmerer", tags: ["Non-fiction"], color: "#5E8B4A", h: 172, review: "A botanist on plants, gifts and gratitude. Best read in the Astoria garden.", where: ["astoria"] },
  { title: "Just Kids", author: "Patti Smith", tags: ["Non-fiction"], color: "#D9CBB0", h: 158, review: "Patti Smith and Robert Mapplethorpe, young and broke in New York. Reads like a letter from an old friend.", where: ["greenpoint"] },
  { title: "Homo Ludens", author: "Johan Huizinga", tags: ["Non-fiction"], color: "#8A6D3B", h: 148, review: "A 1938 study of play as the root of culture. Dense, but you can say you've read it at the next game night.", where: ["greenpoint"] },
  { title: "Pachinko", author: "Min Jin Lee", tags: ["Fiction"], color: "#2F5D50", h: 182, review: "Four generations of a Korean family in Japan. Plan for several visits. We will hold your bookmark.", where: ["astoria"] },
  { title: "Kitchen", author: "Banana Yoshimoto", tags: ["Fiction"], color: "#E4A92F", h: 132, review: "Grief, kitchens and late-night noodles. Fits in a coat pocket and stays with you much longer.", where: ["astoria"] },
  { title: "The Little Prince", author: "Antoine de Saint-Exupéry", tags: ["Fiction"], color: "#7FA9C9", h: 138, review: "Our most borrowed book, in four languages. Our least returned, too.", where: ["astoria", "greenpoint", "motthaven"] },
  { title: "The Brief Wondrous Life of Oscar Wao", author: "Junot Díaz", tags: ["Fiction"], color: "#A2352B", h: 166, review: "A nerd from New Jersey, a family curse and many footnotes. The D&D table approves.", where: ["motthaven"] },
  { title: "Ms. Marvel, No Normal", author: "G. Willow Wilson & Adrian Alphona", tags: ["Comics"], color: "#3B5C8A", h: 152, review: "A teenager from Jersey City becomes a superhero and still has to be home for dinner.", where: ["motthaven"] }
];

/* ---------- Long Table (diorama) ---------- */
PP.LONGTABLE = [
  { time: "2.10 pm", title: "The quiet hour", note: "Laptops out, books open. Someone has fallen asleep on Piranesi. We let them." },
  { time: "4.30 pm", title: "Golden hour", note: "The west windows do their thing. Walt starts his second game of Patchwork." },
  { time: "6.45 pm", title: "First rounds", note: "Groups arrive, tables merge. Codenames gets loud. Someone shouts \"octopus\"." },
  { time: "9.20 pm", title: "Late game", note: "Score sheets fill up. Pencils get sharpened. Nobody is sure who is winning." },
  { time: "11.55 pm", title: "Last round?", note: "Chairs go up one by one. The last lamp stays on until the last box is packed." }
];

/* ---------- How a table works (rulebook) ---------- */
PP.SETUP = [
  { n: 1, title: "Pick a table", text: "Walk in or book ahead. Tables are yours for as long as you like. Truly. We have never asked anyone to leave, except at closing, and even then politely.", img: "setup-1" },
  { n: 2, title: "Borrow a game (or a book)", text: "Library pass is $8 a person, all day. Tell a game librarian what you like and how long you have. They will find the right box in under a minute.", img: "setup-2" },
  { n: 3, title: "Order at the counter", text: "Coffee, bakes, plates and a short list of beer and wine. We bring it over. We are very careful near the cards.", img: "setup-3" },
  { n: 4, title: "Pack it back up", text: "Bag the pieces, close the lid, leave it on the table. Missing a piece? Tell us. Nobody gets in trouble, we just want it back in the box.", img: "setup-4" }
];

/* ---------- Menu ---------- */
PP.MENU = [
  { cat: "Coffee & tea", img: "menu-drinks", items: [
    ["Flat white", "4.75"], ["Cardamom latte", "5.50"], ["Cortado", "4.25"], ["Drip, bottomless", "3.50"],
    ["Hot chocolate, proper", "4.75"], ["Pot of loose-leaf tea", "4.50"]
  ]},
  { cat: "Bakes", img: "menu-bakes", items: [
    ["Morning bun", "4.25"], ["Olive oil cake", "5.00"], ["Brown butter cookie", "3.25"], ["Rugelach, three", "4.50"],
    ["Scone with jam", "4.00"], ["Croissant (meeple-free)", "3.75"]
  ]},
  { cat: "Plates & pours", img: "menu-plates", items: [
    ["Grilled cheese & tomato soup", "13"], ["Mezze board for the table", "22"], ["Pierogi, Mrs. K's recipe", "12"], ["Big salad, small dressing", "12"],
    ["Draft beer, rotating", "8"], ["Glass of wine", "11"]
  ]}
];

/* ---------- Staff ---------- */
PP.STAFF = [
  { name: "Ines Okafor-Bell", role: "Co-founder", loc: "greenpoint", img: "staff-ines", fact: "Has read every book on the Greenpoint shelf. Claims this is a coincidence.", game: "Wingspan" },
  { name: "Teddy Marchetti", role: "Co-founder, table fixer", loc: "greenpoint", img: "staff-teddy", fact: "Built all eighteen chairs at the long table. Will tell you which one wobbles.", game: "Carcassonne" },
  { name: "Rosa Delgado", role: "Manager, Mott Haven", loc: "motthaven", img: "staff-rosa", fact: "Has run the same D&D campaign every Wednesday since opening night. 187 sessions.", game: "Dungeons & Dragons" },
  { name: "Yiannis Papadakis", role: "Manager, Astoria", loc: "astoria", img: "staff-yiannis", fact: "Runs the Astoria Open with a stopwatch and a whistle he has never used.", game: "Splendor" },
  { name: "Priya Raman", role: "Head barista", loc: "greenpoint", img: "staff-priya", fact: "Invented the cardamom latte by accident in 2018. Will not explain the accident.", game: "Jaipur" },
  { name: "Marcus Hale", role: "Game librarian", loc: "motthaven", img: "staff-marcus", fact: "Counts every piece in every box. Keeps 8,000 spares sorted by colour.", game: "The Crew" }
];

/* ---------- Memory wall ---------- */
PP.MEMORIES = [
  { type: "polaroid", loc: "greenpoint", img: "memory-1", front: "First date, March '21", back: "Our first date was a four-hour game of Catan. We are still not sure who won. From Dana & Wes" },
  { type: "note", loc: "astoria", text: "Esme beat me at Kingdomino. Again. I am 41 years old.", by: "Gus" },
  { type: "ticket", loc: "motthaven", text: "ADMIT ONE · D&D NIGHT · SESSION 100", by: "We survived the dragon. Barely." },
  { type: "polaroid", loc: "motthaven", img: "memory-2", front: "Lena turns 30", back: "Rosa baked a cake shaped like a d20. It rolled a 1 when we cut it. Best birthday. From Lena" },
  { type: "score", loc: "greenpoint", title: "Wingspan · Tue", rows: [["Walt", 94], ["Stranger", 91]], by: "He let me get close." },
  { type: "bookmark", loc: "greenpoint", text: "Finished Piranesi in one sitting at the window. Didn't notice it got dark.", by: "Aiko" },
  { type: "polaroid", loc: "astoria", img: "memory-3", front: "Yiayia vs. Nico", back: "My grandmother had never played a board game. She now owns four. From Nico" },
  { type: "napkin", loc: "astoria", text: "doodle of a meeple in a garden chair", by: "drawn by Pia, age 7" },
  { type: "polaroid", loc: "motthaven", img: "memory-4", front: "Halloween party", back: "We came in costume. The bard was the only one who could not sing. From The Wednesday Party" },
  { type: "note", loc: "motthaven", text: "Came in for coffee. Left with Saga vol. 1 to 3 and a character sheet.", by: "Jordan" },
  { type: "polaroid", loc: "greenpoint", img: "memory-5", front: "Sunday, 5 pm", back: "I just needed somewhere quiet that wasn't my apartment. Thank you for the beanbag. From R." },
  { type: "ticket", loc: "astoria", text: "THE ASTORIA OPEN · SPLENDOR · 2nd PLACE", by: "Next month, Yiannis." },
  { type: "polaroid", loc: "astoria", img: "memory-6", front: "Champions", back: "The cardboard trophy lives on our mantelpiece now. Our cat sleeps next to it. From Team Sapphire" },
  { type: "note", loc: "greenpoint", text: "Proposed over Patchwork. She said yes before I finished the quilt.", by: "Sam" }
];

/* ---------- Weekly events ---------- */
PP.WEEK = {
  Mon: [
    { id: "silent-reading", title: "Silent reading club", loc: "greenpoint", time: "7 to 8.30 pm", host: "Ines", price: "Free with any drink", desc: "Ninety minutes of reading together in silence. Phones go in a basket by the door. At 8.30 we talk about what we read, or not." }
  ],
  Tue: [
    { id: "beginner-catan", title: "Beginner Catan", loc: "astoria", time: "6.30 to 8.30 pm", host: "Yiannis", price: "$8 library pass", desc: "Never played? Played once and got shouted at? We teach in fifteen minutes and play a full game. Sheep provided." },
    { id: "two-player-tuesday", title: "Two-player Tuesday", loc: "greenpoint", time: "5 pm to close", host: "Walt (unofficially)", price: "$8 library pass", desc: "Tables for two, a curated shelf of two-player games and a sign-up sheet if you want to be matched with a stranger." }
  ],
  Wed: [
    { id: "dnd-night", title: "D&D night", loc: "motthaven", time: "7 to 11 pm", host: "Rosa", price: "$15, includes a drink", desc: "Three tables, one ongoing campaign, one one-shot, one for complete beginners. Dice, sheets and pencils provided." },
    { id: "trivia-gp", title: "Bookish trivia", loc: "greenpoint", time: "8 to 10 pm", host: "Priya", price: "Free", desc: "Six rounds on books, games and the occasional question about the cafe that only regulars will get." }
  ],
  Thu: [
    { id: "coop-night", title: "Co-op night", loc: "motthaven", time: "6 to 10 pm", host: "Marcus", price: "$8 library pass", desc: "Everyone on the same side for once. Pandemic, The Crew, Hanabi. Losing together is still losing, but it feels nicer." },
    { id: "trivia-ast", title: "Trivia night", loc: "astoria", time: "8 to 10 pm", host: "Yiannis", price: "Free", desc: "Teams of up to six. Winners get a free round of drinks and their name on the chalkboard for a week." }
  ],
  Fri: [
    { id: "late-tables", title: "Late tables", loc: "greenpoint", time: "9 pm to midnight", host: "Teddy", price: "$8 library pass", desc: "Big games for people with nowhere to be. Root, Terraforming Mars and anything that needs a whole evening." },
    { id: "comics-swap", title: "Comics swap", loc: "motthaven", time: "6 to 9 pm", host: "Rosa", price: "Free", desc: "Bring a comic you're done with, take one you're not. Anything left over goes on the wall." }
  ],
  Sat: [
    { id: "story-hour", title: "Children's story hour", loc: "astoria", time: "10 to 11 am", host: "Sun-hee", price: "Free", desc: "Picture books read aloud in the garden (or by the window in winter), then a family game. Ages 4 to 10." },
    { id: "astoria-open", title: "The Astoria Open", loc: "astoria", time: "2 to 6 pm", host: "Yiannis", price: "$12 entry", desc: "Monthly Splendor tournament, 24 seats. Swiss rounds, a final table and a cardboard trophy. Sign up early." },
    { id: "beginners-gp", title: "Learn a new game", loc: "greenpoint", time: "3 to 5 pm", host: "Marcus", price: "$8 library pass", desc: "A different heavier game every week, taught slowly with a full practice round. This week it is Wingspan." }
  ],
  Sun: [
    { id: "family-sunday", title: "Family Sunday", loc: "astoria", time: "9 am to noon", host: "Yiannis", price: "Kids eat free", desc: "Pancakes, games sorted by age, and staff on hand to teach. One kid eats free per paying adult." },
    { id: "slow-sunday", title: "Slow Sunday", loc: "motthaven", time: "11 am to 3 pm", host: "Marcus", price: "Free with any drink", desc: "Lights low, music lower. Comics, coffee and quiet two-player games." }
  ]
};

/* ---------- Floating objects (transparent PNG cutouts) ----------
   Not photo slots: each one is a single isolated object saved as a transparent PNG in assets/img/obj/<key>.png.
   js/floaters.js drifts them in the hero and (as the margin decorations of js/decor.js) in the other sections.
   Until the PNG exists the page draws a flat placeholder. Square canvases, object centred with a small margin. */
PP.OBJECTS = {
  "meeple-red":  { n: 1,  w: 800, h: 800, alt: "A single glossy tomato-red wooden meeple standing upright, three-quarter view from slightly above" },
  "meeple-blue": { n: 2,  w: 800, h: 800, alt: "A single denim-blue wooden meeple lying tilted on its back, as if just tipped over" },
  "pawns":       { n: 3,  w: 800, h: 800, alt: "Two turned wooden game pawns side by side, one mustard yellow, one tomato red, the second slightly behind" },
  "token-stack": { n: 4, w: 800, h: 800, alt: "A short stack of five wooden game tokens in mustard, pine and cream, with one token leaning against the stack" },
  "die-d6":      { n: 5,  w: 800, h: 800, alt: "One ivory six-sided die with espresso pips, a corner towards the viewer, three faces visible" },
  "die-d20":     { n: 6,  w: 800, h: 800, alt: "One twenty-sided die in translucent pine-green resin with mustard numerals, a triangular face towards the viewer" },
  "cards":       { n: 7,  w: 800, h: 800, alt: "A small fan of three playing cards with cream backs and a simple tomato-red pattern, no faces or letters" },
  "game-box":    { n: 8, w: 800, h: 800, alt: "A closed tabletop game box seen at a three-quarter angle, matte denim-blue lid with a plain cream label panel, no text" },
  "hourglass":   { n: 9, w: 800, h: 800, alt: "A small wooden sand timer with brass-coloured end caps and tomato-red sand, upright, three-quarter view" },
  "book":        { n: 10,  w: 800, h: 800, alt: "A single closed pine-green clothbound hardback at an angle, mustard ribbon bookmark hanging from the bottom" },
  "book-stack":  { n: 11,  w: 800, h: 800, alt: "A stack of three worn paperbacks and hardbacks in tomato, denim and cream, spines facing the viewer, slightly offset" },
  "bookmark":    { n: 12, w: 800, h: 800, alt: "A tomato-red leather bookmark with a notched tail, tilted, a short tassel at the top" },
  "teacup":      { n: 13,  w: 800, h: 800, alt: "A cream porcelain teacup on its saucer with a small teaspoon, seen from a raised side angle, light steam" },
  "mug":         { n: 14, w: 800, h: 800, alt: "A chunky mustard-glazed ceramic coffee mug with a loop handle, seen from the side and a little above" }
};

/* ---------- Quiz ---------- */
PP.QUIZ = [
  { q: "How many of you?", opts: [["Just me", "solo"], ["Two of us", "two"], ["A group", "group"], ["Kids are coming", "family"]] },
  { q: "What kind of evening?", opts: [["Quiet", "quiet"], ["A bit competitive", "comp"], ["Loud and silly", "loud"], ["Long and serious", "long"]] },
  { q: "And to read?", opts: [["A novel", "fiction"], ["Comics", "comics"], ["Something true", "nonfic"], ["No reading, just games", "none"]] }
];

/* ---------- House rules (FAQ) ---------- */
PP.RULES = [
  ["Do I need to book?", "Not usually. Weekday afternoons are walk-in. Friday and Saturday evenings fill up, so book if you are more than four people."],
  ["How does the library pass work?", "$8 per person for unlimited games, all day, at any of the three tables. Kids under 7 are free. Monday to Thursday before 5 pm, the pass is free with any order."],
  ["Can I bring my own game?", "Yes. No fee. If it's good, we may ask to borrow it."],
  ["Can I buy the books?", "Shelf books are for reading here. Each location has a small for-sale table with new copies at list price, and we will order anything for you."],
  ["Is there Wi-Fi?", "Yes, and outlets along the walls. Laptops are welcome until 5 pm, after which the tables belong to the games."],
  ["What if we break something?", "It happens. Tell us. We have spares for nearly everything and a drawer of 8,000 loose pieces."],
  ["Is it good for a first date?", "We are told it is very good for a first date. Pick a cooperative game if you are nervous."]
];

PP.LOC_BY_ID = Object.fromEntries(PP.LOCATIONS.map(l => [l.id, l]));
