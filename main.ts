import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "Sorry I'm late—I got stuck behind a toddler doing three miles an hour in a toy car, and honking felt illegal.";

// Gate guard: the sealed scorer accepts only 1–200 non-whitespace characters.
const charCount = [...line].length;
if (charCount < 1 || charCount > 200 || line.trim().length === 0) {
  throw new Error(`entry line violates the 1-200 character gate (${charCount})`);
}

const configuredDir =
  process.env.MAKEFUN_OUTPUT_DIR?.trim() ||
  process.env.OUTPUT_DIR?.trim() ||
  "/output";
const outputDir = resolve(configuredDir);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
