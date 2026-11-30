# B2-H relevance experiment — 2026-11-30

Run https://github.com/rinatrakhimgulov-bit/Crypto-Analyst/actions/runs/46415982296, exact head 8e672ed05a7751cff83b1d8a6821d58fc77e928c, job 141838670843, report artifact 15376416631. All 37 existing engine tests and 7 selector assertions passed. Data: pinned third-party Bybit OHLCV archive mestoness/btc-eth-candles-history@9ca04178df06ce649f00779a49e11094fe5b1c70; BTC/ETH 1h, 4h, 1d; 400 bars per snapshot, stride 8; synthetic B1 wrapper.

| Series | Snapshots | Legacy selected | Legacy broken | Legacy current | New current | Recovered |
|---|---:|---:|---:|---:|---:|---:|
| BTC 1h | 6195 | 49519 | 21376 | 28143 | 47260 | 19117 |
| BTC 4h | 1512 | 12096 | 4838 | 7258 | 11669 | 4411 |
| BTC 1d | 211 | 1688 | 630 | 1058 | 1641 | 583 |
| ETH 1h | 5131 | 41042 | 17785 | 23257 | 39566 | 16309 |
| ETH 4h | 1246 | 9968 | 4051 | 5917 | 9610 | 3693 |
| ETH 1d | 166 | 1328 | 523 | 805 | 1277 | 472 |
| Total | 14461 | 115641 | 49203 | 66438 | 111023 | 44585 |

42.55% of legacy selected appearances were broken; current appearances increase 67.11%. 13691 of 14461 snapshots had a broken line in the old selection. No causal availability or active coverage regression assertions failed. One snapshot had zero current candidates. Counts are repeated appearances, not independent samples or forecast hit rates. Eligible states ACTIVE, THIRD_TOUCH_CONFIRMED, RECLAIMED. Same generator and legacy rank; cap applied after state eligibility. No claim of human relevance, trading utility, or independent ground truth.

Integration candidate 282c1bd6a7a383f13f51c6b3d5582987d0d73c35 in research/b2h-relevance-validation-2026-11-30 adds current_lines and explicit selection metadata, preserving legacy lines and all candidate histories. Live chart consumes new selection; panned chart preserves legacy projection, not a historically reconstructed selection. Reclaimed rays start their live segment at visible reclaim. Technical Vision decision unchanged. Browser, parity, integrated historical replay tests pending at recording. PR111 and main untouched.
