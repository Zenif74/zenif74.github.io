# Zenif74 games

The site at https://zenif74.github.io/. Plain HTML, CSS and JavaScript, with no framework and nothing loaded from other sites.

| File | What it does |
| --- | --- |
| `games.js` | The list of games and the site settings. The only file you edit for normal changes |
| `app.js` | Draws every page: home, play, category, search and "no page here" |
| `images/` | The games' icons. Drop in `slope.png` and Slope gets it |
| `classics/` | Six small games made for this site: Snake, 2048, Minesweeper, Brick Breaker, Four in a Row and Typing Race |
| `styles.css` | The design. Colors, type, spacing, corners and shadows are variables at the top |
| `index.html` | The homepage |
| `404.html` | Shown for any address without a page. It also draws game and category pages that were not written ahead |
| `share.jpg` | The picture shown when someone shares the homepage |
| `fonts/` | Anybody (headings) and Hanken Grotesk (text), both free under the SIL Open Font License |
| `tools/build-pages.mjs` | Run by GitHub on each deploy. Writes `/games/{slug}/`, `/category/{category}/`, `/search/` and `sitemap.xml` |
| `tools/check-site.mjs` | Run by GitHub on each deploy. Stops it when a link leads nowhere |
| `tools/preview.mjs` | Shows the site on your computer |

## Change the games

Everything is in `games.js`, and the comment at the top explains each field.

- **Make a listed game playable.** Replace `embedUrl: 'PLACEHOLDER/slope'` with a folder (`'slope/'`) or an `https://` address. "Coming soon" turns into "Play" by itself.
- **Add an icon.** Put a square picture in `images/`, named after the game's slug: `images/slope.png` for Slope. It shows up after the next deploy. Until then the tile is blank. See [images/README.md](images/README.md). Use pictures you made or have permission to use.
- **Change the pictures of Bombora, Offday, Overtide, Rookify Chess or Port Valor.** Replace the `cover.jpg` each game already has: `bombora/cover.jpg`, `offday/cover.jpg`, `overtide/cover.jpg`, `apps/rookify/public/cover.jpg`, and `cover.jpg` in the port-valor repository. For the big tiles, `focus` says which part of the picture to keep in view.
- **Promote or demote a game.** Set `featured` to `true` or `false`. Three featured games look best, and one to four work.
- **Change the order.** `rank` sets the place in "Popular" and in "Trending now", after the featured games and with playable games before "Coming soon". It is your choice, not a measurement: the site counts nothing.
- **Hide games that aren't playable yet.** Set `showComingSoon: false` in `SITE`.
- **Add a category.** Add a line to `CATEGORIES`.

Only embed a game when its owner allows it. Many game sites also refuse to load inside another page, so open the play page once to check.

## Design

The colors come from the three featured games: cyan from Bombora's water, magenta from Offday's sunset, amber from Rooky the rook. They sit on deep navy. The homepage opens like a character select screen: one slab cut by two slanted seams, one equal panel for each game, and the panel under the pointer widens. The logo repeats that slant. The library is a dense grid of square icons.

| | |
| --- | --- |
| Color | `--navy-950` to `--navy-700`, `--ink`, `--ink-soft`, `--cyan`, `--magenta`, `--amber`. Each card also sets its own `--accent` |
| Type | Anybody for headings, Hanken Grotesk for text, system fonts as fallback. 14, 16, 20, 25 and up to 39 px |
| Space | `--s1` to `--s7`: 4, 8, 12, 16, 24, 40, 64 px |
| Corners | `--r-s` 8, `--r-m` 14 (cards), `--r-l` 24 (hero), `--r-full` (buttons) |
| Shadow | `--lift`, plus a glow in the game's own color on hover |

## Put it online

The site is deployed by `.github/workflows/pages.yml` after each push to `master`. In Settings, Pages, the source must be GitHub Actions, as it is now.

Copy the files of a redesign **together, in one commit**. The deploy checks that they fit each other. When something is missing it stops, and the old site stays online.

Addresses are worked out from where `app.js` is, so the site also runs in a subfolder and needs no `<base>` tag. Moving it to a project address needs these edits: the slashed addresses in `404.html`, `SITE.url` in `games.js`, the `https://zenif74.github.io/` addresses in `index.html` and `robots.txt`, and `HOST` in `tools/check-site.mjs`.

To look at it first, with [Node](https://nodejs.org) installed:

```bash
node tools/preview.mjs      # http://localhost:8074/
```

Rookify and Port Valor don't open in that preview, because Rookify is built during the deploy and Port Valor has its own repository.

## The games in this repository

- `bombora/` is the built copy of BOMBORA and its documents, not its source. The source is on the branch [bombora-v1](https://github.com/Zenif74/zenif74.github.io/tree/bombora-v1), and every push there writes this folder. Do not edit it here. Only `cover.jpg` belongs to this branch.
- `offday/` is the built copy of OFFDAY. Its source is not in this repository. Do not edit it here: replace the whole folder with a new build. `VERSION` names the source commit.
- `overtide/` is Overtide with its source, tests and documents. Players only load `overtide/index.html`. Edit `overtide/src/`, then run `node overtide/tools/build.mjs`. See [its README](overtide/README.md).
- `apps/rookify/` is the source of Rookify, served at `/rookify/`. `pages.yml` builds it on each push, so there is no `rookify/` folder here. See [its README](https://github.com/Zenif74/zenif74.github.io/tree/master/apps/rookify).
- Port Valor is the [port-valor repository](https://github.com/Zenif74/port-valor), served at `/port-valor/`. Do not add a folder with that name here.
- Do not add folders named `games`, `category` or `search`. The deploy writes those.
