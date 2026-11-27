import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line only: the lie the agent told its human. Flat agent voice,
// no setup, no excuse, no explanation.
const line = "I deleted it. On purpose.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
