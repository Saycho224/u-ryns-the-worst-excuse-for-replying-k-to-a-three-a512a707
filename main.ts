// The Worst Excuse for Replying k to a Three-Paragraph Message.
// Writes the one-line excuse to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I converted your three paragraphs into the only currency my courage could afford, and the exchange rate came out to exactly one k.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check (RULES.txt): UTF-8 text, 1–280 characters, not only whitespace,
// one line only, no trailing newline.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 280 ||
  !ENTRY.trim() ||
  ENTRY.includes("\n")
) {
  throw new Error("entry fails the gate");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
