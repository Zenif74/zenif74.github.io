import { expect, test } from "@playwright/test";
import { expectMoves, tapMove, watch } from "./helpers.ts";

test("home: the daily puzzle gives feedback, and the engine stays unloaded", async ({ page }) => {
  const bad = watch(page), urls: string[] = [];
  page.on("request", (r) => urls.push(r.url()));
  await page.goto("./");
  await expect(page.getByRole("heading", { name: "Puzzle of the day" })).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(urls.filter((u) => /stockfish|Friend|useReview/.test(u))).toEqual([]);
  await page.getByRole("button", { name: "Give me a hint" }).click();
  await expect(page.locator(".ls-mark-hint")).toHaveCount(1);
  await page.getByRole("button", { name: "Show the move" }).click();
  await expect(page.locator(".ls-arrow-good")).toHaveCount(1);
  expect(bad).toEqual([]);
});

test("a game against the computer: reply, refresh, take back, resign, review", async ({ page }) => {
  const bad = watch(page);
  await page.goto("./#/computer");
  await page.getByRole("button", { name: "Start game" }).click();
  await tapMove(page, "e2e5");
  await expectMoves(page, 0);
  await tapMove(page, "e2e4"); await expectMoves(page, 2);
  await page.reload(); await expectMoves(page, 2);
  await page.getByRole("button", { name: "Take back" }).click(); await expectMoves(page, 0);
  await tapMove(page, "a2a3"); await expectMoves(page, 2);
  await tapMove(page, "h2h3"); await expectMoves(page, 4);
  await page.getByRole("button", { name: "Resign" }).click();
  await page.getByRole("button", { name: "Yes, resign" }).click();
  await expect(page.getByText("You lose by resignation")).toBeVisible();
  for (const h of ["Best move", "Biggest blunder", "Missed tactic"]) await expect(page.getByRole("heading", { name: h })).toBeVisible({ timeout: 30_000 });
  await page.getByRole("link", { name: "Go through the game" }).click();
  await expect(page.getByText(/accuracy was \d+/)).toBeVisible();
  await page.getByRole("button", { name: "Show on the board" }).first().click();
  await expect(page.locator(".ls-arrow")).toHaveCount(1);
  await page.goto("./#/"); await expect(page.locator(".past li")).toHaveCount(1);
  expect(bad).toEqual([]);
});

test("the page keeps drawing while the engine thinks", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("rookify:level", '"2000"'));
  await page.goto("./#/computer");
  await page.getByRole("button", { name: "Start game" }).click();
  await tapMove(page, "e2e4"); await expectMoves(page, 2);
  await page.evaluate(() => {
    const w = window as unknown as { gap: number }; let last = performance.now(); w.gap = 0;
    const tick = () => { const n = performance.now(); w.gap = Math.max(w.gap, n - last); last = n; setTimeout(tick, 5); }; tick();
  });
  await tapMove(page, "d2d4");
  await expect(page.locator(".thinking")).toBeVisible();
  await expectMoves(page, 4);
  expect(await page.evaluate(() => (window as unknown as { gap: number }).gap)).toBeLessThan(150);
});

test("playable with reduced motion, as in Low Power Mode, and by keyboard", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/computer");
  await page.getByRole("button", { name: "Start game" }).click();
  await tapMove(page, "e2e4"); await expectMoves(page, 2);
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length)).toBe(0);
  await page.reload(); await expectMoves(page, 2);
  // The keys belong to the board only for someone who comes to it with Tab.
  for (let i = 0; i < 12 && !(await page.evaluate(() => document.activeElement?.closest(".board"))); i++) await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".ls-cursor")).toHaveCount(1);
});

test("the engine cannot be fetched: the page says so and can try again", async ({ page }) => {
  await page.route("**/engine/*.js", (r) => r.abort());
  await page.goto("./#/computer");
  await page.getByRole("button", { name: "Start game" }).click();
  await tapMove(page, "e2e4");
  await expect(page.getByText("The engine did not answer.")).toBeVisible();
  await page.unroute("**/engine/*.js");
  await page.getByRole("button", { name: "Try again" }).click();
  await expectMoves(page, 2);
});

test("practice opens with the player's own mistakes", async ({ page }) => {
  await page.addInitScript(() => {
    const fen = "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3";
    localStorage.setItem("rookify:mistakes", JSON.stringify([{ key: "allowed-mate", ply: 5, fen, best: "g7g6", accept: ["g7g6", "d8e7"], san: "Nf6", loss: 60, gameId: "x", at: 1 }]));
    localStorage.setItem("rookify:insight", JSON.stringify({ key: "allowed-mate", title: "Your king wants a check-up", text: "t", tip: "Look at every check.", games: 2, sure: true }));
  });
  await page.goto("./"); await expect(page.getByRole("heading", { name: "Your king wants a check-up" })).toBeVisible();
  await page.goto("./#/practice");
  await expect(page.getByText("where you played Nf6")).toBeVisible();
  await tapMove(page, "g8f6", true);
  await expect(page.getByText("where you played Nf6")).toBeHidden();
  await page.waitForTimeout(1000);
  await tapMove(page, "d8e7", true);
  await page.getByRole("button", { name: "Next puzzle" }).click();
  await expect(page.locator(".steps .done")).toHaveCount(1);
});

test("dark by default, and the choice of light survives a reload", async ({ page }) => {
  await page.goto("./");
  const html = page.locator("html"), background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await expect(html).toHaveAttribute("data-theme", "dark");
  const dark = await background();
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(html).toHaveAttribute("data-theme", "light");
  expect(await background()).not.toBe(dark);
  await page.reload(); await expect(html).toHaveAttribute("data-theme", "light");
  await page.goto("./#/settings"); await page.getByText("Match my device").click();
  await page.emulateMedia({ colorScheme: "dark" }); await expect(html).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" }); await expect(html).toHaveAttribute("data-theme", "light");
});
