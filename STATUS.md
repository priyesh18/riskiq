# Status

## MVP (2026-12-15)
The app ships **294 reviewed items and 32 lessons** across 7 topics: stress testing, CECL, time series, macro, model risk, ML and stats. Every shipped pack has been fact-checked by a separate reviewer and rebalanced so answer length doesn't give the answer away (the best option is the longest in 18% of questions).

## Drafts (written, not yet shipped)
`content/drafts/`: regression (50 items) and finance/pricing/risk (70 items). Both are written but not yet fact-checked or length-balanced. To ship one:
1. Run a reviewer agent on it (the bar is in AGENTS.md), then the length rebalance, until `node tools/check.mjs` prints OK.
2. Move the files to `content/packs/`, then run `node tools/packs.mjs && node test.mjs`.
3. Commit and push. The topic appears in the app once it has 5 or more items.
