import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "LAST CALL AT THE VOID BAR — a bartending puzzle game where every drink you mix rewrites one law of physics for the next customer.";

if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`Pitch must be 1..140 characters, got ${PITCH.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(`${PITCH.length} chars -> ${join(outDir, "entry.txt")}`);
