import { writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Our config lives in .env, .env.local, config_old.json and a pinned 2020 Slack message, and that message is load-bearing infrastructure.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
