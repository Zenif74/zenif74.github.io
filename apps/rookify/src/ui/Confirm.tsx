import { useState } from "preact/hooks";
/** A button that asks once more in place. No dialog, so nothing covers the board. */
export function Confirm({ label, sure, keep = "Keep playing", onYes, disabled }: { label: string; sure: string; keep?: string; onYes: () => void; disabled?: boolean }) {
  const [asking, ask] = useState(false);
  if (!asking) return <button type="button" class="plain" disabled={disabled} onClick={() => ask(true)}>{label}</button>;
  return <span class="confirm"><button type="button" class="danger" onClick={() => { ask(false); onYes(); }}>{sure}</button><button type="button" class="plain" onClick={() => ask(false)}>{keep}</button></span>;
}
