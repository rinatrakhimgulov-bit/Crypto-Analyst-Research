# Kernel, Dow and Wyckoff — research candidates

Sources inspected: Lo, Mamaysky, Wang, NBER 7613 (2000), https://www.nber.org/system/files/working_papers/w7613/w7613.pdf , section I, equations 1–8; StockCharts Dow Theory https://chartschool.stockcharts.com/table-of-contents/market-analysis/dow-theory ; Wyckoff tutorial https://chartschool.stockcharts.com/table-of-contents/market-analysis/wyckoff-analysis-articles/the-wyckoff-method-a-tutorial . The latter two are secondary educational summaries, individual article authorship/date not verified.

## Kernel regression
Normalized weighted price average: m(t)=sum(K((t-i)/h)*P_i)/sum(K((t-i)/h)). Bandwidth controls noise vs detail. Original paper uses nonparametric smoothing for pattern recognition. Proposed causal candidate (our adaptation, not original authors' claim): evaluate only observations available at cutoff; Gaussian kernel over trailing finite window; detect sign changes in slope only at confirmation; never backdate availability. Compare against original B2-A, EMA smoothing and fixed-window pivots. Pre-register development bandwidth grid, then freeze on untouched holdout. Measure pivot count, confirmation delay, prefix invariance, price displacement relative to actual OHLC and stability. Full paper pattern definitions still need extraction before claiming reproduction.

## Dow
Primary/secondary/short movements and peak/trough analysis. Proposed adaptation: separate local and broad structure at same cutoff; no conflation with original Dow's two-index confirmation. Compare nested causal pivots vs single-scale baseline; use independent outcome and structural tests.

## Wyckoff
Effort versus result, price/volume/time, ranges. Proposed feature candidates: normalized volume, candle range/ATR, signed close displacement/ATR; compare joint feature to price-only baseline. High volume with small displacement is a descriptive observation, not proof of institutional accumulation/distribution. Separate venue and timeframe distributions. No inference of actual order ownership from OHLCV.

Status: source screening and experiment design only. No code implemented, no historical tests run, no main repository changes. Historical authors identifiable; secondary tutorial authorship not independently verified. Do not equate vendor or historical methodology with predictive evidence in crypto.