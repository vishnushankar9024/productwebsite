# AGENTS.md

## Cursor Cloud specific instructions

- **Install**: `npm install` (runs on VM startup via update script).
- **Dev server**: `npm run dev` — Vite serves at `http://localhost:5173` (all interfaces with `--host` if needed: `npx vite --host`).
- **Build**: `npm run build` → static output in `dist/`.
- **Lint/tests**: No ESLint or test suite configured yet; validate with `npm run build` before PRs.
- **Structure**: Multi-page site; shared nav/footer injected by `js/layout.js`. Hub data lives in `js/data.js`.
- **Hub pages**: Generated under `hubs/*.html`; regenerate with the node snippet in README or edit files directly.
