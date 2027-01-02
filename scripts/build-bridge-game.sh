#!/usr/bin/env bash
# Build the Bridge Game and publish the static Docked App at /bridge-game/.
# Source lives in bridge-game/; this copies the Vite output next to it.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
APP="${ROOT}/bridge-game"
DIST="${APP}/dist"

cd "${APP}"
if [[ -f package-lock.json ]]; then
  npm ci
else
  npm install
fi
npm run build

# Keep source files; replace only the published static output.
rm -rf "${APP}/assets" "${APP}/play" "${APP}/play.html" "${APP}/index.html"
mkdir -p "${APP}/assets" "${APP}/play" "${APP}/.well-known/gatedock"

# Vite emits app.html because that is the source entry name.
# Rewrite asset tags so /play and /play/ resolve against the app root,
# including when GateDock proxies the app under /apps/bridge-game/.
python3 - "${DIST}/app.html" "${APP}/index.html" <<'PY'
import pathlib, re, sys
src, dest = sys.argv[1], sys.argv[2]
html = pathlib.Path(src).read_text()
html = re.sub(r'\s*<script type="module"[^>]*src="\./assets/bridge-game\.js"></script>', "", html)
html = re.sub(r'\s*<link rel="stylesheet"[^>]*href="\./assets/bridge-game\.css">', "", html)
loader = """
    <script>
      (function () {
        var root = window.__bridgeGameRoot || "./";
        var css = document.createElement("link");
        css.rel = "stylesheet";
        css.href = root + "assets/bridge-game.css";
        document.head.appendChild(css);
        var script = document.createElement("script");
        script.type = "module";
        script.src = root + "assets/bridge-game.js";
        document.head.appendChild(script);
      })();
    </script>
"""
html = html.replace("</head>", loader + "  </head>")
pathlib.Path(dest).write_text(html)
PY
cp "${DIST}/assets/"* "${APP}/assets/"
cp "${DIST}/.well-known/gatedock/metadata.json" "${APP}/.well-known/gatedock/metadata.json"
cp "${APP}/index.html" "${APP}/play.html"
cp "${APP}/index.html" "${APP}/play/index.html"
printf '%s\n' "0.1.0" > "${APP}/VERSION"

echo "Published Bridge Game static files into bridge-game/"
if command -v gzip >/dev/null 2>&1; then
  echo
  echo "Gzipped sizes:"
  gzip -c "${APP}/index.html" | wc -c | awk '{print "  index.html", $1}'
  gzip -c "${APP}/assets/bridge-game.js" | wc -c | awk '{print "  assets/bridge-game.js", $1}'
  if [[ -f "${APP}/assets/bridge-game.css" ]]; then
    gzip -c "${APP}/assets/bridge-game.css" | wc -c | awk '{print "  assets/bridge-game.css", $1}'
  fi
fi
