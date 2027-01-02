# Vendored libraries

| File | Version | License |
| --- | --- | --- |
| `three.min.js` | Three.js 0.170.0, only the exports listed in `three-entry.js` | MIT, `LICENSE-three.txt` |
| `peerjs.min.js` | PeerJS 1.5.5, unmodified | MIT, `LICENSE-peerjs.txt` |

Three.js was bundled once with esbuild: `esbuild three-entry.js --bundle --minify --format=iife --global-name=THREE --target=safari15`. The classic script format is what lets the game open straight from a file.
