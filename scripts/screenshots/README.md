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

Dev mode seeds `admin` / `admin`. `--add-host` lets the container reach the mock apps on the host.

From source, see the [GateDock README](https://github.com/gatedock/gatedock). Then:

```bash
./gatedock --dev --listen :8080 --db gatedock.db
```

When GateDock runs on the host, set `MOCK_HOST=localhost` (step 3).

## 2. Mock IT Docked Apps

`mock-apps/` holds small static Docked Apps used only for these screenshots:

| App ID | Port | Page |
|---|---|---|
| `network` | 9101 | VLANs and sites |
| `ipam` | 9102 | IP prefixes and allocations |
| `k8s` | 9103 | Kubernetes clusters |
| `telephony` | 9104 | Extensions and SIP trunks |
| `dns` | 9105 | DNS zones |
| `lb` | 9106 | Load balancers |

Each app serves `GET /.well-known/gatedock/metadata.json` with concrete permission leaves and no wildcards. `npm run capture` starts `mock-apps/serve.py` if those ports are free. To run the servers alone:

```bash
python3 mock-apps/serve.py
```

The calculator is still docked from the public static app at `https://gatedock.org/demo/calc/`.

Fake data uses RFC 1918 and RFC 5737 addresses, 555 phone numbers, and `example.com` / `examplecorp.com` names.

## 3. Capture

Needs Node.js, Playwright Chromium, Python 3, and `ffmpeg` with libwebp.

```bash
cd scripts/screenshots
npm install
npx playwright install chromium
# GateDock in Docker (default MOCK_HOST=host.docker.internal):
npm run capture
# GateDock on the host:
MOCK_HOST=localhost npm run capture
```

The script:

1. Creates demo users (`alice`, `bob.chen`, `priya.n`, …), groups (`calculator-users`, `finance-team`, `it-ops`), custom roles, the built-in App Administrator assignment, and grants.
2. Docks `calc` plus the six mock IT apps.
3. Signs in as several users and opens apps, including requests that return 403.
4. Captures five shots in Chromium at 1440×900 and `deviceScaleFactor` 2, then writes 1600×1000 WebP files:

| File | Shot |
|---|---|
| `01-console-home.webp` | Web Console home |
| `02-iam-admin.webp` | IAM Admin roles and grants |
| `03-app-inventory.webp` | App Inventory list |
| `04-audit-log.webp` | Audit Log Viewer |
| `05-ip-addresses.webp` | IP Addresses mounted in the Web Console |

Do not commit `node_modules` or the Playwright browser download.
