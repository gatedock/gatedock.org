#!/usr/bin/env bash
# Refresh the vendored calc-static release under demo/calc/.
# Usage: scripts/update-calc.sh <tag>
# Example: scripts/update-calc.sh calc-static-v0.1.0
set -euo pipefail

if [[ $# -ne 1 || -z "${1}" ]]; then
  echo "usage: scripts/update-calc.sh <tag>" >&2
  exit 1
fi

TAG="$1"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${ROOT}/demo/calc"
URL="https://github.com/gatedock/example-docked-apps/releases/download/${TAG}/calc-static-dist.zip"

TMP="$(mktemp -d)"
trap 'rm -rf "${TMP}"' EXIT

echo "Downloading ${URL}"
curl -fsSL -o "${TMP}/calc-static-dist.zip" "${URL}"

rm -rf "${DEST}"
mkdir -p "${DEST}"
unzip -q "${TMP}/calc-static-dist.zip" -d "${DEST}"
printf '%s\n' "${TAG}" > "${DEST}/VERSION"

echo "Vendored ${TAG} into demo/calc"
if command -v git >/dev/null 2>&1 && git -C "${ROOT}" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo
  echo "Changed files:"
  git -C "${ROOT}" status --short -- demo/calc
  echo
  git -C "${ROOT}" diff --stat -- demo/calc
  git -C "${ROOT}" diff -- demo/calc/VERSION demo/calc/.well-known/gatedock/metadata.json || true
fi
