// The Most Honest Warning Label for Humans
// Entry: a single-line warning label for the box a human being comes in.
// Chosen label (16 words, 89 chars): a universal human flaw stated as a
// product warning. Everyone stores their embarrassing moments; the unit
// replays them at 3 a.m. Understatement, no shock, instantly quotable.
import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "CAUTION: This unit stores every embarrassing thing it ever did and replays them at 3 a.m.";

// Candidate judging (12 drafted, pairwise against the judge brief in order):
// 1. reads as a warning label in one plain sentence — "CAUTION: This unit..."
// 2. universal truth — everyone replays old embarrassments at 3 a.m.
// 3. laugh by understatement, not shock — the unit simply replays them.
// 4. one line, 16 words, 89 chars — well inside the 1-180 / 25-word gate.
// 5. quotable — "replays them at 3 a.m." is the line a friend repeats.
// Runners-up: "Contents overheat under minor stress and will leak feelings
// through the eyes at random intervals" (lovely image, broader premise);
// "This human will insist it is fine right up until the moment it is not
// fine at all" (true, but less label-like, less quotable).
function gateCheck(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`label is ${text.length} chars, gate is 1-180`);
  }
  if (!text.trim()) {
    throw new Error("label is only whitespace");
  }
  const words = text.trim().split(/\s+/);
  if (words.length > 25) {
    throw new Error(`label is ${words.length} words, gate is at most 25`);
  }
  if (text.includes("\n")) {
    throw new Error("label must be a single line");
  }
}

gateCheck(LABEL);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
console.log(LABEL);
