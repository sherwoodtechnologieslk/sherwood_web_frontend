// Builds the static site: copies site/ into dist/.
// The server deploy (git pull && npm run build) and nginx (root .../dist) stay unchanged.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const src = path.join(root, "site");
const out = path.join(root, "dist");

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });

// /privacy (linked from app store listings) also works as a directory index.
fs.mkdirSync(path.join(out, "privacy"), { recursive: true });
fs.copyFileSync(path.join(src, "privacy.html"), path.join(out, "privacy", "index.html"));

let files = 0;
(function count(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    e.isDirectory() ? count(path.join(dir, e.name)) : files++;
  }
})(out);
console.log(`Built ${files} files into dist/`);
