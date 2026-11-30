# Raw OHLCV daily directional-change pilot — 2026-11-30

Executed on actual archive CSV values, not SVG approximations. Source: https://github.com/mestoness/btc-eth-candles-history/tree/9ca04178df06ce649f00779a49e11094fe5b1c70 (third-party Bybit USDT-M perpetual archive; no independent provider verification). Common period 2022-01-01 through 2025-12-04 UTC (actual last available row; the script used an exclusive 2026-01-01 cutoff), daily bars. Checked numeric OHLC, order and continuous timestamps. No parameter tuning, independent holdout or manual ground truth. Fixed 1/2/4% thresholds carried over from prior pilot; all evaluated. B2-A geometric rule reproduced from src/analysis/b2-causal-swing-engine.js at Crypto-Analyst dfe17f9e7e799cf2affe6870be0c5894b836c7e2 (blob 2a6134f481ed7037831b6877c9acd21a757f124f): two left and right candles, strict inequalities, rightmost equal-price plateau. Does NOT execute production B1 admission or B2-B. Also compare same rule on closes, to separate price input effects. DC is an independent streaming adaptation of published threshold reversal concept; no terminal pivot forced, initial trend established on first crossing, earliest equal-price extreme retained. Source vs confirmation index retained. Prefix replay re-runs every prefix and compares emitted events against final output filtered by confirmation index.

```json
{
  "BTCUSDT": {
    "blob": "23de24d2530ec17b546528107d6cc09406bfee9b",
    "rows": 1434,
    "start": "2022-01-01T00:00:00.000Z",
    "end": "2025-12-04T00:00:00.000Z",
    "metrics": {
      "B2A_rule_OHLC_2x2": {
        "events": 391,
        "medianLag": 2,
        "lagP90": 2,
        "sameDirectionAdjacent": 80,
        "prefixViolations": 0,
        "prefixChecks": 1434,
        "eventsByYear": {
          "2022": 100,
          "2023": 106,
          "2024": 91,
          "2025": 94
        }
      },
      "B2A_rule_close_2x2": {
        "events": 415,
        "medianLag": 2,
        "lagP90": 2,
        "sameDirectionAdjacent": 56,
        "prefixViolations": 0,
        "prefixChecks": 1434,
        "eventsByYear": {
          "2022": 102,
          "2023": 112,
          "2024": 97,
          "2025": 104
        }
      },
      "DC0.01": {
        "events": 461,
        "medianLag": 1,
        "lagP90": 2,
        "sameDirectionAdjacent": 0,
        "prefixViolations": 0,
        "prefixChecks": 1434,
        "eventsByYear": {
          "2022": 123,
          "2023": 108,
          "2024": 126,
          "2025": 104
        }
      },
      "DC0.02": {
        "events": 308,
        "medianLag": 1,
        "lagP90": 3,
        "sameDirectionAdjacent": 0,
        "prefixViolations": 0,
        "prefixChecks": 1434,
        "eventsByYear": {
          "2022": 97,
          "2023": 64,
          "2024": 80,
          "2025": 67
        }
      },
      "DC0.04": {
        "events": 158,
        "medianLag": 3,
        "lagP90": 6,
        "sameDirectionAdjacent": 0,
        "prefixViolations": 0,
        "prefixChecks": 1434,
        "eventsByYear": {
          "2022": 49,
          "2023": 32,
          "2024": 46,
          "2025": 31
        }
      }
    }
  },
  "ETHUSDT": {
    "blob": "f3b0bfa1fa36611c9bf93ade8d0b4c06958fd125",
    "rows": 1434,
    "start": "2022-01-01T00:00:00.000Z",
    "end": "2025-12-04T00:00:00.000Z",
    "metrics": {
      "B2A_rule_OHLC_2x2": {
        "events": 395,
        "medianLag": 2,
        "lagP90": 2,
        "sameDirectionAdjacent": 75,
        "prefixViolations": 0,
        "prefixChecks": 1434,
        "eventsByYear": {
          "2022": 100,
          "2023": 106,
          "2024": 96,
          "2025": 93
        }
      },
      "B2A_rule_close_2x2": {
        "events": 413,
        "medianLag": 2,
        "lagP90": 2,
        "sameDirectionAdjacent": 56,
        "prefixViolations": 0,
        "prefixChecks": 1434,
        "eventsByYear": {
          "2022": 98,
          "2023": 105,
          "2024": 108,
          "2025": 102
        }
      },
      "DC0.01": {
        "events": 530,
        "medianLag": 1,
        "lagP90": 2,
        "sameDirectionAdjacent": 0,
        "prefixViolations": 0,
        "prefixChecks": 1434,
        "eventsByYear": {
          "2022": 146,
          "2023": 118,
          "2024": 138,
          "2025": 128
        }
      },
      "DC0.02": {
        "events": 396,
        "medianLag": 1,
        "lagP90": 3,
        "sameDirectionAdjacent": 0,
        "prefixViolations": 0,
        "prefixChecks": 1434,
        "eventsByYear": {
          "2022": 119,
          "2023": 80,
          "2024": 101,
          "2025": 96
        }
      },
      "DC0.04": {
        "events": 214,
        "medianLag": 2,
        "lagP90": 4,
        "sameDirectionAdjacent": 0,
        "prefixViolations": 0,
        "prefixChecks": 1434,
        "eventsByYear": {
          "2022": 68,
          "2023": 41,
          "2024": 52,
          "2025": 53
        }
      }
    }
  }
}
```

Interpretation: counts, delay and alternation describe behavior, not precision. DC alternation is inherent. Close-based DC and high/low-based pivots target different extrema, so neither should be called correct from these results. Daily-only single-provider data; no 1H/4H, no human labels, no performance claim. Full original B2-A/B2-B contract benchmark and independent annotation remain required. No production changes.
