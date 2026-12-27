import { defineConfig } from "@playwright/test";

// Runs against the built site under its real base path, with a private PeerJS server: no test talks to PeerJS Cloud or public relays,
// except e2e/live.spec.ts, which runs only with LIVE=1.
const chromium = process.env.CHROMIUM_PATH;
export default defineConfig({
  testDir: "e2e", timeout: 60_000, fullyParallel: true, workers: 2, reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:4173/rookify/", viewport: { width: 1180, height: 820 }, hasTouch: true,
    launchOptions: { ...(chromium && { executablePath: chromium }), args: process.env.WK ? [] : ["--disable-features=WebRtcHideLocalIpsWithMdns"] },
  },
  webServer: [
    { command: "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort", url: "http://127.0.0.1:4173/rookify/", reuseExistingServer: true },
    { command: "npx peerjs --host 127.0.0.1 --port 9010 --path /peer", url: "http://127.0.0.1:9010/peer", reuseExistingServer: true },
    { command: "node e2e/relay-server.mjs 9011", port: 9011, reuseExistingServer: true },
  ],
});
