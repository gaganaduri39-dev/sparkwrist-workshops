#!/usr/bin/env bash
# Build vendor/codemirror/cm.js: CodeMirror 6 (MIT) bundled by esbuild into one self-hosted IIFE that
# sets window.SWEditor (see tools/codemirror/sw-editor.js for the API).
#
#   bash tools/build-editor.sh
#
# The npm packages live outside the repo, in a build folder (CM_BUILD). The first run installs them
# there with exact versions. Nothing is loaded from a CDN.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CM_BUILD="${CM_BUILD:-/tmp/claude-0/-home-user/ce54e544-e932-55df-a45d-9b579278623b/scratchpad/build/cm-build}"
PKGS="@codemirror/view@6.44.2 @codemirror/state@6.7.6 @codemirror/commands@6.11.2 @codemirror/language@6.13.1 @codemirror/lang-python@6.2.1 @codemirror/autocomplete@6.20.4 @lezer/highlight@1.2.5 esbuild@0.28.2"

mkdir -p "$CM_BUILD"
if [ ! -x "$CM_BUILD/node_modules/.bin/esbuild" ] || [ ! -d "$CM_BUILD/node_modules/@codemirror/lang-python" ]; then
  echo "Installing $PKGS into $CM_BUILD"
  [ -f "$CM_BUILD/package.json" ] || (cd "$CM_BUILD" && npm init -y >/dev/null)
  (cd "$CM_BUILD" && npm install --save-exact --no-audit --no-fund $PKGS)
fi

# esbuild resolves the packages from the entry file's folder, so the entry and the build script are
# copied next to them. tools/codemirror/build.mjs also patches style-mod so its styles go through the
# CSSOM (adoptedStyleSheets) instead of a <style> element that the Content-Security-Policy blocks.
cp "$ROOT/tools/codemirror/sw-editor.js" "$CM_BUILD/sw-editor.entry.js"
mkdir -p "$ROOT/vendor/codemirror"
cp "$ROOT/tools/codemirror/build.mjs" "$CM_BUILD/build.mjs"
(cd "$CM_BUILD" && node build.mjs "$CM_BUILD/sw-editor.entry.js" "$ROOT/vendor/codemirror/cm.js" \
  "/* CodeMirror 6 (MIT, (c) Marijn Haverbeke and others, https://codemirror.net) + Lezer (MIT) + style-mod (MIT) + crelt (MIT) + w3c-keyname (MIT), bundled for SparkWrist by tools/build-editor.sh. Licences: vendor/codemirror/LICENSE */")

# Licence texts of everything in the bundle.
{
  for d in "$CM_BUILD"/node_modules/@codemirror/* "$CM_BUILD"/node_modules/@lezer/* "$CM_BUILD"/node_modules/style-mod "$CM_BUILD"/node_modules/crelt "$CM_BUILD"/node_modules/w3c-keyname; do
    [ -f "$d/LICENSE" ] || continue
    name=$(node -p "require('$d/package.json').name + '@' + require('$d/package.json').version")
    echo "==== $name"; cat "$d/LICENSE"; echo
  done
} > "$ROOT/vendor/codemirror/LICENSE"

# Contrast of the token colours on the editor's three backgrounds (WCAG 2, needs 4.5).
node -e '
const L = (h) => { const c = [1,3,5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const src = require("fs").readFileSync(process.argv[1], "utf8");
const C = Object.fromEntries([...src.match(/const C = \{([\s\S]*?)\};/)[1].matchAll(/(\w+): "(#[0-9A-Fa-f]{6})"/g)].map((m) => [m[1], m[2]]));
let bad = 0;
for (const fg of ["text", "dim", "keyword", "string", "number", "fn", "builtin"]) {
  const r = ["bg", "line", "sel", "error", "gutter"].map((bg) => ratio(C[fg], C[bg]));
  if (Math.min(...r) < 4.5) bad++;
  console.log(fg.padEnd(8), r.map((x) => x.toFixed(1)).join("  "));
}
console.log(bad ? "SOME TOKEN COLOURS ARE UNDER 4.5:1" : "All token colours are 4.5:1 or more on bg, active line, selection, error line and gutter.");
' "$ROOT/tools/codemirror/sw-editor.js"
ls -l "$ROOT/vendor/codemirror/cm.js"
