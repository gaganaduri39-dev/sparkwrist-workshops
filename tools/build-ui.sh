#!/usr/bin/env bash
# Rebuild css/app-ui.css (Tailwind CSS 4.3.5 + Basecoat 1.3.0 + css/app-ui.src.css) from every app file.
#
#   bash tools/build-ui.sh            # build once (minified)
#   bash tools/build-ui.sh --watch    # rebuild while you edit
#
# The npm packages live outside the repo, in a build folder (UI_BUILD). The first run installs them
# there with exact versions. Set UI_BUILD to use another folder. Nothing is loaded from a CDN: the
# output is one self-hosted stylesheet that app.html links.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
UI_BUILD="${UI_BUILD:-/tmp/claude-0/-home-user/ce54e544-e932-55df-a45d-9b579278623b/scratchpad/build/ui-build}"
PKGS="tailwindcss@4.3.5 @tailwindcss/cli@4.3.5 basecoat-css@1.3.0 lucide-static@1.94.0"

mkdir -p "$UI_BUILD"
if [ ! -x "$UI_BUILD/node_modules/.bin/tailwindcss" ] || [ ! -d "$UI_BUILD/node_modules/basecoat-css" ]; then
  echo "Installing $PKGS into $UI_BUILD"
  [ -f "$UI_BUILD/package.json" ] || (cd "$UI_BUILD" && npm init -y >/dev/null)
  (cd "$UI_BUILD" && npm install --save-exact --no-audit --no-fund $PKGS)
fi

# Tailwind resolves "tailwindcss" and "basecoat-css" from the folder of its input file, so the entry
# file sits in the build folder and pulls our source in by its full path. The @source lines inside
# css/app-ui.src.css are relative to css/, so they still point at the app's files.
ENTRY="$UI_BUILD/app-ui.entry.css"
cat > "$ENTRY" <<CSS
@import "tailwindcss" source(none);
@import "basecoat-css";
@import "$ROOT/css/app-ui.src.css";
CSS

OUT="$ROOT/css/app-ui.css"
if [ "${1:-}" = "--watch" ]; then
  exec "$UI_BUILD/node_modules/.bin/tailwindcss" -i "$ENTRY" -o "$OUT" --watch
fi
"$UI_BUILD/node_modules/.bin/tailwindcss" -i "$ENTRY" -o "$OUT" --minify

# Keep Basecoat's script in step with the CSS version.
mkdir -p "$ROOT/vendor/basecoat"
cmp -s "$UI_BUILD/node_modules/basecoat-css/dist/js/all.min.js" "$ROOT/vendor/basecoat/basecoat.all.min.js" \
  || cp "$UI_BUILD/node_modules/basecoat-css/dist/js/all.min.js" "$ROOT/vendor/basecoat/basecoat.all.min.js"

echo "Built css/app-ui.css ($(wc -c < "$OUT") bytes)"
