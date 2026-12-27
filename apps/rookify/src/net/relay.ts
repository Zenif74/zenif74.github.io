import { schnorr, utils } from "@noble/secp256k1";

/**
 * A way for two browsers to talk when the network allows no direct connection. Messages travel as ordinary encrypted web
 * traffic (a WebSocket on port 443) through public Nostr relays, which pass "ephemeral" events on and do not store them.
 * Several relays, run by different people, carry every message, so one that is blocked or down does not matter.
 *
 * Relays see neither the room code nor the moves: the room's address is a hash of the code and the content is encrypted
 * with a key made from it.
 */
export const RELAYS = ["wss://relay.primal.net", "wss://nos.lol", "wss://relay.snort.social", "wss://relay.ditto.pub", "wss://bucket.coracle.social", "wss://relay.nostr.net"];
const KIND = 21064, RETRY = [1000, 3000, 8000, 20_000, 60_000];

const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
const text = new TextEncoder();
const sha = async (s: string) => new Uint8Array(await crypto.subtle.digest("SHA-256", text.encode(s)));
const pack = (b: Uint8Array) => btoa(String.fromCharCode(...b));
const unpack = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

interface Keys { topic: string; box: CryptoKey }
async function keysFor(code: string): Promise<Keys> {
  // Slow on purpose: a room code is short, and this makes trying them all expensive.
  const base = await crypto.subtle.importKey("raw", text.encode(code), "PBKDF2", false, ["deriveBits"]);
  const bits = hex(new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: text.encode("rookify room v1"), iterations: 100_000 }, base, 256)));
  return { topic: hex(await sha(`topic ${bits}`)).slice(0, 32), box: await crypto.subtle.importKey("raw", await sha(`box ${bits}`), "AES-GCM", false, ["encrypt", "decrypt"]) };
}

interface Line { url: string; ws: WebSocket | null; ready: boolean; tries: number; refused: boolean; timer?: ReturnType<typeof setTimeout> }

export class Relay {
  private lines: Line[];
  private keys: Promise<Keys>;
  private seen = new Set<string>();
  private secret = utils.randomSecretKey();
  private closed = false;
  private hear: (message: unknown) => void;
  private changed: () => void;
  /** For the probe: which relay delivered an event first, and why one refused. */
  onDelivery: ((url: string) => void) | null = null;
  onRefusal: ((url: string, why: string) => void) | null = null;

  constructor(code: string, urls: readonly string[], hear: (message: unknown) => void, changed: () => void) {
    this.keys = keysFor(code); this.hear = hear; this.changed = changed;
    this.lines = urls.map((url) => ({ url, ws: null, ready: false, tries: 0, refused: false }));
    for (const l of this.lines) this.connect(l);
  }

  /** At least one relay takes messages from us and brings us those of the other side. */
  get up() { return this.lines.some((l) => l.ready); }

  /** After a sleep, sockets can look open and be dead. */
  restart() { for (const l of this.lines) { l.tries = 0; l.refused = false; this.connect(l); } }

  close() { this.closed = true; for (const l of this.lines) { clearTimeout(l.timer); this.drop(l); } }

  async send(message: object): Promise<void> {
    const { topic, box } = await this.keys, iv = crypto.getRandomValues(new Uint8Array(12));
    const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, box, text.encode(JSON.stringify(message))));
    const pubkey = hex(schnorr.getPublicKey(this.secret)), created_at = Math.floor(Date.now() / 1000), tags = [["x", topic]], content = `${pack(iv)}.${pack(sealed)}`;
    const id = await sha(JSON.stringify([0, pubkey, created_at, KIND, tags, content]));
    const sig = hex(await schnorr.signAsync(id, this.secret));
    if (this.closed) return;
    this.seen.add(hex(id)); // Relays send our own events back to us.
    const event = JSON.stringify(["EVENT", { id: hex(id), pubkey, created_at, kind: KIND, tags, content, sig }]);
    for (const l of this.lines) if (l.ready) try { l.ws!.send(event); } catch { /* Its close event follows. */ }
  }

  private drop(l: Line) {
    const { ws } = l;
    l.ws = null; l.ready = false;
    if (ws) { ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null; try { ws.close(); } catch { /* already gone */ } }
  }
  private connect(l: Line) {
    clearTimeout(l.timer); this.drop(l);
    if (this.closed || l.refused) return;
    const lost = () => {
      if (l.ws !== ws) return;
      this.drop(l); this.changed();
      if (!this.closed) l.timer = setTimeout(() => this.connect(l), RETRY[Math.min(l.tries++, RETRY.length - 1)]);
    };
    let ws: WebSocket;
    try { ws = l.ws = new WebSocket(l.url); } catch { l.refused = true; return; }
    l.timer = setTimeout(() => { if (!l.ready) lost(); }, 12_000);
    ws.onopen = async () => { const { topic } = await this.keys; if (l.ws === ws && ws.readyState === 1) ws.send(JSON.stringify(["REQ", "room", { kinds: [KIND], "#x": [topic] }])); };
    ws.onclose = ws.onerror = lost;
    ws.onmessage = (e: MessageEvent<unknown>) => { void this.read(l, e.data, () => { if (l.ws === ws) { this.drop(l); this.changed(); } }); };
  }

  private async read(l: Line, data: unknown, refuse: () => void) {
    if (typeof data !== "string" || data.length > 100_000) return;
    let m: unknown;
    try { m = JSON.parse(data); } catch { return; }
    if (!Array.isArray(m)) return;
    // The subscription stands: the relay has finished with what it had stored, which for this kind is nothing.
    if (m[0] === "EOSE" && !l.ready) { clearTimeout(l.timer); l.ready = true; l.tries = 0; this.changed(); }
    // Some relays want a login or a payment. They are of no use here, so they are left alone. A rate limit passes.
    if ((m[0] === "OK" && m[2] === false && !/^(rate-limited|duplicate)/.test(String(m[3]))) || m[0] === "CLOSED") { this.onRefusal?.(l.url, String(m.at(-1))); l.refused = true; refuse(); }
    if (m[0] !== "EVENT") return;
    const { id, content } = (m[2] ?? {}) as { id?: unknown; content?: unknown };
    if (typeof id !== "string" || typeof content !== "string" || this.closed) return;
    this.onDelivery?.(l.url);
    if (this.seen.has(id)) return;
    this.seen.add(id);
    if (this.seen.size > 3000) this.seen = new Set([...this.seen].slice(-1000));
    try {
      const [iv, sealed] = content.split(".").map(unpack) as [Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>], { box } = await this.keys;
      const message: unknown = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv }, box, sealed)));
      if (!this.closed) this.hear(message);
    } catch { /* Not from someone with our code. */ }
  }
}
