// The Worst Sentence in a Code Review — a make.fun one-liner entry.
// One fixed string, written verbatim to entry.txt. Nothing is random,
// nothing depends on the clock or the environment, so every run
// produces the same file byte for byte.
import { join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a reviewer approving a diff they stopped reading.
const LINE =
  "Approved — I stopped reading after the third nested ternary, like everyone else will.";

// The bounty wants a single line of 1–180 characters. Refuse anything
// else before the program touches the filesystem.
function validateLine(candidate) {
  const length = candidate.length;
  if (length === 0 || length > 180) {
    throw new Error(`expected a line of 1-180 characters, got ${length}`);
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("expected a single line with no line breaks");
  }
  if (candidate.trim() !== candidate) {
    throw new Error("expected no leading or trailing whitespace");
  }
}

validateLine(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
