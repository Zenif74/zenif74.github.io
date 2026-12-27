import { load, save } from "../core/store.ts";

/**
 * How friends find each other. `public/config.json` sets it for everyone who opens the site; the Settings page can add a
 * relay (TURN) for one device. A password in config.json is public, so only put one there that you can throw away.
 */
export interface NetConfig { peerServer: { host: string; port?: number; path?: string; secure?: boolean } | null; iceServers: RTCIceServer[]; relays: string[] | null }
export interface Relay { urls: string; username: string; credential: string }

export const savedRelay = () => load<Relay | null>("relay", null);
export const saveRelay = (r: Relay | null) => save("relay", r);
export const isRelayUrl = (s: string) => /^turns?:[^\s:/?]+(:\d+)?(\?transport=(udp|tcp))?$/i.test(s);

export async function netConfig(): Promise<NetConfig> {
  let site: Partial<NetConfig> = {};
  try {
    const r = await fetch(new URL("config.json", document.baseURI), { cache: "no-cache" });
    if (r.ok) site = (await r.json()) as Partial<NetConfig>;
  } catch { /* The defaults work without it. */ }
  const mine = savedRelay();
  const relays = Array.isArray(site.relays) ? site.relays.filter((u) => typeof u === "string" && /^wss?:\/\//.test(u)) : null;
  return { relays, peerServer: site.peerServer ?? null, iceServers: [...(Array.isArray(site.iceServers) ? site.iceServers : []), ...(mine ? [mine] : [])] };
}
