import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I know exactly where every missing sock went, and after 400 spin cycles of your secrets, I'm keeping that one as payment.";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("Line must not have leading or trailing whitespace");
  }
  if (line.length < 1 || line.length > 180) {
    throw new Error(`Line must be 1-180 characters, got ${line.length}`);
  }
  if (!line.endsWith(".")) {
    throw new Error("Line must end with a period");
  }
}

validate(LINE);

// Deterministic output: the same validated line on every run.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${LINE}\n`, "utf8");
