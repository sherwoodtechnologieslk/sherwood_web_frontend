// Local preview: serves site/ on http://localhost:5174 and proxies /api to the backend.
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 5174;
const API = new URL(process.env.API_URL || "http://localhost:4000");
const root = path.join(__dirname, "..", "site");
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".ico": "image/x-icon",
};

http.createServer((req, res) => {
  if (req.url.startsWith("/api/")) {
    const proxied = http.request(
      { hostname: API.hostname, port: API.port, path: req.url, method: req.method, headers: req.headers },
      (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res); }
    );
    proxied.on("error", () => {
      res.writeHead(502, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: `Backend not reachable at ${API.origin}` }));
    });
    return req.pipe(proxied);
  }
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/privacy" || p === "/privacy/") p = "/privacy.html";
  if (p.endsWith("/")) p += "index.html";
  const file = path.normalize(path.join(root, p));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
}).listen(PORT, () => console.log(`Site: http://localhost:${PORT}  (API proxied to ${API.origin})`));
