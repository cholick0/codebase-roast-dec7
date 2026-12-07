import { writeFileSync } from "node:fs";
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

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
