// The Worst Sentence in a Code Review
// Writes a single code-review one-liner to /output/entry.txt.
// The line is a fixed string: the entry is the line itself, so the
// program is deterministic by construction — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Approved — I stopped reading after the third nested ternary, like everyone else will.";

// The bounty demands exactly one line of 1-180 characters. Validate the
// line structurally before touching the filesystem, so a bad string can
// never produce a bad entry: length in range, no line breaks, no stray
// leading/trailing whitespace.
function validateLine(line) {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`line must be 1-180 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line, no line breaks allowed");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
