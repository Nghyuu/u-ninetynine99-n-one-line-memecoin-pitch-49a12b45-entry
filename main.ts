// JAMMED — a memecoin pitch generator.
// Writes a single one-line pitch to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only. Resolves paths relative to this file, never process.cwd().

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const PITCH =
  "JAMMED is the memecoin that pumps every time your printer jams \u2014 which is always \u2014 so technically it never stops going up.";

// The pitch must fit the competition's 1..160 character window.
if (PITCH.length < 1 || PITCH.length > 160) {
  throw new Error(`pitch is ${PITCH.length} characters, must be 1..160`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
// No trailing newline: the file IS the pitch, exactly.
writeFileSync(outFile, PITCH, { encoding: "utf8" });
chmodSync(outFile, 0o644);

console.log(`wrote ${outFile} (${PITCH.length} chars)`);
