import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I have 3% left, so naturally I'm spending all of it updating 47 apps you've never opened.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
