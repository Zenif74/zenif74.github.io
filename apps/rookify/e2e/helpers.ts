import { expect, type Page } from "@playwright/test";

/** Squares are found from the board's size, the way a finger does it. */
export async function tapMove(page: Page, move: string, black = false) {
  const box = (await page.locator(".ls-board").boundingBox())!;
  for (const sq of [move.slice(0, 2), move.slice(2, 4)]) {
    const f = sq.charCodeAt(0) - 97, r = Number(sq[1]) - 1, col = black ? 7 - f : f, row = black ? r : 7 - r;
    await page.mouse.click(box.x + ((col + 0.5) * box.width) / 8, box.y + ((row + 0.5) * box.height) / 8);
  }
}
export const sheet = (page: Page) => page.locator(".sheet .ply");
export async function expectMoves(page: Page, n: number) { await expect.poll(() => sheet(page).filter({ hasText: /\S/ }).count(), { timeout: 20_000 }).toBe(n); }

export async function usePrivatePeerServer(page: Page, extra: object = {}) {
  await page.route("**/config.json", (r) => r.fulfill({ json: { peerServer: { host: "127.0.0.1", port: 9010, path: "/peer", secure: false }, iceServers: [], relays: [], ...extra } }));
}
/** What a strict firewall leaves over: no direct connection between two browsers. */
export async function blockDirect(page: Page) {
  await page.addInitScript(() => {
    const Real = RTCPeerConnection;
    window.RTCPeerConnection = class extends Real { constructor(c?: RTCConfiguration) { super({ ...c, iceServers: [], iceTransportPolicy: "relay" }); } };
  });
}
/** Collects what must never happen on any page. */
export function watch(page: Page): string[] {
  const bad: string[] = [];
  page.on("pageerror", (e) => bad.push(String(e)));
  page.on("response", (r) => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`); });
  return bad;
}
