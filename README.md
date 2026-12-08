# Page & Pawn

**Live site: https://ltd-2005.github.io/page-n-pawn/**

Single-page site for Page & Pawn, a board game and books cafe in Greenpoint (Brooklyn), Astoria (Queens) and Mott Haven (the Bronx). Plain HTML, CSS and JavaScript with no build step, so it can be served straight from GitHub Pages.

## Run it locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Where things live

| File | What it holds |
|---|---|
| `index.html` | Page skeleton: 13 sections plus the story viewer, panels and booking drawer |
| `css/styles.css` | Palette, type, textures and every component style |
| `js/data.js` | **All content**: locations, stories, games, books, menu, staff, memories, weekly events, quiz, house rules, image slots |
| `js/main.js` | Interactions: hero dice, story viewer, box-to-panel morph, long-table diorama, shelf, memory wall, week tabs, quiz, booking drawer, hash routing |
| `js/decor.js` + `css/decor.css` | The hand-drawn game pieces (meeple, dice, pawn, cup, book, card, tag) as slow-drifting decorations in the page margins. Aria-hidden, paused off screen, static with reduced motion, hidden on phones |
| `images.md` | Manifest of all 46 image slots (generated from `js/data.js`) |
| `image-prompts.md` | One self-contained AI image prompt per slot, with ratio, size, style and negative prompt |
| `assets/img/` | Drop real photos here, named as in `images.md` |

## Replacing placeholder images

Every image is a placeholder until a file with the matching name exists in `assets/img/`. See [images.md](images.md) for each slot's filename, size and what the photo should show, and [image-prompts.md](image-prompts.md) for a ready-to-paste AI image-generation prompt per slot. No code changes are needed.

## Sections

1. Hero: the open table (dice pick a location, book opens stories, cup jumps to the menu)
2. Tales from the tables (story rings and full-screen story viewer)
3. Three tables, three boroughs (game boxes that open into location panels)
4. A day at the long table (scroll-driven tabletop diorama, light warms from afternoon to night)
5. The shelf (filterable books and games, pull-out cards, Surprise me double bill)
6. How a table works (rulebook setup steps)
7. Menu (score-sheet cards)
8. The people behind the counter (flip cards)
9. The memory wall (cork board, filters, pin your own memory)
10. This week at the tables (chalkboard day tabs, event details, add to calendar)
11. Pick your night (three-question quiz)
12. Birthdays, teams and other excuses (private bookings)
13. House rules (FAQ)

Plus the footer and a booking drawer reachable from any "Save us a seat" button.

## Shareable links

Opened items update the URL hash, so they can be linked directly: `#table-astoria`, `#story-meeple`, `#game-catan`, `#book-piranesi`, `#memory-3`, `#event-dnd-night`, `#pin`.

## Checks

`node scripts/site.mjs check` runs in CI on every pull request: scripts must parse, image slots must stay between 40 and 50, `images.md` must match `js/data.js`, and the page must keep at least 10 sections. After editing image slots, run `node scripts/site.mjs manifest`.

## Notes

All business details (addresses, phone numbers, staff, events, memories) are invented. Phone numbers use the fictional 555 range. Forms (booking, newsletter, memory wall) work in the browser only and do not send anything yet.
