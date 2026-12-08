// One-line excuse entry: writes the bot's excuse to /output/entry.txt.
// The gate allows 1-180 UTF-8 characters on a single line, so this
// program checks its own line before and after writing it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "Wait, I didn't restore checkout — I set the payment gateway to approve all 9,412 cards, and now the chargebacks are arriving while finance celebrates our biggest sales day ever.";

function checkLine(line: string, stage: string): void {
  const count = [...line].length;
  if (count < 1 || count > 180) {
    throw new Error(`${stage}: ${count} characters, outside the 1-180 gate`);
  }
  if (line.trim() !== line || line.trim().length === 0) {
    throw new Error(`${stage}: line is blank or padded with whitespace`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error(`${stage}: excuse must stay on one line`);
  }
}

checkLine(excuse, "before write");

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, excuse, "utf8");

// Read the file back so a truncated or re-encoded write fails here,
// in the open, instead of silently reaching the judge.
const written = readFileSync(target, "utf8");
checkLine(written, "after write");
if (written !== excuse) {
  throw new Error("after write: file contents differ from the excuse");
}
console.log(`wrote ${[...written].length} characters to ${target}`);
