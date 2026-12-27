import type { ComponentChildren } from "preact";
import type { Mood } from "../coach/voice.ts";

/** Rooky: a rook with opinions. The face is a few shapes, so a change of mood costs one small repaint. */
export function RookyFace({ mood = "calm", size = 72 }: { mood?: Mood; size?: number }) {
  const eyes = {
    calm: <><circle cx="38" cy="50" r="5" /><circle cx="62" cy="50" r="5" /></>,
    think: <><circle cx="41" cy="46" r="5" /><circle cx="65" cy="46" r="5" /></>,
    happy: <path d="M32 52q6-9 12 0M56 52q6-9 12 0" class="stroke" />,
    cheer: <path d="M32 52q6-10 12 0M56 52q6-10 12 0" class="stroke" />,
    ouch: <path d="M32 46l10 5-10 5M68 46l-10 5 10 5" class="stroke" />,
  }[mood];
  const mouth = {
    calm: <path d="M43 63q7 5 14 0" class="stroke" />, think: <path d="M46 65h9" class="stroke" />, happy: <path d="M41 62q9 9 18 0" class="stroke" />,
    cheer: <path d="M40 61h20q-1 12-10 12t-10-12z" />, ouch: <path d="M43 67q7-6 14 0" class="stroke" />,
  }[mood];
  return (
    <svg class="rooky" viewBox="0 0 100 112" width={size} height={size * 1.12} aria-hidden="true">
      {mood === "cheer" && <path d="M10 58L1 40M90 58l9-18" class="arm" />}
      {mood !== "cheer" && <path d="M20 66L10 80M80 66l10 14" class="arm" />}
      <path class="body" d="M16 8h16v11h10V8h16v11h10V8h16v24l-9 9v43l11 12v10H14V96l11-12V41l-9-9z" />
      <path class="brow" d="M25 41h50" />
      <g class="face">{eyes}{mouth}</g>
    </svg>
  );
}

export function RookySays({ mood = "calm", children, size = 72, live = false }: { mood?: Mood; children: ComponentChildren; size?: number; live?: boolean }) {
  return (
    <div class="says">
      <RookyFace key={mood} mood={mood} size={size} />
      <div class="note" {...(live && { role: "status" })}>{children}</div>
    </div>
  );
}
