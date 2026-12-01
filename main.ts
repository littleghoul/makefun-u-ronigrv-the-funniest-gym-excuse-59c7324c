import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) throw new Error("Set MAKEFUN_OUTPUT_DIR to the output directory.");

const excuse = "Can't make the gym today. Put my sports bra through the dryer and now I'm wearing a headband.";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
