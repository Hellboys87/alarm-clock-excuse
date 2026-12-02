import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alarm clock's excuse, in its own voice.
const LINE = "You slapped me so hard I forgot what time it was too.";

// The grader sets MAKEFUN_OUTPUT_DIR; an empty or blank value counts as unset.
const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawDir !== undefined && rawDir.trim() !== "" ? rawDir : "./output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
