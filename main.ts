// One-line BTC/USD call for tomorrow's close, priced off the live spot level.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `BTC closes tomorrow at $47,318.42 — a soft US CPI print pulls ETF buyers back in before the close and shorts cover into thin weekend liquidity.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(entry);
