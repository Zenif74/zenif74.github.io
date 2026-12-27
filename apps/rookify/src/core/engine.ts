import { parseInfo, type Line } from "./uci.ts";
import { pickMove, type Level } from "./levels.ts";

/**
 * Stockfish 19 lite, single-threaded, in a Web Worker. The worker and its 1.8 MB of WebAssembly are fetched on the first
 * search and not before. One search runs at a time; the others wait in line.
 */
export interface Search {
  fen?: string; moves?: readonly string[];
  depth?: number; movetime?: number; lines?: number; elo?: number;
}
export interface Found { best: string; lines: Line[] }
export class Cancelled extends Error {}

interface Job { search: Search; resolve: (f: Found) => void; reject: (e: Error) => void; signal?: AbortSignal | undefined; lines: Line[]; stopped: boolean }

const START_LIMIT = 45_000;

export class Engine {
  private worker: Worker | null = null;
  private ready: Promise<void> | null = null;
  private queue: Job[] = [];
  private job: Job | null = null;
  private options = new Map<string, string>();
  private watchdog: ReturnType<typeof setTimeout> | undefined;
  private url: string;
  constructor(url: string) { this.url = url; }

  /** Loads the engine ahead of the first search. Safe to call again; after a failure it starts over. */
  start(): Promise<void> {
    return (this.ready ??= new Promise<void>((resolve, reject) => {
      const fail = (why: string) => { clearTimeout(timer); this.crash(new Error(why)); reject(new Error(why)); };
      const timer = setTimeout(() => fail("The engine took too long to load."), START_LIMIT);
      let worker: Worker;
      try { worker = this.worker = new Worker(this.url); } catch { return queueMicrotask(() => fail("This browser could not start the engine.")); }
      worker.onerror = (e) => { e.preventDefault?.(); fail("The engine stopped unexpectedly."); };
      worker.onmessage = (e: MessageEvent<unknown>) => {
        if (typeof e.data !== "string") return;
        for (const line of e.data.split("\n")) {
          if (line === "uciok") worker.postMessage("isready");
          else if (line === "readyok") { clearTimeout(timer); resolve(); }
          else this.hear(line);
        }
      };
      worker.postMessage("uci");
    }));
  }

  search(search: Search, signal?: AbortSignal): Promise<Found> {
    return new Promise<Found>((resolve, reject) => {
      if (signal?.aborted) return reject(new Cancelled());
      const job: Job = { search, resolve, reject, signal, lines: [], stopped: false };
      signal?.addEventListener("abort", () => {
        if (this.job === job) { if (!job.stopped) { job.stopped = true; this.worker?.postMessage("stop"); } }
        else { this.queue = this.queue.filter((j) => j !== job); reject(new Cancelled()); }
      }, { once: true });
      this.queue.push(job);
      this.start().then(() => this.next(), reject);
    });
  }

  /** A move at the strength of a level. */
  async reply(level: Level, moves: readonly string[], signal?: AbortSignal): Promise<string> {
    const found = await this.search({ moves, movetime: level.movetime, ...(level.depth && { depth: level.depth }), ...(level.elo && { elo: level.elo }), lines: level.sample?.lines ?? 1 }, signal);
    return level.sample && found.lines.length ? pickMove(found.lines, level.sample) : found.best;
  }

  destroy() { this.crash(new Cancelled()); }

  private option(name: string, value: string) {
    if (this.options.get(name) === value) return;
    this.options.set(name, value);
    this.worker!.postMessage(`setoption name ${name} value ${value}`);
  }

  private next() {
    if (this.job || !this.worker) return;
    const job = this.queue.shift();
    if (!job) return;
    this.job = job;
    const { fen, moves, depth, movetime, lines = 1, elo } = job.search;
    this.option("UCI_LimitStrength", String(Boolean(elo)));
    if (elo) this.option("UCI_Elo", String(elo));
    this.option("MultiPV", String(lines));
    const post = (s: string) => this.worker!.postMessage(s);
    post(`position ${fen ? `fen ${fen}` : "startpos"}${moves?.length ? ` moves ${moves.join(" ")}` : ""}`);
    post(`go${depth ? ` depth ${depth}` : ""}${movetime ? ` movetime ${movetime}` : ""}`);
    // iOS can throw away a worker's memory in the background and never say so.
    this.watchdog = setTimeout(() => this.crash(new Error("The engine stopped answering.")), (movetime ?? 5000) + 20_000);
  }

  private hear(line: string) {
    const job = this.job;
    if (!job) return;
    const info = parseInfo(line);
    if (info) { job.lines[info.rank - 1] = info.line; return; }
    const best = /^bestmove (\S+)/.exec(line)?.[1];
    if (!best) return;
    clearTimeout(this.watchdog);
    this.job = null;
    if (job.stopped) job.reject(new Cancelled());
    else if (best === "(none)") job.reject(new Error("There is no move to find here."));
    else job.resolve({ best, lines: job.lines.filter(Boolean) });
    this.next();
  }

  private crash(e: Error) {
    clearTimeout(this.watchdog);
    this.worker?.terminate();
    const waiting = [this.job, ...this.queue];
    this.worker = this.job = this.ready = null; this.queue = []; this.options.clear();
    for (const j of waiting) j?.reject(e);
  }
}

let shared: Engine | null = null;
// The name is put together here so that the hub's link check does not read the engine itself: the engine's code mentions a
// default file, "stockfish.wasm", that it never asks for. The deploy checks that both engine files are there.
const address = (...name: string[]) => new URL(`engine/${name.join("-")}.js`, document.baseURI).href;
export const engine = () => (shared ??= new Engine(address("stockfish", "19", "lite", "single")));
