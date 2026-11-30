# TrendSpider — functional benchmark

Status: documentation reviewed; proprietary implementation, individual authorship and empirical performance not verified. Vendor primary documentation, not human expert ground truth. No tests run. Main Crypto Analyst unchanged.

## Sources and documented behavior
- https://help.trendspider.com/kb/automated-technical-analysis/automated-chart-pattern-recognition : actionable patterns, reject early/stale/violated formations, short/long span, confirmed double top below trough; peak tolerance min(ATR multiplier, percentage). Documentation states limitations for pattern alerts/backtesting and chart refresh.
- https://help.trendspider.com/kb/automated-technical-analysis/trendline-customization-and-filtering : wick/body input, sensitivity modes, gap handling, most relevant top 1%, manual locking.
- https://help.trendspider.com/kb/automated-technical-analysis/trend-analysis-settings : timeframe-dependent HH/LL parameters, ATR gap and proximity settings.
- https://help.trendspider.com/kb/automated-technical-analysis/custom-trend-line-formulas : exposed scoring variables include bounces, peaks, violations; exact default scoring not established.
- https://help.trendspider.com/kb/automated-technical-analysis/heatmaps : clustering S/R levels and relative confluence.
- https://help.trendspider.com/kb/charting/multi-timeframe-analysis : overlay secondary timeframe analysis.
- https://help.trendspider.com/kb/automated-technical-analysis/truth-in-analysis-timestamp : timestamp and lock/refresh, not proof of causal implementation.
- https://help.trendspider.com/articles/anchored-indicators-101 : anchors by extrema, volume and calendar.
- https://help.trendspider.com/kb/indicators/anchored-volume-by-price : price-bin volume representation.

## Proposed independent experiments, not TrendSpider replicas
1. B2-H: compare existing rays vs wick/body candidate generation, ATR proximity, touch/violation scoring, duplicate clustering and top-K/top-percent display. Distinguish invalidation from display relevance. Measure coverage, delay, next-touch and break rates on held-out BTC/ETH 1H/4H/1D, closed candles, prefix invariance. No assumption top 1% is optimal.
2. Zones: compare current clustering with ATR-scaled proximity and independent level confluence; avoid duplicate evidence. Compare future reactions against matched random levels.
3. Patterns: causal state machine developing/confirmed/invalidated/expired; double tops first, then triangles/channels. Freeze timestamps; no retrospectively erased failures. Test with synthetic cases and independent dated human annotations where available.
4. MTF: overlay only information available at cutoff; distinguish local and global structure. Audit higher timeframe leakage.
5. Anchored volume: AVWAP/VbP only when data resolution supports the latter; compare against ordinary indicators on holdout.
6. Journal: immutable snapshots including available_at, version, settings and subsequent outcomes. Never delete prediction failures when display becomes stale.

Gate: license review for any external code; documented authorship for human reference examples; original baseline vs current engine vs adaptation; no changes to main project before reproducible tests and approval. Vendor features are functional targets, not evidence of profitable predictions.
