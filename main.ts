// Twelve months of buttons and Canadian quarters, itemised in the fare-box
// ledger, come due: Gus asked for change all year, so change is what he
// gets — not coins, but one empty seat sailing past him at 8:04.
// Finisher check: 174 characters, one sentence; stdout matches entry.txt byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "For a year, Gus, you fed my fare box buttons and Canadian quarters and complained I never gave change, so today I finally did: one whole empty seat, rolling past you at 8:04.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

console.log(line);
