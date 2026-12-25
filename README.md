# Lügen ohne Limit

A phone companion for the party game. One shared iPhone shows a question card, a difficulty, and a challenge countdown. It does not keep players, names, or scores.

## Requirements

Node.js 24.24.0 is pinned in `mise.toml`. From this folder, `mise exec -- npm …` uses that Node. The binary lives in mise’s install directory, not in this folder. npm packages install into `node_modules` here.

## Scripts

```bash
mise exec -- npm install
mise exec -- npm run dev
mise exec -- npm test
mise exec -- npm run lint
mise exec -- npm run typecheck
mise exec -- npm run build
mise exec -- npm run preview
```

`dev` and `preview` listen on `127.0.0.1` only.

## How a round works

- **Neues Spiel** starts a fresh deck. If cards were already drawn, the app asks first.
- **Fortsetzen** restores the current card, used cards, and timer.
- Difficulties are Einfach, Mittel, and Schwer. A digital die maps 1–2, 3–4, and 5–6. A physical die is handled by tapping the resulting color. Direct choice is always on the same screen.
- A drawn card is used immediately. Leaving the round does not put it back. An empty difficulty does not recycle and does not block the others.
- The challenge timer uses the spoken answer count: 1–14 answers get 60 seconds, 15 or more get 120 seconds. It starts only from **Start**. **Pause**, **Weiter**, and **Zurücksetzen** are on that screen. Reset does not draw a new card.
- The app does not decide whether the round scored.

The deck is the approved 150 German questions in `src/data/catalog.de.txt`, 50 per difficulty. Do not edit the wording as part of unrelated work.

## Theme

Einstellungen offers Automatisch, Hell, and Dunkel. Automatisch follows the system preference and updates if it changes. The choice is stored on the device.

## Install on iPhone

1. Open the deployed site in Safari.
2. Share, then **Add to Home Screen**.
3. Open it from the Home Screen once while online.

Offline use starts after that first successful load. The app cannot cold-start offline before it has been cached. A later update shows **Update verfügbar** and does not reload by itself.

## Deployment

Nothing in this repo is published. The dev server is local.

GitHub Pages is optional and is not enabled here. `npm run build` writes `dist`. For a project site such as `https://USER.github.io/REPO/`, build with the subpath:

```bash
VITE_BASE=/REPO/ mise exec -- npm run build
```

Leave `VITE_BASE` unset for a user site or a local preview. `.github/workflows/pages.yml` only runs when someone starts it by hand (`workflow_dispatch`) and passes that base path. It does not run on push.

## Not verified here

A physical iPhone was not used for Home Screen install, standalone launch, or offline relaunch. Desktop tests and the production build do not prove that step.
