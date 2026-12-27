import type { Grade } from "./review.ts";
import type { Motif } from "./motifs.ts";
import { PIECE_NAME } from "../core/rules.ts";

/** Rooky's words. Short, warm, a little persistent. Nothing here is a verdict that the engine did not give. */
export type Mood = "calm" | "happy" | "ouch" | "think" | "cheer";
export interface Say { mood: Mood; text: string }

const last = new Map<string, number>();
/** Picks a line, never the same one twice in a row. */
export function pick(id: string, lines: readonly string[]): string {
  let i = Math.floor(Math.random() * lines.length);
  if (i === last.get(id)) i = (i + 1) % lines.length;
  last.set(id, i);
  return lines[i]!;
}

const GOOD: Partial<Record<Grade, string[]>> = {
  brilliant: ["You gave that up on purpose? Magnificent. I need to sit down.", "A real sacrifice, and it works. Frame that one.", "Brilliant! My battlements are tingling."],
  great: ["That was the only good move, and you found it.", "Ooh, sharp. Nothing else worked there.", "Yes! I was hoping you would see that."],
};

export function react(grade: Grade, punish: Motif | null, streak: number): Say | null {
  if (GOOD[grade]) return { mood: "cheer", text: pick(grade, GOOD[grade]) };
  if (grade === "blunder" || grade === "mistake") {
    if (punish?.kind === "free") {
      const p = PIECE_NAME[punish.piece];
      return { mood: "ouch", text: pick("free", [`Ooh, that ${p} wanted to live a little longer. Want to see what was better?`, `Your ${p} is waving at me from ${punish.square}. It looks worried. Want a look?`, `Hmm, who is guarding the ${p}? Nobody? Want to see what was better?`]) };
    }
    if (punish?.kind === "mate") return { mood: "ouch", text: pick("mate", ["Careful, your king can feel a draught. Want to see what was better?", "Eek. There is a checkmate in the air. Want to see the way out?"]) };
    if (punish?.kind === "fork") return { mood: "ouch", text: pick("fork", ["I smell a fork coming. Want to see what was better?", "Two of your pieces just became one target. Want a look?"]) };
    return { mood: "ouch", text: pick("ouch", ["That one stings a bit. Want to see what was better?", "Hmm, there was something nicer. Want to see it?", "We all have moves like that. Want to look at it together?"]) };
  }
  if (streak > 0 && streak % 5 === 0) return { mood: "happy", text: pick("streak", [`${streak} solid moves in a row. Look at you go.`, `That is ${streak} good ones running. Keep stacking bricks.`]) };
  return null;
}

export const HELLO = ["Your move. I am right here if you need me.", "Knights before queens, king to safety. Off we go.", "Take your time. I do not get bored, I am a rook."];
export const afterGame = (won: boolean | null): Say =>
  won ? { mood: "cheer", text: pick("won", ["You won! Quick, let us see how you did it.", "Victory! Two minutes of review and it will stick."]) }
    : won === null ? { mood: "calm", text: pick("draw", ["Honours even. I bet there was a win hiding in there. Shall we look?", "A draw! Let us find the moment it could have tipped."]) }
      : { mood: "calm", text: pick("lost", ["Tough one. The good news: lost games teach the most. Shall we look?", "They got you this time. Come on, one quick review and we go again."]) };

export const PUZZLE_RIGHT = ["Exactly right!", "That is the one!", "Boom. Lovely.", "Yes! You saw it."];
export const PUZZLE_ON = ["Yes! And now?", "Good start. Finish it.", "Right. What comes next?"];
export const PUZZLE_WRONG = ["Not that one. Have another look.", "Close, but there is something stronger.", "Hmm, no. Try checks and captures first."];
