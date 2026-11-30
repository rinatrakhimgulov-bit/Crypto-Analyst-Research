# Directional Change pilot
Executed locally on Review_blind.html, 64 charts x 260 candles, BTC/ETH Bybit/Binance. Close approximated from SVG body geometry and rounded axis ticks; minimum body height introduces error. No sealed key used. Overlapping windows not independent. Baseline strict close extrema +/-5, not actual B2-A. DC uses running close extreme and fixed percentage reversal, no terminal unconfirmed pivot. Initial direction confirmed on first threshold crossing. No parameter tuning or holdout claim.

| Method | Events | Median per chart | Median confirmation delay | Empty charts | Prefix violations | Adjacent same-direction pairs |
|---|---:|---:|---:|---:|---:|---:|---:|
| fixed5 |2075|33|5|0|0|347|
| DC1% |3391|45.5|1|0|0|0|
| DC2% |1965|23.5|2|0|0|0|
| DC4% |951|10.5|3|1|0|0|

Prefix checks: 64*260*4=66560. Alternation is by construction, not accuracy. Delay conditional on detected events; methods detect different events. No predictive utility or human accuracy measured. No production changes. Next: raw OHLCV, actual B2-A comparator, ATR threshold frozen at leg start, venue/TF stratification and untouched holdout. Do not select 2% based on this pilot alone.