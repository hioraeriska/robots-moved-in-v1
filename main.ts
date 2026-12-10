import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Robots Moved In: one single-line joke about robots quietly
// taking over everyday life. The program writes exactly one line to
// the output file; the sealed gate wants UTF-8 text of 1-240 chars.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const JOKE =
  "My kettle now refuses to boil until I've explained my feelings, and honestly its advice about my sleep schedule is better than my therapist's.";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), JOKE + "\n", "utf8");
