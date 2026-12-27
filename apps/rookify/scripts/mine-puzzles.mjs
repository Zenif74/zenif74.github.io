// Makes the bundled puzzles: the engine plays loose games against itself, and a position is kept when exactly one move wins.
// Usage: node scripts/mine-puzzles.mjs [seconds] [workers]. Every puzzle is checked again, deeper, before it is written.
import { Chess } from "chess.js";
import { readFileSync, writeFileSync } from "node:fs";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { startEngine } from "./uci-node.mjs";
import { winChance } from "../src/core/uci.ts";
import { pickMove } from "../src/core/levels.ts";
import { play } from "../src/core/rules.ts";
import { motifOf } from "../src/coach/motifs.ts";

const themeOf = (m) => (!m ? null : m.kind === "pin" || m.kind === "skewer" ? "line" : m.kind === "discovery" || m.kind === "material" || m.kind === "promotion" ? "any" : m.kind);

/** The winning line while each of the solver's moves is the only good one, or null. */
async function solve(engine, fen, depth) {
  const chess = new Chess(fen), moves = []; let theme = null;
  for (let step = 0; step < 4; step++) {
    const { lines } = await engine.search({ fen: chess.fen(), depth, lines: 2 });
    const [a, b] = lines;
    if (!a || !b) break;
    const only = a.mate !== null && a.mate > 0 ? !(b.mate !== null && b.mate > 0) && winChance(b.cp) < 92 : a.cp > 250 && winChance(b.cp) < 62;
    if (!only) break;
    if (step === 0) { const m = motifOf(chess.fen(), a.pv, a.mate); theme = themeOf(m); if (!theme || (a.mate ?? 0) > 3 || (m.kind === "free" && m.gain < 3)) return null; }
    moves.push(a.uci); play(chess, a.uci);
    if (chess.isGameOver()) break;
    const reply = (await engine.search({ fen: chess.fen(), depth })).best;
    moves.push(reply); play(chess, reply);
  }
  if (moves.length % 2 === 0) moves.pop();
  if (!moves.length) return null;
  if (theme === "mate") { const c = new Chess(fen); for (const m of moves) play(c, m); if (!c.isCheckmate()) return null; }
  return { moves, theme };
}

if (isMainThread) {
  const seconds = Number(process.argv[2] ?? 50), workers = Number(process.argv[3] ?? 3), file = new URL("../src/data/puzzles.json", import.meta.url), key = (p) => p.fen.split(" ").slice(0, 2).join(" ");
  // New finds are added to the puzzles that are there. Empty the list in the file to start over.
  const all = new Map(JSON.parse(readFileSync(file, "utf8")).map((p) => [key(p), p]));
  await Promise.all(Array.from({ length: workers }, (_, i) => new Promise((res, rej) => {
    const w = new Worker(new URL(import.meta.url), { workerData: { until: Date.now() + seconds * 1000, i } });
    w.on("message", (p) => all.set(key(p), p)); w.on("error", rej); w.on("exit", res);
  })));
  const quota = { mate: 60, fork: 45, free: 35, line: 30, any: 40 }, kept = [];
  for (const p of all.values()) if (quota[p.theme]-- > 0) kept.push(p);
  // Themes take turns, so the daily puzzle changes flavour from day to day.
  const by = Object.groupBy(kept, (p) => p.theme), out = [];
  while (Object.values(by).some((l) => l.length)) for (const l of Object.values(by)) if (l.length) out.push(l.shift());
  writeFileSync(file, `[\n${out.map((p) => JSON.stringify(p)).join(",\n")}\n]\n`);
  console.log(`have ${all.size}, kept ${out.length}`, Object.fromEntries(Object.entries(Object.groupBy(out, (p) => p.theme)).map(([k, v]) => [k, v.length])), "solver moves", Object.fromEntries(Object.entries(Object.groupBy(out, (p) => (p.moves.length + 1) / 2)).map(([k, v]) => [k, v.length])));
} else {
  const engine = await startEngine(), loose = { lines: 8, spread: 110, slip: 0.12 };
  while (Date.now() < workerData.until) {
    const chess = new Chess(), moves = []; let quiet = 0;
    while (!chess.isGameOver() && moves.length < 110 && Date.now() < workerData.until) {
      const { lines } = await engine.search({ moves, depth: moves.length < 8 ? 3 : 7, lines: 8 });
      const [a, b] = lines, fen = chess.fen();
      if (moves.length > 9 && quiet <= 0 && a && b && (a.mate !== null && a.mate > 0 && a.mate < 4 ? !(b.mate > 0) && winChance(b.cp) < 93 : a.cp > 250 && winChance(b.cp) < 66)) {
        const first = await solve(engine, fen, 12), sure = first && (await solve(engine, fen, 16));
        // The deeper look must agree on the first move and may cut the line short. A plain recapture is no puzzle.
        const prev = chess.history({ verbose: true }).at(-1), recapture = prev?.captured && sure?.moves[0].slice(2, 4) === prev.to;
        if (sure && sure.moves[0] === first.moves[0] && !recapture) { parentPort.postMessage({ fen, ...sure }); quiet = 6; }
      }
      quiet--;
      const m = pickMove(lines, loose); moves.push(m); play(chess, m);
    }
  }
  engine.quit(); process.exit(0);
}
