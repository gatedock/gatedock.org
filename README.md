# gatedock.org

Static marketing site for [GateDock](https://github.com/gatedock) — an open-source web app portal and API gateway.

This repository is intentionally **zero-build**: plain HTML, CSS, and brand assets at the repo root, served as [Worker static assets](https://developers.cloudflare.com/workers/static-assets/).

## Structure

| Path | Purpose |
|------|---------|
| `index.html` | Site content |
| `styles.css` | Layout and brand palette |
| `quickstart.js` | Quick Start carousel |
| `gallery.js` | Homepage product screenshot gallery |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Root favicons |
| `brand/` | Official GateDock brand pack |
| `assets/hero/` | Hero loop (WebM/MP4), poster stills, and OG image |
| `assets/screenshots/` | Optimized WebP product screenshots for the homepage gallery |
| `demo/calc/` | Vendored [calc-static](https://github.com/gatedock/example-docked-apps) release, served at `/demo/calc/` |
| `demo/bridge-game/` | Committed Bridge Game static build, served at `/demo/bridge-game/` |
| `demo-src/bridge-game/` | Bridge Game React + Vite source; not published |
| `_headers` | Content-Type and cache headers for the calculator and Bridge Game metadata and bundles |
| `_redirects` | Sends `/demo/bridge-game/play/` to `/demo/bridge-game/play` so relative assets stay at the app root |
| `scripts/update-calc.sh` | Refresh `demo/calc/` from a calc-static GitHub release tag |
| `scripts/build-bridge-game.sh` | Build `demo-src/bridge-game/` into `demo/bridge-game/` |
| `scripts/screenshots/` | Seed a demo GateDock instance and recapture the homepage screenshots |

### Brand assets (`brand/`)

- Marks: `gatedock-mark-light.svg`, `gatedock-mark-dark.svg`, `gatedock-mark-mono.svg`
- Lockups: `gatedock-lockup-light.svg`, `gatedock-lockup-dark.svg`
- Favicons / icons: `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`
- GitHub avatars: `github-avatar-light.png`, `github-avatar-dark.png`

### Hosted calculator

The Quick Start docks `https://gatedock.org/demo/calc/`. `demo/calc/VERSION` records the vendored tag.

```bash
scripts/update-calc.sh calc-static-v0.1.0
```

The script downloads the release zip, replaces `demo/calc/`, writes `VERSION`, and prints the git diff. GateDock reads `https://gatedock.org/demo/calc/.well-known/gatedock/metadata.json`.

### Hosted Bridge Game

The optional bonus Docked App is served at `https://gatedock.org/demo/bridge-game/`, next to the calculator. Source is the Vite app in `demo-src/bridge-game/`; Workers publishes the committed build in `demo/bridge-game/`. `demo/bridge-game/VERSION` records the app version.

```bash
scripts/build-bridge-game.sh
```

The script installs dependencies, builds with Vite (`base: './'`), writes the static output to `demo/bridge-game/`, writes `play.html` and `play/index.html` for the nav Page, and writes `VERSION`. GateDock reads `https://gatedock.org/demo/bridge-game/.well-known/gatedock/metadata.json`. Dock it as `--app bridge-game=https://gatedock.org/demo/bridge-game`.

## Local preview

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Deploys

Deployed with Cloudflare Workers Builds (`gatedock-org`): merges to `main`
go to production; other branches and PRs get preview URLs (e.g.
`*.gatedock-org.ferrerok.workers.dev`). No build step — Wrangler publishes
the repository-root static assets.

## License

Apache License 2.0 — see [LICENSE](./LICENSE).
