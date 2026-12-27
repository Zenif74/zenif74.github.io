import type { Color } from "chess.js";
export type ColorChoice = Color | "any";
export function ColorPick({ value, onChange }: { value: ColorChoice; onChange: (c: ColorChoice) => void }) {
  return (
    <fieldset class="colors">
      <legend>Which side do you play?</legend>
      {([["w", "White"], ["any", "Surprise me"], ["b", "Black"]] as const).map(([v, name]) => (
        <label key={v}><input type="radio" name="color" checked={value === v} onChange={() => onChange(v)} /><i class={`swatch ${v}`} /><span>{name}</span></label>
      ))}
    </fieldset>
  );
}
