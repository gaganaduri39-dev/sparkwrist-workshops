// Build css/app-inbox.css: Tailwind CLI (minified), then scope Tailwind's --tw-* defaults to .sw-inbox.
const { execFileSync } = require("child_process");
const fs = require("fs");
const out = require("path").join(__dirname, "../../../css/app-inbox.css");
execFileSync("npx", ["tailwindcss", "-c", "tailwind.config.cjs", "-i", "input.css", "-o", "tmp.css", "--minify"], { cwd: __dirname, stdio: "inherit" });
let css = fs.readFileSync(__dirname + "/tmp.css", "utf8");
const n0 = css.length;
// Tailwind's base layer sets its --tw-* custom properties on every element; keep them inside the inbox.
const scoped = ".sw-inbox,.sw-inbox *,.sw-inbox :after,.sw-inbox :before{";
const before = css.split("*,:after,:before{").length - 1;
if (before !== 1) throw new Error("expected one Tailwind defaults rule, found " + before);
css = css.replace("*,:after,:before{", scoped);
css = css.replace(/(^|\})::backdrop\{[^}]*\}/, "$1");
// Drop the unused gradient stops from those defaults (nothing in the inbox uses a gradient).
css = css.replace(/--tw-gradient-(from|via|to)-position:\s*;/g, "");
if (/(^|[},/])\*[,{]/.test(css) || /(^|[},])::?backdrop/.test(css)) throw new Error("unscoped rule left");
fs.writeFileSync(out, css + "\n");
console.log("wrote", out, css.length, "bytes (from", n0, ")");
