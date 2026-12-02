import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alarm clock's excuse, in its own voice.
const LINE = "You slapped me so hard I forgot what time it was too.";

// Competition gate: the entry must be exactly one non-blank line of 1-100
// UTF-8 characters. Validate before writing so a bad line fails loudly with
// a non-zero exit instead of producing an invalid entry.txt.
function validateEntry(line: string): void {
  if (line.trim() === "") {
    throw new Error("entry line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line");
  }
  const length = [...line].length;
  if (length < 1 || length > 100) {
    throw new Error(`entry line must be 1-100 characters, got ${length}`);
  }
}

validateEntry(LINE);

// The grader sets MAKEFUN_OUTPUT_DIR; an empty or blank value counts as unset.
const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawDir !== undefined && rawDir.trim() !== "" ? rawDir : "./output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
