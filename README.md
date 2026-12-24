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

Published to the Cloudflare Pages project `gatedock-org` via **Direct Upload**
(the project is not Git-connected). GitHub Actions
(`.github/workflows/deploy.yml`) handles continuous deploys:

- **Push to `main`** → production
- **Pull request** (same repository only; forks are skipped) → preview for the
  PR branch, with a PR comment that posts/updates the preview URL

### Required repository secrets

1. Create an API token: Cloudflare dashboard → **My Profile** → **API Tokens**
   → **Create Token** → **Custom token**, with permission **Account** →
   **Cloudflare Pages** → **Edit**, scoped to your account.
2. In this GitHub repo: **Settings** → **Secrets and variables** → **Actions**,
   add:
   - `CLOUDFLARE_API_TOKEN` — the token from step 1
   - `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare account ID

Until both secrets exist, the workflow will fail — that is expected.

## License

Apache License 2.0 — see [LICENSE](./LICENSE).
