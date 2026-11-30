// Mechanism:
// - The program is fully deterministic: the same constant is written on every run.
// - The entry is one line of plain UTF-8 text with no trailing newline in the file
//   itself (the gate counts the characters of the line, so no extra whitespace).
// - Before writing, the entry is checked against the gate: 1 to 180 characters,
//   and not only whitespace. If it ever failed that check, the program would
//   exit with an error instead of writing an invalid entry.

const ENTRY: string = "The build is still red at midnight because I told it to fail fast, and it took me literally — it failed before I finished typing the fix.";

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Gate guard: the entry must be UTF-8 text of 1 to 180 characters,
// not only whitespace, and a single line.
const length = [...ENTRY].length;
if (length < 1 || length > 180) {
  throw new Error(`Entry length ${length} is outside the 1-180 character gate.`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

// Write the entry exactly as-is, no trailing newline, UTF-8.
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`Wrote ${length} characters to ${OUTPUT_PATH}`);
