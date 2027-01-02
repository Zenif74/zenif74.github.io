// Joins src/ and vendor/ into the single playable index.html. Only needed after editing src/.
import { readFileSync as r, writeFileSync as w, readdirSync } from 'node:fs';
const root = new URL('..', import.meta.url).pathname, f = p => r(root + p, 'utf8');
const game = readdirSync(root + 'src').filter(n => /^\d.*\.js$/.test(n) && !n.startsWith('00')).sort().map(n => f('src/' + n).trim()).join('\n\n');
const peer = '/*! PeerJS 1.5.5 | MIT License | Copyright (c) 2015 Michelle Bu and Eric Zhang, https://peerjs.com */\n' + f('vendor/peerjs.min.js').replace(/\n?\/\/# sourceMappingURL=.*\s*$/, '');
const three = '/*! Three.js r170 (subset bundle) | MIT License | Copyright 2010-2024 Three.js Authors, https://threejs.org */\n' + f('vendor/three.min.js').trim();
const parts = { '/*@NETWORK@*/': f('src/00-network-config.js').trim(), '/*@THREE@*/': three, '/*@PEER@*/': peer, '/*@GAME@*/': game };
let out = f('src/template.html'); for (const k in parts) { if (/<\/script/i.test(parts[k])) throw new Error('script end tag in ' + k); out = out.replace(k, () => parts[k]); }
out = out.trimEnd() + '\n<!--\nLICENSE NOTICES\n\nThree.js\n' + f('vendor/LICENSE-three.txt').trim() + '\n\nPeerJS\n' + f('vendor/LICENSE-peerjs.txt').trim() + '\n-->\n';
w(root + 'index.html', out); console.log('index.html', (out.length / 1024).toFixed(0), 'KB');
