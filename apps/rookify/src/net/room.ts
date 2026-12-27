import { Peer, util, type DataConnection, type PeerOptions } from "peerjs";
import type { Color } from "chess.js";
import { keys, load, randomId, remove, save } from "../core/store.ts";
import { other } from "../core/rules.ts";
import { apply, CODE_LETTERS, newRoom, readEnvelope, readToGuest, readToHost, type Action, type Envelope, type RoomState } from "./protocol.ts";
import { Relay, RELAYS } from "./relay.ts";
import { netConfig } from "./config.ts";
import { KEEP } from "./rooms.ts";

/**
 * A room between two browsers, over two paths at once. The direct path is a WebRTC data channel, for which PeerJS Cloud
 * makes the introduction. The relay path is encrypted web traffic through public relays, for networks that block the
 * first. The host answers on whichever path works, and a direct one is preferred as soon as it is there.
 *
 * The host keeps the true state in its own storage, so either side can refresh, sleep or lose Wi-Fi and pick up again.
 */
export type Link =
  | "starting"   // reaching the services that connect players
  | "waiting"    // host: the room is open and nobody is in it
  | "joining"    // guest: calling the host
  | "live"
  | "away"       // was live, the other side has gone quiet
  | "missing"    // guest: no such room is open right now
  | "blocked"    // the two found each other, a direct connection was refused, and no relay can be reached
  | "offline"    // neither the introduction service nor a relay can be reached
  | "full" | "unsupported" | "invalid";

export interface View { code: string; role: "host" | "guest"; me: Color | null; state: RoomState | null; link: Link }

interface HostRecord { state: RoomState; seat: string | null; token: string; at: number }
interface GuestRecord { seat: string; state: RoomState | null; at: number }

const peerId = (code: string) => `rookify-v1-${code}`;
const BEAT = 4000, PATIENCE = 20_000, HELLO = 12_000, GRACE = 6000;
/** How long without a word before a path counts as dead. Relays get fewer pings, to be polite to them. */
const QUIET = { direct: 13_000, relay: 34_000 }, RELAY_BEATS = 3;
type Path = "direct" | "relay";
const hostKey = (code: string) => `room:${code}`, guestKey = (code: string) => `seat:${code}`;

export function createRoom(host: Color): string {
  for (const k of [...keys("room:"), ...keys("seat:")]) if (Date.now() - load<{ at: number }>(k, { at: 0 }).at > KEEP) remove(k);
  const code = randomId(6, CODE_LETTERS);
  save(hostKey(code), { state: newRoom(code, host), seat: null, token: randomId(16), at: Date.now() } satisfies HostRecord);
  return code;
}

/** One tab per seat: a second tab in the same browser must not fight the first for the host's address. */
async function holdHostSeat(code: string): Promise<(() => void) | null> {
  if (!navigator.locks) return () => {};
  const take = () => new Promise<(() => void) | null>((resolve) => {
    void navigator.locks.request(`rookify-${code}`, { ifAvailable: true }, (lock) => {
      if (!lock) return resolve(null);
      return new Promise<void>((release) => resolve(release));
    }).catch(() => resolve(() => {}));
  });
  // After a refresh the old page can hold on for a moment.
  for (let i = 0; i < 4; i++) { const release = await take(); if (release) return release; await new Promise((r) => setTimeout(r, 250)); }
  return null;
}

export async function enterRoom(code: string, show: (v: View) => void): Promise<Room> {
  const mine = load<HostRecord | null>(hostKey(code), null), release = mine && (await holdHostSeat(code));
  const room = mine && release ? new HostRoom(code, show, mine, release) : new GuestRoom(code, show);
  room.open();
  return room;
}

export abstract class Room {
  protected peer: Peer | null = null;
  protected conn: DataConnection | null = null;
  protected relay: Relay | null = null;
  protected heard = { direct: 0, relay: 0 };
  protected closed = false;
  /** How the attempt at a direct connection is going. */
  protected direct: "trying" | "ready" | "missing" | "blocked" | "offline" | "unsupported" = "trying";
  protected ended: "full" | "invalid" | null = null;
  private since = Date.now();
  private painted = "";
  private tries = 0;
  private beats = 0;
  private ticked = Date.now();
  private again: ReturnType<typeof setTimeout> | undefined;
  private beat: ReturnType<typeof setInterval> | undefined;
  private attempt = 0;
  private wake = () => { if (document.visibilityState === "visible") this.woke(); };
  readonly code: string;
  private show: (v: View) => void;
  constructor(code: string, show: (v: View) => void) { this.code = code; this.show = show; }

  protected abstract readonly role: "host" | "guest";
  protected abstract view(): Pick<View, "me" | "state">;
  protected abstract hear(data: unknown, conn: DataConnection): void;
  protected abstract hearRelay(e: Envelope): void;
  protected abstract identity(): { id: string | undefined; token: string | undefined };
  protected abstract opened(): void;
  protected abstract wrap(m: object): Envelope | null;
  protected abstract greet(path: Path): void;
  protected abstract ping(): object;
  abstract act(action: Action): void;

  open() {
    this.beat = setInterval(() => this.tick(), BEAT);
    document.addEventListener("visibilitychange", this.wake);
    addEventListener("online", this.wake);
    addEventListener("pageshow", this.wake);
    this.paint();
    void this.dial();
    void netConfig().then(({ relays: own }) => {
      const relays = own ?? RELAYS;
      if (this.closed || !relays.length) return;
      this.relay = new Relay(this.code, relays, (m) => { const e = readEnvelope(m); if (e && !this.closed && !this.ended) this.hearRelay(e); }, () => { if (this.relay?.up && !this.path()) this.greet("relay"); this.paint(); });
    });
  }
  close() {
    this.closed = true;
    clearTimeout(this.again); clearInterval(this.beat);
    document.removeEventListener("visibilitychange", this.wake);
    removeEventListener("online", this.wake);
    removeEventListener("pageshow", this.wake);
    this.peer?.destroy(); this.relay?.close();
  }
  /** The player pressed "Try again". */
  retry() { this.tries = 0; this.since = Date.now(); this.relay?.restart(); void this.dial(); }

  /** The path that works right now, if any. */
  protected path(): Path | null {
    const now = Date.now();
    if (this.conn?.open && now - this.heard.direct < QUIET.direct) return "direct";
    return this.relay?.up && now - this.heard.relay < QUIET.relay ? "relay" : null;
  }

  private link(): Link {
    if (this.ended) return this.ended;
    if (this.path()) return "live";
    const waited = Date.now() - this.since, relay = this.relay?.up;
    if (!relay && this.direct !== "ready" && this.direct !== "missing") {
      // The relays get a moment to answer before anything is called broken.
      if (waited < GRACE) return "starting";
      if (this.direct !== "trying") return this.direct;
      return this.known() ? "away" : waited < PATIENCE ? "starting" : "offline";
    }
    if (this.known()) return waited < GRACE ? "starting" : "away";
    if (this.role === "host") return "waiting";
    // The host may be on a relay only, so a room is not called missing before the relay has had time to ask.
    if (waited < HELLO || this.direct === "trying") return "joining";
    return this.direct === "blocked" ? "blocked" : "missing";
  }
  /** The other player has been here before. */
  protected abstract known(): boolean;

  protected paint(always = true) {
    if (this.closed) return;
    const link = this.link();
    if (!always && link === this.painted) return;
    this.painted = link;
    this.show({ code: this.code, role: this.role, link, ...this.view() });
  }
  protected met(path: Path) { this.heard[path] = Date.now(); if (path === "direct") { this.tries = 0; } }

  protected async dial() {
    clearTimeout(this.again);
    const attempt = ++this.attempt;
    this.peer?.destroy(); this.peer = null; this.conn = null;
    if (!util.supports.data) { this.direct = "unsupported"; return this.paint(); }
    const { peerServer, iceServers } = await netConfig();
    if (this.closed || this.ended || attempt !== this.attempt) return;
    const { id, token } = this.identity();
    const options: PeerOptions = {
      debug: 0, ...(token && { token }), ...(peerServer ?? {}),
      config: { ...util.defaultConfig, iceServers: [...util.defaultConfig.iceServers, ...iceServers] },
    };
    const peer = (this.peer = id ? new Peer(id, options) : new Peer(options));
    const current = () => !this.closed && this.peer === peer;
    peer.on("open", () => { if (current()) this.opened(); });
    peer.on("connection", (c) => { if (current()) this.called(c); });
    peer.on("disconnected", () => {
      // Only the introduction service went away. A running game does not need it, the next reconnect does.
      if (current() && !peer.destroyed) setTimeout(() => { if (current() && peer.disconnected && !peer.destroyed) peer.reconnect(); }, 2500);
    });
    peer.on("error", (e) => { if (current()) this.failed(e.type); });
    // Some networks swallow the request without an answer, so silence counts as a failure too.
    setTimeout(() => { if (current() && !peer.open && !this.conn?.open) this.failed("network"); }, PATIENCE);
  }

  protected failed(type: string) {
    if (this.conn?.open) return;
    // The host's address is still held by its old connection for a moment after a refresh.
    this.direct = type === "browser-incompatible" ? "unsupported" : type === "peer-unavailable" ? "missing" : type === "unavailable-id" ? "trying" : type === "webrtc" ? "blocked" : "offline";
    this.paint();
    if (this.direct !== "unsupported") this.later();
  }
  /** Tries again after 2, 3, 5, 8 … and at most 20 seconds. While a relay carries the game there is no hurry. */
  protected later() {
    clearTimeout(this.again);
    if (this.closed || this.ended) return;
    const wait = Math.min(20_000, 2000 * 1.6 ** this.tries++);
    this.again = setTimeout(() => { if (this.path() === "relay") this.later(); else void this.dial(); }, wait);
  }

  protected called(_c: DataConnection) { /* Guests do not take calls. */ }

  protected listen(conn: DataConnection) {
    let open = false;
    const failed = () => { if (!open && !this.closed && !this.conn?.open && conn.peerConnection) { this.direct = "blocked"; this.unreachable(conn); this.paint(); } };
    const timer = setTimeout(failed, PATIENCE);
    conn.on("open", () => { open = true; this.direct = "ready"; clearTimeout(timer); });
    conn.on("iceStateChanged", (s) => { if (s === "failed") { if (open) this.lost(conn); else { clearTimeout(timer); failed(); } } });
    conn.on("data", (d) => { if (this.closed || this.ended) return; if (conn === this.conn) this.met("direct"); this.hear(d, conn); });
    conn.on("close", () => { clearTimeout(timer); this.lost(conn); });
    conn.on("error", () => { if (open) this.lost(conn); });
  }
  /** Both sides are there, and no direct path between them exists. */
  protected unreachable(_conn: DataConnection) { /* The host waits for the next call. */ }

  protected lost(conn: DataConnection) {
    if (this.closed || conn !== this.conn) return;
    this.conn = null; this.heard.direct = 0;
    conn.close();
    this.greet("relay");
    this.paint();
    if (this.role === "guest" || !this.peer?.open) this.later();
  }

  private woke() {
    // A page that slept has old clocks, and its sockets can look open and be dead.
    const slept = Date.now() - this.ticked > BEAT * 3;
    if (slept) { this.relay?.restart(); this.heard.relay = 0; if (this.conn?.open) this.heard.direct = Date.now() - QUIET.direct + BEAT; }
    this.ticked = Date.now();
    if (this.conn?.open) this.send(this.ping(), "direct");
    else if (!this.path() && !this.ended) { this.tries = 0; this.since = Date.now(); if (!this.peer?.open || this.role === "guest") void this.dial(); }
    this.paint();
  }
  private tick() {
    if (this.ended) return;
    if (Date.now() - this.ticked > BEAT * 3) this.woke();
    this.ticked = Date.now();
    if (this.conn && this.conn.open && Date.now() - this.heard.direct > QUIET.direct) this.lost(this.conn);
    else if (this.conn?.open) this.send(this.ping(), "direct");
    const path = this.path();
    if (path === "relay" && ++this.beats % RELAY_BEATS === 0) this.send(this.ping(), "relay");
    if (!path) this.greet("relay");
    this.beatOn();
    this.paint(false);
  }
  /** What else a role does on each beat. */
  protected beatOn() { /* nothing by default */ }

  protected send(message: object, path = this.path()) {
    if (path === "direct") { try { if (this.conn?.open) void this.conn.send(message); } catch { /* The heartbeat will notice. */ } return; }
    const e = path === "relay" && this.relay?.up ? this.wrap(message) : null;
    if (e) void this.relay!.send(e);
  }
}

class HostRoom extends Room {
  protected readonly role = "host";
  private record: HostRecord;
  private release: () => void;
  private sid: string | null = null;
  private seq = 0;
  private ack = 0;
  constructor(code: string, show: (v: View) => void, record: HostRecord, release: () => void) { super(code, show); this.record = record; this.release = release; }
  protected view() { return { me: this.record.state.host, state: this.record.state }; }
  protected known() { return this.record.seat !== null; }
  protected identity() { return { id: peerId(this.code), token: this.record.token }; }
  protected opened() { this.direct = "ready"; this.paint(); }
  protected greet() { /* The guest greets, the host answers. */ }
  protected ping() { return { t: "ping", seq: this.seq }; }
  protected wrap(m: object): Envelope | null { return this.sid ? { r: "h", to: this.sid, m } : null; }

  protected override called(conn: DataConnection) { this.listen(conn); }
  protected hear(data: unknown, conn: DataConnection) {
    const m = readToHost(data);
    if (m?.t === "hello") {
      if (!this.seated(m.seat)) { void conn.send({ t: "full" }); setTimeout(() => conn.close(), 1000); return; }
      const old = this.conn;
      this.conn = conn;
      if (old && old !== conn) old.close();
      this.met("direct");
      this.share("direct");
    } else if (m && conn === this.conn) this.answer(m, "direct");
  }
  protected hearRelay(e: Envelope) {
    if (e.r !== "g") return;
    const m = readToHost(e.m);
    if (!m) return;
    if (!this.seated(e.seat)) { if (m.t === "hello") void this.relay?.send({ r: "h", to: e.sid, m: { t: "full" } }); return; }
    this.sid = e.sid;
    this.met("relay");
    if (m.t === "hello") this.share("relay"); else this.answer(m, "relay");
  }
  /** The first guest takes the second seat, and from then on only they fit it. */
  private seated(seat: string) {
    if (this.record.seat === null) this.keep({ seat });
    return this.record.seat === seat;
  }
  private answer(m: { t: "do"; n: number; action: Action } | { t: "ping"; seq: number }, path: Path) {
    if (m.t === "ping") { if (m.seq !== this.seq) this.share(path); else this.paint(false); return; }
    // The same request can come twice. It is answered twice and played once.
    if (m.n !== this.ack) {
      const next = apply(this.record.state, other(this.record.state.host), m.action);
      if (next) this.keep({ state: next });
      this.ack = m.n;
    }
    // A refused request gets the true state too, which puts the guest's board right.
    this.share(path);
  }
  act(action: Action) {
    const next = apply(this.record.state, this.record.state.host, action);
    if (next) { this.keep({ state: next }); this.share(); }
  }
  private keep(change: Partial<HostRecord>) { this.record = { ...this.record, ...change, at: Date.now() }; save(hostKey(this.code), this.record); }
  private share(path?: Path) {
    // From the clock, so that it still rises after a refresh.
    this.seq = Math.max(Date.now(), this.seq + 1);
    this.send({ t: "state", seq: this.seq, ack: this.ack, state: this.record.state }, path);
    this.paint();
  }
  override close() { super.close(); this.release(); }
}

class GuestRoom extends Room {
  protected readonly role = "guest";
  private record: GuestRecord;
  private sid = randomId(16);
  private seq = 0;
  /** A request that the host has not confirmed yet. It is sent again until it is. */
  private pending: { n: number; action: Action } | null = null;
  constructor(code: string, show: (v: View) => void) { super(code, show); this.record = load<GuestRecord | null>(guestKey(code), null) ?? { seat: randomId(16), state: null, at: Date.now() }; }
  protected known() { return this.record.state !== null; }
  /** The player's own move shows at once. The host's answer confirms it or takes it back. */
  protected view() {
    const { state } = this.record, a = this.pending?.action;
    if (!state) return { me: null, state };
    const me = other(state.host), next = a?.t === "move" ? apply(state, me, a) : null;
    return { me, state: next ? { ...next, result: state.result } : state };
  }
  protected identity() { return { id: undefined, token: undefined }; }
  protected wrap(m: object): Envelope { return { r: "g", sid: this.sid, seat: this.record.seat, m }; }
  protected ping() { return { t: "ping", seq: this.seq }; }
  protected greet(path: Path) { this.send({ t: "hello", seat: this.record.seat }, path); }
  protected override beatOn() { if (this.pending) this.send({ t: "do", ...this.pending }); }
  protected opened() {
    this.paint();
    const conn = (this.conn = this.peer!.connect(peerId(this.code), { reliable: true, serialization: "json" }));
    conn.on("open", () => { this.met("direct"); void conn.send({ t: "hello", seat: this.record.seat }); });
    this.listen(conn);
  }
  protected override unreachable(conn: DataConnection) { this.conn = null; conn.close(); this.later(); }
  protected hear(data: unknown) { this.take(data); }
  protected hearRelay(e: Envelope) { if (e.r === "h" && e.to === this.sid) { this.met("relay"); this.take(e.m); } }
  private take(data: unknown) {
    const m = readToGuest(data);
    if (!m) { if ((data as { t?: unknown } | null)?.t === "state") this.end("invalid"); return; }
    if (m.t === "full") return this.end("full");
    if (m.t === "ping") { if (m.seq > this.seq) this.greet(this.path() ?? "relay"); return this.paint(false); }
    // Relays can deliver out of order: an older state is no news.
    if (m.state.code !== this.code || m.seq <= this.seq) return;
    this.seq = m.seq;
    if (this.pending && m.ack === this.pending.n) this.pending = null;
    this.record = { ...this.record, state: m.state, at: Date.now() };
    save(guestKey(this.code), this.record);
    this.paint();
  }
  private end(why: "full" | "invalid") { this.ended = why; this.paint(); this.peer?.destroy(); this.relay?.close(); }
  act(action: Action) {
    if (this.record.state && this.path() && !this.pending) {
      this.pending = { n: Math.floor(Math.random() * 1e15) + 1, action };
      this.send({ t: "do", ...this.pending });
    }
    this.paint();
  }
}
