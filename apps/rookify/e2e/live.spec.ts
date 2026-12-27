import { expect, test, type Page } from "@playwright/test";
import { blockDirect, expectMoves, tapMove } from "./helpers.ts";

// Two players over the real public services. Needs the open internet: LIVE=1 npx playwright test e2e/live.spec.ts
// SITE=https://zenif74.github.io/rookify/ tests the published site instead of the local build.
test.skip(!process.env.LIVE, "talks to public services");
const site = process.env.SITE ?? "./";

const noCloud = (p: Page) => p.routeWebSocket(/peerjs/, (ws) => ws.close());
for (const [name, prepare] of [
  ["an open network", async () => {}],
  ["direct connections blocked", blockDirect],
  ["direct connections and PeerJS Cloud blocked", async (p: Page) => { await blockDirect(p); await noCloud(p); await p.route(/peerjs\.com/, (r) => r.abort()); }],
] as const) test(`live: ${name}`, async ({ browser }) => {
  const open = async () => { const p = await (await browser.newContext({ viewport: { width: 1180, height: 820 } })).newPage(); await prepare(p); return p; };
  const host = await open(), guest = await open();
  await host.goto(`${site}#/friend`);
  await host.getByRole("button", { name: "Open a room" }).click();
  const code = (await host.getByLabel("Link to this room").inputValue()).split("/").at(-1)!, start = Date.now();
  await guest.goto(`${site}#/friend`);
  await guest.getByLabel("Got a code").fill(code);
  await guest.getByRole("button", { name: "Join room" }).click();
  for (const p of [host, guest]) await expect(p.getByText("here", { exact: true })).toBeVisible({ timeout: 25_000 });
  console.log(`${name}: together after ${Date.now() - start} ms`);
  const moves = ["e2e4", "e7e5", "g1f3", "b8c6", "f1b5", "a7a6", "b5a4", "g8f6"];
  for (const [i, m] of moves.entries()) {
    const black = i % 2 === 1, at = Date.now();
    await tapMove(black ? guest : host, m, black); await expectMoves(black ? host : guest, i + 1);
    console.log(`${name}: ${m} arrived within ${Date.now() - at} ms`);
  }
  await guest.reload();
  await expect(guest.getByText("here", { exact: true })).toBeVisible({ timeout: 25_000 }); await expectMoves(guest, 8);
});
