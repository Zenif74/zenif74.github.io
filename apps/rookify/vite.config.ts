import { defineConfig } from "vitest/config";
import preact from "@preact/preset-vite";

// The one setting that decides the address:
//   /rookify/  (default)  https://zenif74.github.io/rookify/
//   /          BASE_PATH=/ npm run build, for a site of its own at the root
const base = process.env.BASE_PATH ?? "/rookify/";

export default defineConfig({
  base,
  // The hub's link check refuses addresses that start at the root, so the finished files point at each other relatively.
  experimental: { renderBuiltUrl: () => ({ relative: true }) },
  plugins: [preact(), {
    name: "relative-page",
    apply: "build",
    transformIndexHtml: { order: "post", handler: (html) => html.replaceAll(`="${base}assets/`, '="./assets/') },
  }],
  build: { target: ["es2022", "safari16"], assetsInlineLimit: 0, modulePreload: { polyfill: false } },
  test: { include: ["tests/**/*.test.ts"], testTimeout: 20_000 },
});
