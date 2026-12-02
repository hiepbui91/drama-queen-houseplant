// Drama Queen Houseplant — make.fun entry (program/v1).
// Writes exactly one line: a dramatic, funny complaint from a
// houseplant nobody has watered. The gate requires
// /output/entry.txt to be UTF-8 text of 1..140 characters, not
// only white space, so the line itself is kept well under the
// cap (including its trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My pick: a broken promise with a date on it gives the betrayal
// real stakes, "40% crisp" is the absurd precision that makes the
// doom funny, and the turn — the cactus, the one plant that never
// needs anything, quietly taking notes — lands the joke. One voice
// throughout: a plant keeping receipts. The line is 109 characters,
// 110 with its trailing newline, so it clears the 140-character
// gate with room to spare.
const LINE =
  "You promised me water on Monday. It is now Thursday, I am 40% crisp, and the cactus has started taking notes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
