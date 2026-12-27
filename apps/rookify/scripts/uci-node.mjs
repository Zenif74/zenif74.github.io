// The same engine as in the browser, driven from Node for the scripts and tests.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline";
import { parseInfo } from "../src/core/uci.ts";

export async function startEngine() {
  const proc = spawn(process.execPath, [fileURLToPath(new URL("../node_modules/stockfish/bin/stockfish-19-lite-single.js", import.meta.url))], { stdio: ["pipe", "pipe", "ignore"] });
  const send = (s) => proc.stdin.write(`${s}\n`);
  let lines = [], done = null, ready;
  createInterface({ input: proc.stdout }).on("line", (l) => {
    if (l === "uciok") return ready();
    const i = parseInfo(l);
    if (i) lines[i.rank - 1] = i.line;
    else if (l.startsWith("bestmove")) done?.({ best: l.split(" ")[1], lines: lines.filter(Boolean) });
  });
  await new Promise((r) => { ready = r; send("uci"); });
  return {
    /** Same shape as Engine.search in src/core/engine.ts. */
    search: ({ fen, moves = [], depth, movetime, lines: n = 1, elo }) => new Promise((resolve) => {
      lines = []; done = resolve;
      send(`setoption name UCI_LimitStrength value ${Boolean(elo)}`);
      if (elo) send(`setoption name UCI_Elo value ${elo}`);
      send(`setoption name MultiPV value ${n}`);
      send(`position ${fen ? `fen ${fen}` : "startpos"}${moves.length ? ` moves ${moves.join(" ")}` : ""}`);
      send(`go${depth ? ` depth ${depth}` : ""}${movetime ? ` movetime ${movetime}` : ""}`);
    }),
    quit: () => proc.kill(),
  };
}
