import { keys, load } from "../core/store.ts";
import type { RoomState } from "./protocol.ts";

export const KEEP = 7 * 86_400_000;
/** The newest unfinished friend game on this device, for the home screen. Apart from room.ts, so that PeerJS is not loaded for it. */
export function openRoom(): string | null {
  const all = [...keys("room:"), ...keys("seat:")].map((k) => ({ code: k.slice(5), ...load<{ at: number; state: RoomState | null }>(k, { at: 0, state: null }) }));
  return all.filter((r) => r.state?.moves.length && !r.state.result && Date.now() - r.at < KEEP).sort((a, b) => b.at - a.at)[0]?.code ?? null;
}
