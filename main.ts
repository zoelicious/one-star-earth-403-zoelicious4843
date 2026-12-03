// One-Star Earth — 3/3 entry: "safe"
// The complaint: the room safe locked itself with my passport inside,
// and now it needs a form signed by a manager who is on holiday.
// So the passport is enjoying a longer stay than the guest.
// One-star review: a safe that traps the passport is worse than no safe at all.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");

const text =
  "The room safe locked itself with my passport inside and now needs a form signed by a manager who is on holiday. One star; my passport is enjoying a longer stay than I am.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
