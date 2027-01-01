#!/bin/bash
# Doppelklick startet Parlé. Fenster offen lassen, solange du lernst.
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v npm >/dev/null; then echo "Bitte zuerst Node.js installieren: https://nodejs.org"; read -r; exit 1; fi
if curl -s -o /dev/null http://localhost:4310; then open http://localhost:4310; exit 0; fi
[ -d node_modules ] || npm ci || { echo "Installation fehlgeschlagen."; read -r; exit 1; }
# Neu bauen, wenn noch kein Build da ist oder sich Code oder Schlüssel geändert haben.
if [ ! -f .next/BUILD_ID ] || [ -n "$(find src public package.json .env.local -newer .next/BUILD_ID 2>/dev/null | head -1)" ]; then npm run build || { echo "Build fehlgeschlagen."; read -r; exit 1; }; fi
(for _ in $(seq 60); do curl -s -o /dev/null http://localhost:4310 && open http://localhost:4310 && break; sleep 0.5; done) &
npm start
