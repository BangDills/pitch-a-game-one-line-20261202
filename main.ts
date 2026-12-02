import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: name, genre and hook in one line a publisher can repeat at lunch.
const PITCH_LINE =
  "LAST CALL AT THE VOID BAR — a bartending puzzle game where each cocktail you pour bends one law of physics for the next customer.";
const MAX_LEN = 140;

if (PITCH_LINE.length < 1 || PITCH_LINE.length > MAX_LEN) {
  throw new Error(`Pitch must be 1..${MAX_LEN} characters, got ${PITCH_LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, PITCH_LINE, "utf8");
console.log(`${PITCH_LINE.length} chars -> ${outFile}`);
