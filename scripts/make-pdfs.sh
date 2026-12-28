#!/usr/bin/env bash
# Prints each CV to a PDF in dist/. Run after `npm run build`, with the same SITE_ORIGIN and SITE_BASE. Needs Chrome.
set -euo pipefail
cd "$(dirname "$0")/.."
chrome="${CHROME:-google-chrome}"
base="${SITE_BASE:-/}"
url="http://localhost:4329${base%/}/cv/"
npx astro preview --port 4329 >/dev/null &
server=$!
trap 'kill $server' EXIT
curl --silent --fail --output /dev/null --retry 20 --retry-delay 1 --retry-connrefused "$url"
for cv in ml:ML security:Security; do
  out="dist/Alejandro-Helmrich-CV-${cv#*:}.pdf"
  "$chrome" --headless --no-sandbox --disable-gpu --no-pdf-header-footer --virtual-time-budget=5000 --print-to-pdf="$out" "$url#${cv%:*}"
  test -s "$out"
done
