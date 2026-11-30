#!/usr/bin/env bash
# Rebuild char19.bundle.js after the GrowKaz cast changes (growkaz/engine/char19.js, cast19/, memefaces, coolfaces, newheads).
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; KIT="$HERE/../.."; ROOT="$KIT/.."
TMP="${TMPDIR:-/tmp}/c19build"; mkdir -p "$TMP"; cp "$HERE/build.mjs" "$TMP/"
( cd "$TMP" && [ -d node_modules/esbuild ] || (npm init -y >/dev/null && npm i esbuild@0.24.0 --silent) )
( cd "$TMP" && node build.mjs "$KIT/growkaz/engine" "$ROOT/growkaz-stickman-studio/engine" "$HERE/char19.bundle.js" )
