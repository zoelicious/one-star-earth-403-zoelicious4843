// One-Star Earth — "gravitasi"
// An alien visitor rates Earth one star out of five.
// The complaint: gravity runs non-stop, like a hotel facility
// that can never be switched off, and nobody apologises for the fall.
// A one-star review of a planet whose main amenity has no off switch.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here);
const rawOut = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
const outDir = resolve(rawOut);
const entry =
  "Gravity runs all day with no off switch, no pause button, and no one on staff to apologise for it. One star; I would like a refund for the fall.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
