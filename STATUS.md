# Status

## Live (2026-12-15)
https://priyesh18.github.io/riskiq/ ships **543 items and 48 lessons** across all 11 topics. Everything is in plain English, with tappable glossary terms and an "In plain words" line on every answer. Everyone starts at the easiest level, and 128 foundation items form the on-ramp. Every pack has been fact-checked by a separate reviewer and rebalanced so answer length doesn't give the answer away (the best option is the longest in 18% of questions).

## Next: refill loop
Export a code from Settings, then paste it to Claude with "make me a new pack". Claude decodes it (`node tools/decode.mjs`), writes a pack aimed at your weak topics and next tier, has a separate agent review it, runs `node tools/packs.mjs && node test.mjs`, and pushes. See AGENTS.md.
