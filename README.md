# Zenif74 games

The page at https://zenif74.github.io/. Plain HTML, CSS and JavaScript, no build step.

- `games.js` is the list of games. Add a line with `title`, `category` and `path` to add a game. `cover` and `about` are optional.
- `app.js` draws the list and `styles.css` styles it.
- Each game is served from its own path. A game can be a folder in this repository, or its own repository with GitHub Pages turned on: a repository named `port-valor` is served at `/port-valor/`.
- Do not add a `port-valor` folder here. That address belongs to the [port-valor repository](https://github.com/Zenif74/port-valor).
- `bombora/` is the built copy of BOMBORA, not its source. To update it, run `npm run build` in the game's own repository, then replace `index.html` and `assets/` here with the contents of its `dist/`. `cover.jpg` is only for the list, so keep it.
- `bombora/README.md`, `bombora/RELEASE.md`, `bombora/CREDITS.md` and `bombora/docs/` are a copy of the game's documents. Edit them in the game's own repository and copy them here.
