// One-Star Earth — "safe" (3/3)
// An alien visitor rates Earth one star out of five.
// The complaint: the room safe locked itself with the visitor's
// passport inside, and now needs a form signed by a manager
// who is on holiday, so the passport stays longer than the guest.
// The verdict is deadpan: no shouting, no exclamation, just one star.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here);
const rawOut = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
const outDir = resolve(rawOut);
const entry =
  "The room safe locked itself with my passport inside and now needs a form signed by a manager who is on holiday. One star; my passport is enjoying a longer stay than I am.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
