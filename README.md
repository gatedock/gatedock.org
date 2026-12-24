# gatedock.org

Static marketing site for [GateDock](https://github.com/gatedock) — an open-source web app portal and API gateway.

This repository is intentionally **zero-build**: plain HTML, CSS, and brand assets at the repo root so [Cloudflare Pages](https://developers.cloudflare.com/pages/) can deploy directly from `main`.

## Structure

| Path | Purpose |
|------|---------|
| `index.html` | Site content |
| `styles.css` | Layout and brand palette |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Root favicons |
| `brand/` | Official GateDock brand pack |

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

## Cloudflare Pages

Zero-build static site at the repository root (no framework preset, no build
command, output directory `/`). No Node toolchain, bundler, or static-site
generator is required.

## Deploys

The site deploys via Cloudflare Pages Git integration: merges to `main` deploy
production, and every PR gets an automatic preview link from Cloudflare.

## License

Apache License 2.0 — see [LICENSE](./LICENSE).
