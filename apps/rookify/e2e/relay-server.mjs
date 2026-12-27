// A tiny Nostr relay for the tests: passes events on to matching subscriptions and stores nothing.
import { WebSocketServer } from "ws";
const subs = new Map(), server = new WebSocketServer({ host: "127.0.0.1", port: Number(process.argv[2] ?? 9011) });
server.on("connection", (ws) => {
  ws.on("message", (raw) => {
    const m = JSON.parse(String(raw));
    if (m[0] === "REQ") { subs.set(ws, { id: m[1], ...m[2] }); ws.send(JSON.stringify(["EOSE", m[1]])); }
    if (m[0] === "EVENT") {
      ws.send(JSON.stringify(["OK", m[1].id, true, ""]));
      for (const [to, s] of subs) if (s.kinds.includes(m[1].kind) && m[1].tags.some((t) => t[0] === "x" && s["#x"].includes(t[1]))) to.send(JSON.stringify(["EVENT", s.id, m[1]]));
    }
  });
  ws.on("close", () => subs.delete(ws));
});
