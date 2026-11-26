// The Printer Apology — deterministic one-liner entry.
//
// The program writes exactly one apology note, written as if by an office
// printer to the people who use it, to $OUTPUT_DIR/entry.txt (or
// /output/entry.txt when OUTPUT_DIR is unset). No randomness, no clock, no
// network, no input: the same bytes every run.
//
// The apology plays on three things every office worker recognises: the
// printer eating a report and jamming mid-print, the cheap paper it is fed,
// and the staples it keeps swallowing. The printer speaks in the first
// person — "Sorry I ate your report" — so it reads as a genuine apology
// from the machine, not a complaint about it. The punch lands at the end:
// the staples, the smallest indignity, are what finally got to it. The
// "page 39" detail is deliberate: a jam on the last page hurts more than
// a jam on the first, and every office worker knows it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APOLOGY =
  "Sorry I ate your report and jammed on page 39. The cheap paper tasted like regret, and honestly, so did the staples.";

// Gate enforced before writing: UTF-8 text, 1–120 characters, not only
// whitespace, a single line.
if (APOLOGY.length < 1 || APOLOGY.length > 120) {
  throw new Error(`apology must be 1-120 characters, got ${APOLOGY.length}`);
}
if (APOLOGY.trim().length === 0) {
  throw new Error("apology must not be only whitespace");
}
if (APOLOGY.includes("\n")) {
  throw new Error("apology must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), APOLOGY, "utf8");
