#!/bin/bash
# Statische Ausgabe für GitHub Pages nach «out». Arbeitet auf einer Kopie, weil die Serverseite (src/app/api) dort nicht läuft.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"; tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
cd "$root"; cp -R src public package.json tsconfig.json next.config.ts postcss.config.mjs "$tmp/"; rm -rf "$tmp/src/app/api"; cp -cR node_modules "$tmp/" 2>/dev/null || cp -R node_modules "$tmp/"
cd "$tmp"; NEXT_PUBLIC_STATIC=1 NEXT_PUBLIC_BASE="${NEXT_PUBLIC_BASE-/parle}" npx next build
# Direkte Links wie /parle/vokabeln landen über 404.html ebenfalls in der App.
cp out/index.html out/404.html; touch out/.nojekyll; rm -rf "$root/out"; cp -R out "$root/out"
