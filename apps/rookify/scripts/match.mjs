// Plays the levels against each other, to see that each is stronger than the one before. Usage: node scripts/match.mjs 800 1200 [seconds]
import { Chess } from "chess.js";
import { startEngine } from "./uci-node.mjs";
import { levelById, pickMove } from "../src/core/levels.ts";
import { boardResult, play } from "../src/core/rules.ts";
const [a, b] = [levelById(process.argv[2]), levelById(process.argv[3])], until = Date.now() + Number(process.argv[4] ?? 55) * 1000, engine = await startEngine();
const score = { a: 0, b: 0, draws: 0 };
for (let n = 0; Date.now() < until; n++) {
  const chess = new Chess(), moves = [], white = n % 2 ? b : a; let result = null;
  while (!(result = boardResult(chess)) && moves.length < 160 && Date.now() < until) {
    const level = (chess.turn() === "w") === (white === a) ? a : b;
    const f = await engine.search({ moves, depth: level.depth, movetime: Math.min(level.movetime, 40), elo: level.elo, lines: level.sample?.lines ?? 1 });
    const m = level.sample ? pickMove(f.lines, level.sample) : f.best;
    moves.push(m); play(chess, m);
  }
  if (!result) {
    // Out of time or too long: count it when one side is clearly winning.
    const { lines } = await engine.search({ moves, depth: 12 }), cp = lines[0].cp * (chess.turn() === "w" ? 1 : -1);
    if (moves.length < 40 || Math.abs(cp) < 400) { if (moves.length >= 160) score.draws++; continue; }
    result = { winner: cp > 0 ? "w" : "b" };
  }
  if (!result.winner) score.draws++; else score[(result.winner === "w") === (white === a) ? "a" : "b"]++;
}
console.log(`${a.rating} ${score.a}, ${b.rating} ${score.b}, draws ${score.draws}`);
engine.quit();
