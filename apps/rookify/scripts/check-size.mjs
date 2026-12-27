// Fails the build when the script needed for the first screen passes the budget (raw bytes, not gzipped).
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
const LIMIT = 200_000, dist = new URL("../dist/", import.meta.url);
const html = readFileSync(new URL("index.html", dist), "utf8");
const files = [...new Set([...html.matchAll(/(?:src|href)="[^"]*?(assets\/[^"]+\.js)"/g)].map((m) => m[1]))];
let raw = 0, gz = 0;
for (const f of files) { const b = readFileSync(new URL(f, dist)); raw += b.length; gz += gzipSync(b).length; }
console.log(`First load: ${(raw / 1000).toFixed(1)} kB of script, ${(gz / 1000).toFixed(1)} kB gzipped (${files.length} files, limit ${LIMIT / 1000} kB raw)`);
if (!files.length || raw > LIMIT) { console.error("Over the first-load budget, or no script found."); process.exit(1); }
