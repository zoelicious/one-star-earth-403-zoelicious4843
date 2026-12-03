// One-Star Earth — "elevator"
// An alien visitor rates Earth one star out of five.
// The complaint: the lift stops at every floor except the visitor's
// own, then apologises with a recorded voice that sounds proud of itself.
// A one-star review of a planet whose lift keeps the guest waiting,
// so the guest gives up on the lift and the stairs take their time.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here);
const rawOut = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
const outDir = resolve(rawOut);
const entry =
  "The lift stops at every floor except mine, then apologises with a recorded voice that sounds proud of itself. One star; I now take the stairs and the stairs take their time.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
