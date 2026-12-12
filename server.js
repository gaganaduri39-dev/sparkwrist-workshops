/* Zero-dependency static server for hosting SparkWrist Workshops (Railway, Render, Fly, any Node host).
 * Sends hardened security headers, (the same habits we teach in Week 4 and 5).
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const sparky = require("./sparky-server");

const ROOT = __dirname;
const PORT = process.env.PORT || 3000;
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".md": "text/markdown; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".woff2": "font/woff2"
};
// Only these top-level paths are public; server code, git data, etc. are never served.
const PUBLIC = new Set(["index.html", "app.html", "order.html", "css", "js", "assets"]);

const HEADERS = {
  "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Cross-Origin-Opener-Policy": "same-origin"
};

http.createServer((req, res) => {
  if (req.url === "/api/sparky") return sparky.handle(req, res, HEADERS);
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD", ...HEADERS });
    return res.end();
  }
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname); }
  catch { res.writeHead(400, HEADERS); return res.end("Bad request"); }

  if (urlPath === "/healthz") { res.writeHead(200, { "Content-Type": "text/plain", ...HEADERS }); return res.end("ok"); }
  if (urlPath === "/" || urlPath === "") urlPath = "/index.html";

  // Path-traversal defense: normalize, then require the result to stay inside ROOT and an allowlisted folder.
  const file = path.normalize(path.join(ROOT, urlPath));
  const rel = path.relative(ROOT, file);
  const top = rel.split(path.sep)[0];
  if (rel.startsWith("..") || path.isAbsolute(rel) || !PUBLIC.has(top)) {
    res.writeHead(404, { "Content-Type": "text/plain", ...HEADERS });
    return res.end("Not found");
  }

  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { "Content-Type": "text/plain", ...HEADERS }); return res.end("Not found"); }
    const ext = path.extname(file).toLowerCase();
    const cache = ext === ".html" ? "no-cache" : "public, max-age=3600";
    res.writeHead(200, { "Content-Type": TYPES[ext] || "application/octet-stream", "Content-Length": st.size, "Cache-Control": cache, ...HEADERS });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file).pipe(res);
  });
}).listen(PORT, () => console.log(`SparkWrist running on port ${PORT}`));
