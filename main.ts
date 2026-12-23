// One-Line Cheeseburger Recipe entry.
// Writes a single recipe line (at most 160 characters) to /output/entry.txt.

import { mkdirSync } from "node:fs";
import { writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 160;
const OUTPUT_PATH = "/output/entry.txt";

// Classic fast-food build, in cooking order: toasted soft bun, a thin
// 45g beef patty seared 40 seconds a side and salted, American cheese
// melted on top, then pickles, diced onion, ketchup and mustard, with
// a one-minute steam-wrap so everything melds hot and melty.
const RECIPE =
  "Toast soft bun golden; sear 45g thin beef patty 40s/side, salt, melt American cheese on top, add 2 pickles, diced onion, ketchup, mustard; steam-wrap 1 min hot.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("recipe line is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`recipe line is ${text.length} chars, limit is ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("recipe must fit on one line");
  }
  for (const required of ["bun", "beef patty", "American cheese"]) {
    if (!text.includes(required)) {
      throw new Error(`recipe is missing: ${required}`);
    }
  }
}

function main(): void {
  validate(RECIPE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // No trailing newline: the line itself is exactly at the 160-char cap.
  writeFileSync(OUTPUT_PATH, RECIPE, "utf8");
  console.log(RECIPE);
  console.log(`chars: ${RECIPE.length}/${MAX_CHARS}`);
}

main();
