# Probability Through Puzzles

117 puzzles about chance, in plain English. Guess first, play it, test it, then see why.

**Play it:** https://mihirnani.github.io/probability-through-puzzles/

The finished site is in `docs`, at the top of this repository. This folder is what it's built from.

## Rebuild

1. Install Node.js, version 20 or later (nodejs.org).
2. In Terminal, go to this folder and run `node build.mjs`.
3. The new site appears in a `dist` folder here. Open `dist/index.html` to check it.
4. If you're happy, run `cp -R dist/. ../docs/`, then commit and push.

No internet connection is needed. Everything the build uses is in this folder.

## The terminal version

The `cli` folder, beside this one, plays the same puzzles in a terminal. It reads them from here, so there is nothing to build. Run `node cli` from the top folder.

## What to edit

| To change | Edit |
|---|---|
| The introduction and explainers | `content.mjs`, and longer passages in `plain2.mjs` |
| The short ideas at the top of each explainer | `ideas.mjs` |
| Puzzles | `game/p1.js` to `game/p9.js`, `p10.js`, `p11.js` and `p12.js` (the ones taken off are kept in `removed-puzzles.js`) |
| “Read more” links | `more.mjs` |
| Where each later puzzle sits in the list | `order.js` |
| The small print under some puzzles | `notes.mjs` |
| The thirty "Same idea, new disguise" questions | `again.js` |
| The step-by-step animations | `see.js` |
| Which ten puzzles make up the starting path | `TEN`, in `build.mjs` |
| The contact address for mistakes, and the web address | `CONTACT` and `SITE`, near the top of `build.mjs` |
| The About page | `build.mjs`, near the end |
| Day and night mode | `mode.js` |
| Interactive figures and the dots on the cover | `figs.js` |
| Colours, type and spacing | `styles/site.css` (whole site), `styles/mini.css` and `styles/game.css` (puzzle pages) |
| How a puzzle page works | `game/app.js` |

## Made by others

| What | Licence | Where |
|---|---|---|
| TeX Gyre Pagella, reading font | GUST Font License | `fonts/original` |
| Inter, label font | SIL Open Font License 1.1 | `fonts/original` |

`fonts/fonts.css` holds the fonts ready for the site. Run `fonts.py` only if you change a font (needs Python and `pip install fonttools`).

## Tests (optional)

`node tests/odds.cjs` plays every puzzle many times and compares the result with the exact answer.
The `.py` tests open the built site in a browser. They need Python, `pip install playwright pillow` and `playwright install chromium`.
