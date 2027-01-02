# Homepage screenshot capture

Regenerate the WebP files in `assets/screenshots/` from a freshly seeded GateDock instance.

## 1. Start GateDock

Docker:

```bash
docker run -d --pull always --name gatedock-demo -p 8080:8080 \
  --add-host=host.docker.internal:host-gateway \
  -e GATEDOCK_DEV=true \
  -v gatedock-data:/data \
  ghcr.io/gatedock/gatedock:edge
```

Dev mode seeds `admin` / `admin`. `--add-host` lets the container reach example apps on the host.

From source, see the [GateDock README](https://github.com/gatedock/gatedock). Then:

```bash
./gatedock --dev --listen :8080 --db gatedock.db
```

When GateDock runs on the host, point the example-app URLs at localhost (step 3).

## 2. Start example Docked Apps

The calculator is docked from the public static app at `https://gatedock.org/demo/calc/`.

Also run one or two apps from [gatedock/example-docked-apps](https://github.com/gatedock/example-docked-apps) so App Inventory is not a single row:

```bash
# in an example-docked-apps checkout
python3 sandbox-python/server.py          # :9090
(cd calc-api && go build -o calc-api . && ./calc-api --listen :8093)
```

## 3. Capture

Needs Node.js, Playwright Chromium, and `ffmpeg` with libwebp.

```bash
cd scripts/screenshots
npm install
npx playwright install chromium
# GateDock in Docker (default URLs use host.docker.internal):
npm run capture
# GateDock on the host:
SANDBOX_URL=http://localhost:9090 CALC_API_URL=http://localhost:8093 npm run capture
```

The script:

1. Creates demo users (`alice`, `bob.chen`, `priya.n`, …), groups (`calculator-users`, `finance-team`, `it-ops`), custom roles, the built-in App Administrator assignment, and grants.
2. Docks `calc`, `sandbox`, and `calc-api`.
3. Signs in as several users and opens apps, including requests that return 403.
4. Captures five shots in Chromium at 1440×900 and `deviceScaleFactor` 2, then writes 1600×1000 WebP files:

| File | Shot |
|---|---|
| `01-console-home.webp` | Web Console home |
| `02-iam-admin.webp` | IAM Admin roles and grants |
| `03-app-inventory.webp` | App Inventory docking an app |
| `04-audit-log.webp` | Audit Log Viewer |
| `05-calculator.webp` | Calculator mounted in the Web Console |

Do not commit `node_modules` or the Playwright browser download.
