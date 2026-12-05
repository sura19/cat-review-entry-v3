// One-Star Review, Written by the Cat — v3 entry program.
//
// Writes the house cat's one-star review of its owner's work-from-home
// setup to /output/entry.txt. Deterministic: the same fixed text on every
// run, no network, no randomness, no input files, Node 22 stdlib only.
//
// First draft (v3): the hairball line. The cat sabotages the owner's
// presentation, the owner presents it anyway, and the client asks for
// more — three beats, a concrete home-office detail (the presentation),
// and a closing line that lands the joke.
//
// REVISED after the first run (104 chars / 18 words confirmed): the
// program now enforces the competition gate itself before writing —
// UTF-8 text of 1 to 130 characters, not only white space — so a bad
// edit can never silently produce an invalid entry. A word-count guard
// (~20 words, per the brief) fails loudly instead of writing.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. I coughed a hairball onto his presentation. He presented it anyway. The client asked for more.";

// Gate check (competition.yaml ## The gate): 1–130 characters, not
// only white space. The brief also asks for roughly 20 words.
const chars = [...REVIEW].length;
const words = REVIEW.trim().split(/\s+/).length;
if (chars < 1 || chars > 130) {
  throw new Error(`entry is ${chars} characters, outside the 1–130 gate`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (words < 10 || words > 30) {
  throw new Error(`entry is ${words} words, outside the ~20-word brief`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
