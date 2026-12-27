import { expect, test, type Browser } from "@playwright/test";
import { expectMoves, tapMove, usePrivatePeerServer, watch } from "./helpers.ts";

async function twoPlayers(browser: Browser) {
  const open = async () => { const c = await browser.newContext({ viewport: { width: 1180, height: 820 } }), p = await c.newPage(); await usePrivatePeerServer(p); return p; };
  const host = await open(), guest = await open(), bad = [...watch(host), ...watch(guest)];
  await host.goto("./#/friend");
  await host.getByRole("button", { name: "Open a room" }).click();
  const link = await host.getByLabel("Link to this room").inputValue(), code = link.split("/").at(-1)!;
  expect(code).toMatch(/^[A-Z2-9]{6}$/);
  await expect(host.getByText("Waiting for your friend")).toBeVisible();
  return { host, guest, link, code, bad, open };
}

test("two players: join by code, play, refresh both sides, finish, rematch", async ({ browser }) => {
  const { host, guest, code, open, bad } = await twoPlayers(browser);
  await guest.goto("./#/friend");
  await guest.getByLabel("Got a code").fill(code.toLowerCase());
  await guest.getByRole("button", { name: "Join room" }).click();
  for (const p of [host, guest]) await expect(p.getByText("here", { exact: true })).toBeVisible({ timeout: 20_000 });

  await tapMove(guest, "e7e5", true); // Black may not start.
  await tapMove(host, "f2f3"); await expectMoves(guest, 1); await expectMoves(host, 1);
  await tapMove(guest, "e7e5", true); await expectMoves(host, 2);

  await guest.reload();
  await expect(guest.getByText("here", { exact: true })).toBeVisible({ timeout: 25_000 }); await expectMoves(guest, 2);
  await host.reload();
  await expect(host.getByText("here", { exact: true })).toBeVisible({ timeout: 40_000 }); await expectMoves(host, 2);

  const third = await open();
  await third.goto(`./#/friend/${code}`);
  await expect(third.getByText("Someone else already has the second seat")).toBeVisible({ timeout: 20_000 });
  await expect(guest.getByText("here", { exact: true })).toBeVisible();

  await tapMove(host, "g2g4"); await expectMoves(guest, 3);
  await tapMove(guest, "d8h4", true);
  await expect(host.getByText("You lose by checkmate")).toBeVisible(); await expect(guest.getByText("You win by checkmate")).toBeVisible();
  await expect(guest.getByRole("heading", { name: "Best move" })).toBeVisible({ timeout: 30_000 });
  await guest.getByRole("button", { name: "Offer rematch" }).click();
  await host.getByRole("button", { name: "Accept rematch" }).click();
  await expectMoves(host, 0); await expectMoves(guest, 0);
  await tapMove(guest, "e2e4"); await expectMoves(host, 1); // Colours are swapped.
  expect(bad).toEqual([]);
});

test("the host leaves for good: the guest hears it, and the game is there when the host returns", async ({ browser }) => {
  const { host, guest, link } = await twoPlayers(browser);
  await guest.goto(link);
  await expect(guest.getByText("here", { exact: true })).toBeVisible({ timeout: 20_000 });
  await tapMove(host, "e2e4"); await expectMoves(guest, 1);
  await host.goto("about:blank");
  await expect(guest.getByText("The connection dropped.")).toBeVisible({ timeout: 30_000 });
  await host.goto("./"); await host.getByRole("link", { name: /Back to your friend/ }).click();
  await expect(guest.getByText("here", { exact: true })).toBeVisible({ timeout: 30_000 }); await expectMoves(host, 1);
});

test("a second tab in the host's own browser joins as the guest", async ({ browser }) => {
  const { host, link } = await twoPlayers(browser);
  const tab = await host.context().newPage(); await usePrivatePeerServer(tab); await tab.goto(link);
  for (const p of [host, tab]) await expect(p.getByText("here", { exact: true })).toBeVisible({ timeout: 20_000 });
  await tapMove(host, "e2e4"); await expectMoves(tab, 1);
});

test("a network that forbids direct connections gets a clear message", async ({ browser }) => {
  const { guest, link } = await twoPlayers(browser);
  // Only relays allowed and none given: what a strict firewall leaves over.
  await guest.addInitScript(() => {
    const Real = RTCPeerConnection;
    window.RTCPeerConnection = class extends Real { constructor(c?: RTCConfiguration) { super({ ...c, iceServers: [], iceTransportPolicy: "relay" }); } };
  });
  await guest.goto(link);
  await expect(guest.getByRole("heading", { name: "This network blocks direct games" })).toBeVisible({ timeout: 30_000 });
  await expect(guest.getByRole("link", { name: "add a relay server" })).toBeVisible();
});

test("a room nobody has open, and an introduction service out of reach", async ({ page }) => {
  await usePrivatePeerServer(page);
  await page.goto("./#/friend/ZZZ999");
  await expect(page.getByText("Nobody has room ZZZ999 open")).toBeVisible({ timeout: 20_000 });
  await usePrivatePeerServer(page, { peerServer: { host: "127.0.0.1", port: 9, path: "/", secure: false } });
  await page.goto("about:blank"); await page.goto("./#/friend/ZZZ999");
  await expect(page.getByText("We cannot reach the service that connects players")).toBeVisible({ timeout: 30_000 });
});
