# Progress

Plan: luegen-ohne-limit
Phase: local app complete. GitHub Pages was not deployed.

Last verified milestone: tests, typecheck, lint, and production build passed. A nested `VITE_BASE=/demo-repo/` build prefixes asset URLs. Nothing was pushed or published.

Findings:

- The approved deck is `src/data/catalog.de.txt`: 150 ids, 50 per difficulty.
- Every question text is unique and follows “Wie viele … kannst du nennen?”. The catalog check enforces both.
- Node 24.24.0 is pinned in `mise.toml` and installed by mise outside this folder. npm packages are in `node_modules`.
- Dev and preview bind to `127.0.0.1`.

Checks:

- `npm test`: 24 passed
- `npm run typecheck`: passed
- `npm run lint`: 0 warnings
- `npm run build`: passed, with `dist/manifest.webmanifest` and `dist/sw.js`
- `VITE_BASE=/demo-repo/`: built links use `/demo-repo/`

Unresolved:

- iPhone Safari Home Screen install and offline relaunch were not run.
- GitHub Pages is not enabled. `.github/workflows/pages.yml` is manual only and was not run.

Next action: open `mise exec -- npm run dev` at http://127.0.0.1:5173, or host the `dist` folder and check Add to Home Screen on an iPhone.

Browser check after the first commit: production build driven in headless Chrome at 320×568, 390×844, and 430×932. No horizontal overflow. A round was played (die, card, timer, theme). On 320×568 the digital die sits below the first screen and is reached by scrolling. This was not a physical iPhone.
