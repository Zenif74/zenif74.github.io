import { useEffect, useState } from "preact/hooks";
/** Addresses live after the "#", because a static host has no page to serve at /rookify/friend/ABC234. */
const read = () => location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map((s) => { try { return decodeURIComponent(s); } catch { return s; } });
export const go = (path: string) => { location.hash = `/${path}`; };
export function useRoute(): string[] {
  const [route, set] = useState(read);
  useEffect(() => {
    const on = () => { set(read()); scrollTo(0, 0); };
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  return route;
}
