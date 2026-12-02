// Sell Ice to a Penguin in One Line: a single pitch line selling ice to
// a penguin. The joke snaps the setup: the penguin already stands on free
// ice, so the sale is pure status, a hand-polished glacier cube with a
// certificate, a story, and bragging rights for the whole colony. It
// sidesteps the snow, cold and fish jokes on purpose, so the pitch
// stands on status and scarcity instead. Gate: UTF-8,
// 1 to 199 characters, one line. Verified this session: writes exactly
// 159 characters, byte-identical across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "Why settle for the free stuff under your feet when this hand-polished ",
  "glacier cube comes with a certificate, a story, and bragging rights ",
  "for the whole colony?",
];
const line = parts.join("");
const MAX = 199;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
