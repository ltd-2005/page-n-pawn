# Site sounds

Source: the "daybook-sounds" pack Đạt supplied (rendered from the Daybook app's own Web Audio synth, so it is the owner's own material). The pack ships no licence file. The "in-use" set was converted to mono 64 kbps MP3 with a short fade out, 29 KB in total. Played by `js/sound.js` at a master gain of 1.48 (the sources are quiet, peaking between -10 and -29 dBFS) behind a -3 dB limiter with a tiny random pitch change.

Sound is on by default after the first click, tap or key press, and off by default for visitors who prefer reduced motion. The speaker button in the header toggles it and remembers the choice in localStorage (`pp-sound`). Nothing plays on scroll, and hover sounds are skipped for touch.

| File | Plays when |
| --- | --- |
| click_down, click_up | pressing and releasing a button |
| hover_hover | mouse over a button, day tab, tale card, photo tile or nav link |
| tab_select | day tabs, shelf filters, quiz answers, location picker |
| sheet_open, sheet_close | Tales and other panels, and the photo lightbox |
| over_enter | jumping to a section from the nav |
| pickup_pickup | flipping a staff or memory card, opening a shelf story |
| drop_drop | rolling the dice |
| success_done | toasts (booking sent, calendar saved, memory pinned) |
| switch_on, switch_off | the sound toggle |
| tick_check, tick_uncheck | checkboxes and radios |

Unused from the pack: the whole `all-options` folder (alternative Cream and Dome variants), `type_key` and `type_space` (typing sounds would be noisy in forms).
