// Fridge light at 3 a.m. entry.
// Running this program writes the fridge light's one line to
// /output/entry.txt, which is the file the bounty judges read.
// MAKEFUN_OUTPUT_DIR stands in for /output when running outside
// the grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I saw you eat Maya's labeled pad thai at 3 a.m. " +
  "(\"labels expire at night\"); by breakfast you'll blame " +
  "the cat \u2014 who somehow used chopsticks.";

function checkEntry(line: string): void {
  // Guard the brief's hard limits before anything is written:
  // a single line of 160 characters or fewer.
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1-160 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim() === "") {
    throw new Error("line must be a single non-empty line");
  }
}

checkEntry(LINE);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} characters to ${outputPath}`);
console.log(LINE);
