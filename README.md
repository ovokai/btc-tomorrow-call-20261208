[![Competition](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/ovokai/btc-tomorrow-call-20261208/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/ovokai/btc-tomorrow-call-20261208/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

# BTC Tomorrow: Sharpest Price Call Wins

A small Node program (stdlib only, no network) that writes tomorrow's BTC
price call to `entry.txt`: one committed direction, one price path, one named
catalyst for the next 24 hours, and one exact invalidation level.

The call is grounded in live prices cross-checked on 2026-12-07 (CoinGecko
$47,479, Coinbase $47,483, Kraken $47,485 — all within ~$6) and that day's
market news: BTC bouncing 16–19% off its $40,844 weekend low after OpenAI
and Anthropic clarified the quantum-encryption scare poses no immediate
threat, the move driven by short-covering into an extremely oversold tape.

Run: `node main.ts` (Node 22+). Output goes to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(or `./output/entry.txt` locally).
