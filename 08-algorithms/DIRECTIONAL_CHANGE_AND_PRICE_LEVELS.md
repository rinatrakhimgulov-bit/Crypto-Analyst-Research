# Candidate screening

Sources: https://github.com/jbn/ZigZag (BSD-3-Clause per repository listing); https://github.com/ThomasWangWeiHong/Time-Series-Directional-Change-Analysis ; https://github.com/day0market/support_resistance ; https://github.com/BatuhanUsluel/Algorithmic-Support-and-Resistance ; https://www.oreilly.com/library/view/handbook-of-exchange/9781118445778/c20_level1_2.xhtml (2012, intrinsic time); https://github.com/jay-odedra/microstructure-alpha-engine (secondary architectural inspiration only, second-scale order book, outside Stage B scope).

Priority 1: directional change state machine on closed prices, fixed percentage reversal from running extreme, compare frozen ATR-scaled threshold variant separately. Track pivot index and confirmation index, never expose unconfirmed terminal pivot as confirmed. Evaluate against current B2-A, fixed window pivots, on same BTC/ETH historical cutoffs. Include flat, monotonic, gaps, ambiguous intrabar ordering, prefix invariance, delay and density. Do not equate fewer pivots with better results.

Priority 2: hierarchical clustering of confirmed pivot prices vs existing B2-D. Compare median and mean center, ATR-scaled width, unique separated contacts, first visibility and matched placebo future reaction. Avoid retrospective membership changes. 

Priority 3: separate market activity probability and direction probability only after Stage B correctness; do not import high-frequency features without appropriate data.

Status DISCOVERED: README/source descriptions screened; exact revisions, human authorship, remaining licenses and source implementations not audited. No new experiments executed, no app code changed. Next step source-code audit and controlled reproducible baseline, not direct production integration.