// Which public relays carry a game? Sends messages between two clients through each one, at the pace of a fast game.
// Needs the open internet. Usage: node scripts/probe-relays.mjs [wss://... ...]
import { Relay, RELAYS } from "../src/net/relay.ts";
const urls = process.argv.length > 2 ? process.argv.slice(2) : RELAYS, wait = (ms) => new Promise((r) => setTimeout(r, ms)), N = 40;
const probe = async (url) => {
  const code = `P${Math.random()}`, times = new Map(), got = [], refusals = new Set(), start = Date.now(); let ready = 0;
  const b = new Relay(code, [url], (m) => { if (m?.n !== undefined) got.push(Date.now() - times.get(m.n)); }, () => {});
  const a = new Relay(code, [url], () => {}, () => { if (a.up && !ready) ready = Date.now() - start; });
  a.onRefusal = b.onRefusal = (_u, why) => refusals.add(why);
  for (let i = 0; i < 40 && !(a.up && b.up); i++) await wait(250);
  if (a.up && b.up) for (let n = 0; n < N; n++) { times.set(n, Date.now()); void a.send({ n, moves: "e2e4 ".repeat(60) }); await wait(700); }
  await wait(1500); a.close(); b.close();
  got.sort((x, y) => x - y);
  return { url, ready, got: got.length, median: got[got.length >> 1] ?? null, worst: got.at(-1) ?? null, refusals: [...refusals].join(" | ").slice(0, 120) };
};
const rows = await Promise.all(urls.map((u) => probe(u).catch((e) => ({ url: u, got: 0, refusals: String(e) }))));
console.table(rows.sort((x, y) => y.got - x.got || x.median - y.median));
process.exit(0);
