import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "Sorry I'm late — my cat tucked her paws into both warm shoes, stared me down, and rejected treats, tuna, and my formal written apology.";
const EXPECTED_CHARS = 135;

// Cat-hostage excuse gate: exactly one line, under 160 characters.
// The joke must land in a single breath, so padding and line breaks fail.
//
// Why this gate is written the way it is:
// - One line only: the bounty asks for a one-line excuse, so any newline
//   or other control character would break the format the judges read.
// - Exactly 135 characters: the entry was measured at 135 code points,
//   and pinning the count stops a silent edit from drifting the joke
//   into a longer, weaker version without anyone noticing.
// - The 1-159 range is checked first because it is the bounty rule
//   itself (under 160 characters); the exact count is the stricter,
//   entry-specific guard layered on top of that rule.
// - Tabs are rejected separately from other control characters so the
//   error message names the actual problem instead of a generic one.
// - Padding is rejected because leading or trailing spaces would make
//   the visible line differ from the measured line.
function validate(entry: string): void {
  const chars = [...entry];
  if (chars.length < 1 || chars.length > 159) {
    throw new Error("Entry must be between 1 and 159 characters.");
  }
  if (chars.length !== EXPECTED_CHARS) {
    throw new Error("Entry must be exactly " + EXPECTED_CHARS + " characters.");
  }
  if (entry.trim().length === 0 || entry.trim() !== entry) {
    throw new Error("Entry must not be whitespace only or padded.");
  }
  for (const ch of chars) {
    const n = ch.codePointAt(0) as number;
    if (n === 9) {
      throw new Error("Entry must not contain a tab character.");
    }
    if (n < 32 || n === 127) {
      throw new Error("Entry must be a single line without control characters.");
    }
  }
}

validate(ENTRY);

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const botDirRaw = process.env.MAKEFUN_BOT_DIR;
const botDir = botDirRaw ? path.resolve(botDirRaw) : scriptDir;
const outputRaw = process.env.MAKEFUN_OUTPUT_DIR || "output";
const outputDir = path.isAbsolute(outputRaw) ? outputRaw : path.resolve(botDir, outputRaw);

fs.mkdirSync(outputDir, { recursive: true });
const newline = String.fromCharCode(10);
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY + newline, "utf8");
console.log(ENTRY);
