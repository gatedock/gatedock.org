# gatedock.org

Static marketing site for [GateDock](https://github.com/gatedock) — an open-source web app portal and API gateway.

This repository is intentionally **zero-build**: plain HTML, CSS, and brand assets at the repo root, served as [Worker static assets](https://developers.cloudflare.com/workers/static-assets/).

## Structure

| Path | Purpose |
|------|---------|
| `index.html` | Site content |
| `styles.css` | Layout and brand palette |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Root favicons |
| `brand/` | Official GateDock brand pack |
| `assets/hero/` | Hero loop (WebM/MP4), poster stills, and OG image |

### Brand assets (`brand/`)

- Marks: `gatedock-mark-light.svg`, `gatedock-mark-dark.svg`, `gatedock-mark-mono.svg`
- Lockups: `gatedock-lockup-light.svg`, `gatedock-lockup-dark.svg`
- Favicons / icons: `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`
- GitHub avatars: `github-avatar-light.png`, `github-avatar-dark.png`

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
