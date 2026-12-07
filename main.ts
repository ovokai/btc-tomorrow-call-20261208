// BTC Tomorrow: Sharpest Price Call Wins
// make.fun competition u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94
//
// This program writes tomorrow's BTC price call to <OUT_DIR>/entry.txt.
// It uses only the Node standard library and makes no network calls: the
// call below is grounded in live prices cross-checked on 2026-12-07 16:47 UTC
// (CoinGecko $47,479, +1.70% 24h; Coinbase $47,482.96; Kraken last $47,484.80,
// 24h low $45,846.10, 24h high $48,736.60) and in that day's market news:
// BTC bounced 16-19% off its $40,844 weekend low after OpenAI and Anthropic
// clarified on Saturday that the quantum-encryption scare poses no immediate
// threat, with the move driven by short-covering into an extremely oversold
// tape (14-day RSI below 20).

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step 1: resolve the output directory. The grader sets MAKEFUN_OUTPUT_DIR
// (its sandbox mounts /output there); locally we fall back to ./output.
const OUT_DIR: string =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");

// Step 2: the call itself — one committed direction, one price path, one
// named catalyst for the next 24 hours, one exact invalidation level.
// Direction: UP — the oversold rebound extends toward $50,000.
// Catalyst: continued short-covering after the OpenAI/Anthropic weekend
// clarification defused the quantum-encryption panic.
// Invalidation: a break below $45,800, just under the $45,846 24-hour low
// printed by Kraken at build time — a concrete, checkable price level.
const CALL: string =
  "Tomorrow BTC extends its oversold rebound from $47,500 toward $50,000 " +
  "as short-covering continues after OpenAI and Anthropic's weekend " +
  "clarification that the quantum-encryption scare poses no immediate " +
  "threat to Bitcoin. The call is dead on a break below $45,800, just " +
  "under the $45,846 24-hour low.";

// Step 3: keep the entry inside the gate — UTF-8 text, 1 to 400 characters.
const text: string = CALL.trim();
if (text.length < 1 || text.length > 400) {
  throw new Error(`entry.txt must be 1-400 characters, got ${text.length}`);
}

// Step 4: create the output directory (recursive) and clear only its
// contents — never remove or chmod the directory itself, which the grader
// owns and mounts read-write for us.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Step 5: write the call and make the file world-readable (0644).
const outPath: string = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, text, "utf8");
chmodSync(outPath, 0o644);

console.log(`Wrote ${text.length} characters to ${outPath}`);
console.log(text);
