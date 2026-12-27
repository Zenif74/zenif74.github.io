import { useEffect, useState } from "preact/hooks";
import { load, save } from "../core/store.ts";

export type Theme = "dark" | "light" | "auto";
// index.html applies the saved choice before the first paint. Both places treat dark as the default.
const device = matchMedia("(prefers-color-scheme: light)");
export const savedTheme = () => load<Theme>("theme", "dark");
const shown = (t: Theme): "dark" | "light" => (t === "auto" ? (device.matches ? "light" : "dark") : t === "light" ? "light" : "dark");
const watchers = new Set<() => void>();
function paint() {
  document.documentElement.dataset.theme = shown(savedTheme());
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--bg").trim());
  for (const w of watchers) w();
}
export function setTheme(t: Theme) { save("theme", t); paint(); }
device.addEventListener("change", paint);

export function useTheme(): { choice: Theme; now: "dark" | "light" } {
  const [, again] = useState(0);
  useEffect(() => { const w = () => again((n) => n + 1); watchers.add(w); return () => { watchers.delete(w); }; }, []);
  return { choice: savedTheme(), now: shown(savedTheme()) };
}
