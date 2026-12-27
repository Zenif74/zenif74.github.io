# Zenif74 games

The page at https://zenif74.github.io/. Plain HTML, CSS and JavaScript, no build step.

- `games.js` is the list of games. Add a line with `title`, `category` and `path` to add a game. `cover` and `about` are optional.
- `app.js` draws the list and `styles.css` styles it.
- Each game is served from its own path. A game can be a folder in this repository, or its own repository with GitHub Pages turned on: a repository named `port-valor` is served at `/port-valor/`.
- Do not add a `port-valor` folder here. That address belongs to the [port-valor repository](https://github.com/Zenif74/port-valor).
- `bombora/` is the built copy of BOMBORA and its documents, not its source. The source is on the branch [bombora-v1](https://github.com/Zenif74/zenif74.github.io/tree/bombora-v1), and every push there writes this folder. Do not edit it here. Only `cover.jpg`, the picture for the list, belongs to this branch.
- `offday/` is the built copy of OFFDAY, a skateboarding game. Its source is not in this repository. Do not edit it here: replace the whole folder with a new build. `VERSION` names the source commit.
- `apps/rookify/` is the source of Rookify, a chess trainer served at `/rookify/`. It has a build step, which `pages.yml` runs on each push, so there is no `rookify/` folder here. See [its README](https://github.com/Zenif74/zenif74.github.io/tree/master/apps/rookify).
- `.github/workflows/pages.yml` puts this branch online after each push. It stops when a link of any game leads nowhere: `node tools/check-site.mjs` runs the same check here. In Settings, Pages, the source must be GitHub Actions.
