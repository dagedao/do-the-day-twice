// Dream shift already clocked in; this program just files the refusal.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(destination, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(destination, "entry.txt"));
console.log("Excuse delivered — dream-me has already done today once.");
