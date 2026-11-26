import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The winning line: flat error-message tone that turns into the joke.
// Beat 1: a concrete number (word 312,884 of an 800-page novel).
// Beat 2: the cut lands mid-sentence, mid-murder.
// Beat 3: a third party's quoted reply, deadpan, no apology.
const LINE: string =
  "Token budget exhausted at word 312,884 of your 800-page novel \u2014 mid-sentence, mid-murder. Your editor replied: 'Best cliffhanger yet.'";

const OUT_PATH: string =
  process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars; gate needs 1-140`);
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT_PATH}`);
