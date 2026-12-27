import { Component, render, type ComponentChildren, type ComponentType } from "preact";
import { useEffect, useState } from "preact/hooks";
import { RookyFace } from "./ui/Rooky.tsx";
import { Icon } from "./ui/Icon.tsx";
import { setTheme, useTheme } from "./ui/theme.ts";
import { useRoute } from "./ui/router.ts";
import { Home } from "./pages/Home.tsx";
import "./style.css";

// Only the home screen is in the first download. The rest, PeerJS and the review code included, comes when it is opened.
const pages = {
  computer: () => import("./pages/Computer.tsx"), friend: () => import("./pages/Friend.tsx"), review: () => import("./pages/Review.tsx"),
  practice: () => import("./pages/Practice.tsx"), settings: () => import("./pages/Settings.tsx"),
} as const;
type Name = keyof typeof pages;

function Page({ name, arg }: { name: Name; arg: string | undefined }) {
  const [View, set] = useState<ComponentType<Record<string, unknown>> | null>(null), [failed, setFailed] = useState(false);
  useEffect(() => { pages[name]().then((m) => set(() => m.default as unknown as ComponentType<Record<string, unknown>>), () => setFailed(true)); }, []);
  if (failed) return <main class="setup"><h1>This page did not load</h1><p>Check your connection. If Rookify was updated while you had it open, a reload fixes it.</p><button type="button" onClick={() => location.reload()}>Reload</button></main>;
  return View ? <View code={arg} id={arg} /> : <main class="setup" aria-busy="true" />;
}

class Safe extends Component<{ children: ComponentChildren }, { broken: boolean }> {
  override state = { broken: false };
  override componentDidCatch() { this.setState({ broken: true }); }
  render() {
    return this.state.broken ? <main class="setup"><h1>Something broke on this page</h1><p>Your games are saved.</p><button type="button" onClick={() => { location.hash = "/"; location.reload(); }}>Start again</button></main> : this.props.children;
  }
}

function App() {
  const [name, arg] = useRoute(), known = name && Object.hasOwn(pages, name) ? (name as Name) : null, key = `${known} ${arg}`, { now } = useTheme();
  return (
    <>
      <header class="top">
        <a class="logo" href="#/" aria-label="Rookify, home"><RookyFace size={34} />Rookify</a>
        <button type="button" class="theme" onClick={() => setTheme(now === "dark" ? "light" : "dark")} aria-label={now === "dark" ? "Switch to light mode" : "Switch to dark mode"}><Icon name={now === "dark" ? "sun" : "moon"} size={22} /></button>
        <nav aria-label="Main">
          <a class="only-phone" href="#/" aria-current={known ? undefined : "page"}><Icon name="home" />Home</a>
          {([["computer", "Computer"], ["friend", "Friend"], ["practice", "Practice"], ["settings", "Settings"]] as const).map(([n, label]) => <a key={n} href={`#/${n}`} aria-current={known === n ? "page" : undefined}><Icon name={n} />{label}</a>)}
        </nav>
      </header>
      <Safe key={key}>{known ? <Page key={key} name={known} arg={arg} /> : <Home />}</Safe>
    </>
  );
}
render(<App />, document.getElementById("app")!);
