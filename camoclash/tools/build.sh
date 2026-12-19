#!/bin/sh
# Rebuilds camoclash/script.js from camoclash/src/. Only needed after editing src/.
# Run from anywhere:  cd camoclash && npm install && npm run build
set -e
cd "$(dirname "$0")/.."
npx esbuild src/game.js --bundle --minify --format=iife --target=es2020 --outfile=script.js --log-level=warning
echo "built camoclash/script.js"
