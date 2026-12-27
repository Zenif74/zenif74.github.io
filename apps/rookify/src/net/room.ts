import { Peer, util, type DataConnection, type PeerOptions } from "peerjs";
import type { Color } from "chess.js";
import { keys, load, randomId, remove, save } from "../core/store.ts";
import { other } from "../core/rules.ts";
import { apply, CODE_LETTERS, newRoom, readToGuest, readToHost, type Action, type RoomState } from "./protocol.ts";
import { netConfig } from "./config.ts";
import { KEEP } from "./rooms.ts";

/**
 * A room between two browsers. PeerJS Cloud only introduces them; the game then runs over a direct WebRTC data channel.
 * The host keeps the true state in its own storage, so either side can refresh, sleep or lose Wi-Fi and pick up again.
 */
export type Link =
  | "starting"   // reaching the introduction service
  | "waiting"    // host: the room is open and nobody is in it
  | "joining"    // guest: calling the host
  | "live"
  | "away"       // was live, the other side has gone quiet
  | "missing"    // guest: no such room is open right now
  | "blocked"    // the two found each other, and the network refused a direct connection
  | "offline"    // the introduction service cannot be reached
  | "full" | "unsupported" | "invalid";

export interface View { code: string; role: "host" | "guest"; me: Color | null; state: RoomState | null; link: Link }

interface HostRecord { state: RoomState; seat: string | null; token: string; at: number }
interface GuestRecord { seat: string; state: RoomState | null; at: number }

const peerId = (code: string) => `rookify-v1-${code}`;
const BEAT = 4000, QUIET = 13_000, PATIENCE = 20_000;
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
  protected heard = 0;
  protected closed = false;
  protected link: Link = "starting";
  private tries = 0;
  private again: ReturnType<typeof setTimeout> | undefined;
  private beat: ReturnType<typeof setInterval> | undefined;
  private attempt = 0;
  private wake = () => { if (document.visibilityState === "visible") this.checkPulse(true); };
  readonly code: string;
  private show: (v: View) => void;
  constructor(code: string, show: (v: View) => void) { this.code = code; this.show = show; }

  protected abstract readonly role: "host" | "guest";
  protected abstract view(): Pick<View, "me" | "state">;
  protected abstract hear(data: unknown, conn: DataConnection): void;
  protected abstract identity(): { id: string | undefined; token: string | undefined };
  protected abstract opened(): void;
  protected abstract dropped(): void;
  abstract act(action: Action): void;

  open() {
    this.beat = setInterval(() => this.checkPulse(false), BEAT);
    document.addEventListener("visibilitychange", this.wake);
    addEventListener("online", this.wake);
    addEventListener("pageshow", this.wake);
    void this.dial();
  }
  close() {
    this.closed = true;
    clearTimeout(this.again); clearInterval(this.beat);
    document.removeEventListener("visibilitychange", this.wake);
    removeEventListener("online", this.wake);
    removeEventListener("pageshow", this.wake);
    this.peer?.destroy();
  }
  /** The player pressed "Try again". */
  retry() { this.tries = 0; this.set("starting"); void this.dial(); }

  protected set(link: Link) { this.link = link; this.paint(); }
  protected paint() { if (!this.closed) this.show({ code: this.code, role: this.role, link: this.link, ...this.view() }); }
  protected settled() { this.tries = 0; this.heard = Date.now(); }

  protected async dial() {
    clearTimeout(this.again);
    const attempt = ++this.attempt;
    this.peer?.destroy(); this.peer = null; this.conn = null;
    if (!util.supports.data) return this.set("unsupported");
    this.paint();
    const { peerServer, iceServers } = await netConfig();
    if (this.closed || attempt !== this.attempt) return;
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
    setTimeout(() => { if (current() && !peer.open && this.link !== "live") this.failed("network"); }, PATIENCE);
  }

  protected failed(type: string) {
    if (this.link === "live") return;
    if (type === "browser-incompatible") return this.set("unsupported");
    if (type === "peer-unavailable") this.set(this.view().state ? "away" : "missing");
    // The host's address is still held by its old connection for a moment after a refresh.
    else if (type === "unavailable-id") this.set("starting");
    else if (type === "webrtc") this.set("blocked");
    else this.set("offline");
    this.later();
  }
  /** Tries again after 2, 3, 5, 8 … and at most 20 seconds. */
  protected later() {
    clearTimeout(this.again);
    if (!this.closed) this.again = setTimeout(() => void this.dial(), Math.min(20_000, 2000 * 1.6 ** this.tries++));
  }

  protected called(_c: DataConnection) { /* Guests do not take calls. */ }

  protected listen(conn: DataConnection) {
    let open = false;
    const failed = () => { if (!open && !this.closed && this.link !== "live" && conn.peerConnection) this.unreachable(conn); };
    const timer = setTimeout(failed, PATIENCE);
    conn.on("open", () => { open = true; clearTimeout(timer); });
    conn.on("iceStateChanged", (s) => { if (s === "failed") { if (open) this.lost(conn); else { clearTimeout(timer); failed(); } } });
    conn.on("data", (d) => { if (this.closed) return; if (conn === this.conn) this.heard = Date.now(); this.hear(d, conn); });
    conn.on("close", () => { clearTimeout(timer); this.lost(conn); });
    conn.on("error", () => { if (open) this.lost(conn); });
  }
  /** Both sides are there, and no direct path between them exists. */
  protected unreachable(_conn: DataConnection) { this.set("blocked"); }

  protected lost(conn: DataConnection) {
    if (this.closed || conn !== this.conn) return;
    this.conn = null;
    conn.close();
    this.dropped();
  }
  private checkPulse(woke: boolean) {
    const { conn } = this;
    if (conn?.open) {
      // A page that slept has old clocks. Give the line one beat to prove that it is alive before giving it up.
      if (Date.now() - this.heard > QUIET) { if (woke) { this.heard = Date.now() - QUIET + BEAT; } else return this.lost(conn); }
      this.send({ t: "ping" });
    } else if (woke && !["live", "full", "invalid"].includes(this.link)) { this.tries = 0; if (!this.peer?.open || this.role === "guest") void this.dial(); }
  }
  protected send(message: object) { try { if (this.conn?.open) void this.conn.send(message); } catch { /* The heartbeat will notice. */ } }
}

class HostRoom extends Room {
  protected readonly role = "host";
  private record: HostRecord;
  private release: () => void;
  constructor(code: string, show: (v: View) => void, record: HostRecord, release: () => void) { super(code, show); this.record = record; this.release = release; }
  protected view() { return { me: this.record.state.host, state: this.record.state }; }
  protected identity() { return { id: peerId(this.code), token: this.record.token }; }
  protected opened() { this.settled(); if (this.link !== "live") this.set(this.record.seat ? "away" : "waiting"); }
  // The room stays open under the same address, and the guest calls again.
  protected dropped() { this.set("away"); if (!this.peer?.open) this.later(); }

  protected override called(conn: DataConnection) { this.listen(conn); }
  protected hear(data: unknown, conn: DataConnection) {
    const m = readToHost(data);
    if (!m) return;
    if (m.t === "hello") {
      if (this.record.seat && this.record.seat !== m.seat) { void conn.send({ t: "full" }); setTimeout(() => conn.close(), 1000); return; }
      const old = this.conn;
      this.conn = conn;
      if (old && old !== conn) old.close();
      this.settled();
      this.keep({ seat: m.seat });
      this.link = "live";
      this.share();
    } else if (m.t === "do" && conn === this.conn) {
      const next = apply(this.record.state, other(this.record.state.host), m.action);
      if (next) this.keep({ state: next });
      // A refused request gets the true state too, which puts the guest's board right.
      this.share();
    }
  }
  act(action: Action) {
    const next = apply(this.record.state, this.record.state.host, action);
    if (next) { this.keep({ state: next }); this.share(); }
  }
  private keep(change: Partial<HostRecord>) { this.record = { ...this.record, ...change, at: Date.now() }; save(hostKey(this.code), this.record); }
  private share() { this.send({ t: "state", state: this.record.state }); this.paint(); }
  override close() { super.close(); this.release(); }
}

class GuestRoom extends Room {
  protected readonly role = "guest";
  private record: GuestRecord;
  constructor(code: string, show: (v: View) => void) { super(code, show); this.record = load<GuestRecord | null>(guestKey(code), null) ?? { seat: randomId(16), state: null, at: Date.now() }; }
  protected view() { const { state } = this.record; return { me: state && other(state.host), state }; }
  protected identity() { return { id: undefined, token: undefined }; }
  protected opened() {
    if (!this.record.state) this.set("joining");
    const conn = (this.conn = this.peer!.connect(peerId(this.code), { reliable: true, serialization: "json" }));
    conn.on("open", () => { this.heard = Date.now(); void conn.send({ t: "hello", seat: this.record.seat }); });
    this.listen(conn);
  }
  protected override unreachable(conn: DataConnection) { this.conn = null; conn.close(); super.unreachable(conn); this.later(); }
  protected dropped() { if (this.link === "full" || this.link === "invalid") return; this.set(this.record.state ? "away" : "joining"); this.later(); }
  protected hear(data: unknown) {
    const m = readToGuest(data);
    if (!m) { if ((data as { t?: unknown } | null)?.t === "state") { this.set("invalid"); this.peer?.destroy(); } return; }
    if (m.t === "full") { this.set("full"); this.peer?.destroy(); }
    if (m.t !== "state" || m.state.code !== this.code) return;
    this.settled();
    this.record = { ...this.record, state: m.state, at: Date.now() };
    save(guestKey(this.code), this.record);
    this.set("live");
  }
  /** Shows the player's own move at once. The host's answer confirms it or takes it back. */
  act(action: Action) {
    const { state } = this.record;
    if (!state || this.link !== "live") return this.paint();
    this.send({ t: "do", action });
    const next = action.t === "move" ? apply(state, other(state.host), action) : null;
    if (next) this.record = { ...this.record, state: { ...next, result: state.result } };
    this.paint();
  }
}
