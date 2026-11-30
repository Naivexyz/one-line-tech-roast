// One-Line Tech Roast — make.fun entry
// Writes a single roast line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: no input, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked the AI for one fact. It gave me three — all confident, none true.";

const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`Line must be 1-160 chars, got ${chars}`);
}
if (/\n|\r/.test(LINE) || LINE.trim().length === 0) {
  throw new Error("Line must be a single non-blank line");
}
if (LINE !== LINE.trim()) {
  throw new Error("Line must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
