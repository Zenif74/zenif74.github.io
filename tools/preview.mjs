import { createServer } from 'node:http';
import { createReadStream, existsSync, readdirSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

/** Shows the site on this computer the way GitHub Pages does, with 404.html for missing pages. Usage: node tools/preview.mjs [folder] [port] */
const root = process.argv[2] || '.', port = Number(process.argv[3]) || 8074;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.xml': 'application/xml', '.txt': 'text/plain' };
createServer((req, res) => {
  let path; try { path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)); } catch { res.writeHead(400).end(); return; }
  if (path === '/images/list.js') { res.writeHead(200, { 'content-type': 'text/javascript', 'cache-control': 'no-store' }).end(`const IMAGES = ${JSON.stringify(readdirSync(join(root, 'images')).filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f)).map(f => `images/${f}`))};`); return; }
  let file = join(root, path), code = 200;
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) { res.writeHead(301, { location: `${path}/` }).end(); return; }
    file = join(file, 'index.html');
  }
  if (!existsSync(file)) { file = join(root, '404.html'); code = 404; }
  res.writeHead(code, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
  createReadStream(file).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}/`));
