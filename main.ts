// gravititasi — #403 One-Star Earth (Akun Utama)
// Entry: a one-star review of Earth, written by a visiting alien.
// Writes the entry text to MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic, no network.
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) { throw new Error("MAKEFUN_OUTPUT_DIR is not set"); }
mkdirSync(outDir, { recursive: true });
const entry = "Gravity runs all day with no off switch, no pause button, and no one on staff to apologise for it. One star; I would like a refund for the fall.";
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log("wrote entry.txt (" + entry.length + " chars) from " + here);
