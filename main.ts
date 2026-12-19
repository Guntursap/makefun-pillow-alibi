import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Pillow's Alibi: One Funny Line — a single line, max 160 characters.
// The pillow pleads its case in court: it is not an alarm clock, the owner
// is the one who kept whispering "five more minutes" — four times — and
// the pillow merely provided the venue for the crime of being late.
const entry: string =
  "In my defense, Your Honor, I'm a pillow, not an alarm clock — he whispered 'five more minutes' four times; I just provided the venue.";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be exactly one line (no newline characters).");
  }
  if (line.trim() !== line || line.length === 0) {
    throw new Error("Entry must be non-empty with no leading/trailing whitespace.");
  }
  if (line.length > 160) {
    throw new Error(`Entry is ${line.length} characters; the limit is 160.`);
  }
  if (line.includes("  ")) {
    throw new Error("Entry must not contain double spaces.");
  }
  // The line must be the pillow's alibi: it has to name the pillow and
  // plead a defense for why its owner ended up late.
  const lower: string = line.toLowerCase();
  if (!lower.includes("pillow")) {
    throw new Error("Entry must mention the pillow.");
  }
  const alibiWords: string[] = ["defense", "innocent", "alibi", "your honor", "not my fault"];
  if (!alibiWords.some((word: string): boolean => lower.includes(word))) {
    throw new Error("Entry must read as an alibi / defense.");
  }
  // And it must actually explain the lateness — an alarm dodged, a snooze,
  // or the classic "five more minutes" — not just plead in the abstract.
  const lateWords: string[] = ["late", "alarm", "snooze", "five more minutes", "overslept"];
  if (!lateWords.some((word: string): boolean => lower.includes(word))) {
    throw new Error("Entry must explain why the owner was late.");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("Entry must end with sentence punctuation (. ! or ?).");
  }
}

validate(entry);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
console.log(`(${entry.length} characters)`);
