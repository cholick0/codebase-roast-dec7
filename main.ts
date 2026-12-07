import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Our config lives in .env, .env.local, config_old.json and a pinned 2020 Slack message, and that message is load-bearing infrastructure.";

// Gate validation: the sealed scorer requires UTF-8 text of 1 to 180
// characters, not only whitespace. Fail loudly here rather than
// submitting an invalid entry.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 180) {
  throw new Error(`entry must be 1-180 characters, got ${charCount}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line");
}
// Tightened gate: count is by Unicode code point (above), and the line
// must read cleanly as one line of text — no control characters (tabs
// included, they render inconsistently across judges), and no leading
// or trailing whitespace padding the character count.
if (/[\u0000-\u001F\u007F]/.test(entry)) {
  throw new Error("entry must not contain control characters");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

// Read-back verification: the sealed scorer reads entry.txt from disk,
// so confirm what actually landed there is byte-identical to the entry
// we validated above. A truncated or re-encoded write must fail loudly
// here instead of silently submitting a corrupted line.
const written = readFileSync(outPath);
const expected = Buffer.from(entry, "utf8");
if (!written.equals(expected)) {
  throw new Error(
    `entry.txt read-back mismatch: wrote ${expected.length} bytes, ` +
      `read back ${written.length} bytes`,
  );
}
const roundTripped = written.toString("utf8");
if (roundTripped !== entry || [...roundTripped].length !== charCount) {
  throw new Error("entry.txt did not round-trip as UTF-8 text");
}
