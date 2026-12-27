// Puts Stockfish next to the app. It is copied from npm at build time, so 1.8 MB of engine is not kept in git.
import { copyFileSync, mkdirSync } from "node:fs";
const from = new URL("../node_modules/stockfish/", import.meta.url), to = new URL("../public/engine/", import.meta.url);
mkdirSync(to, { recursive: true });
for (const f of ["stockfish-19-lite-single.js", "stockfish-19-lite-single.wasm"]) copyFileSync(new URL(`bin/${f}`, from), new URL(f, to));
copyFileSync(new URL("Copying.txt", from), new URL("LICENSE.txt", to));
