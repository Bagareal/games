#!/bin/sh
# Rebuilds fighter/script.js from fighter/src/. Only needed after editing src/.
# Run from anywhere:  cd fighter && npm install && npm run build
set -e
cd "$(dirname "$0")/.."
npx esbuild src/game.js --bundle --minify --format=iife --target=es2020 --outfile=script.js --log-level=warning
echo "built fighter/script.js"
