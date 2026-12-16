# RiskIQ

RiskIQ is a static iPhone PWA that trains a US bank risk / stress-test forecasting analyst. There is no build step. Content lives in `content/packs/*.js`, and `node tools/check.mjs` validates it.

The learner is a **working practitioner** who is still building depth. The bank runs from foundations (tier 1) up to validator level (tier 3). The goal is **judgment**: spotting what's wrong in a model, a memo, a forecast or a defense, and knowing what a sharp validator, regulator or CRO will push on. No basic textbook trivia.

## Pack file format
Each pack is a plain script that appends to the global bank:
```js
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.cards.push({ ... }, { ... });
self.RISKIQ.items.push({ ... }, { ... });
```
Packs are append-only. Never rename or delete a shipped id, because learner progress is keyed by item id. Name new packs `NNN-topic.js`, where NNN is the next free number.

## Item schema
Common fields, all required unless marked optional:
- `id`: `"<topic>-<3 digits>"`, e.g. `"st-042"`. Unique. Use the number range your brief assigns.
- `topic`: one of `st cecl ts reg macro mrm ml stats fin price risk` (see `content/topics.js`).
- `tier`: 1 = foundations (one core idea, applied to a simple concrete case, with no trick), 2 = working analyst, 3 = validator / head-of-model level.
- `format`: `mcq | coef | flaw | chain | num`.
- `q`: the prompt, at most about 60 words. Use a concrete setting: a portfolio, a number, a memo.
- `why`: the takeaway shown after answering, 1–3 sentences. Teach the principle, don't just restate the answer.
- `atWork`: one line on how to use this in day-to-day stress-test or forecasting work. It must be a concrete action or check.
- `simple`: a plain-English explanation of 1–2 short sentences, at most 45 words (see Text style).
- `card` (optional): the id of a concept card for this topic, or `null`.
- `exhibit` (optional, required for `coef` and `flaw`):
  - `{ type: "table", head: [..], rows: [[..], ..] }`. Every row has head.length cells, all strings.
  - `{ type: "lines", lines: [..] }`: memo or code lines (used by `flaw`).
  - `{ type: "text", text: ".." }`

Fields by format:
- **mcq**: `options: [{ t, ok?: true, why }]`. Give 3–5 options with exactly one `ok: true`. Every wrong option must be a misconception a real analyst holds, and its `why` says why it's tempting and why it's wrong. Vary which position is correct; the app shuffles them, but write them unbiased anyway. No "all of the above" or "none of the above".
- **coef**: same as mcq, plus a required `exhibit` (usually a regression or Greeks table). The question asks the learner to interpret or apply a number: magnitude in the right units, sign logic, log/level transforms, lags, interactions, marginal effects, elasticities, delta/gamma/DV01/duration P&L.
- **flaw**: `exhibit: {type:"lines"}` with 6–10 lines, plus `flaws: [{ line, why }]` where `line` is a 0-based index. There are 1–4 flaws, and at most half the lines may be flawed. The clean lines must be *plausible decoys*: things that look suspicious but are fine, or are standard practice. Flaws must be realistic, the kind that actually reach a validation report, not cartoonish typos.
- **chain**: a role-play. `nodes: { start: { say, options: [{ t, score: 0|1|2, why, next? }] }, other: {...} }`. Each node needs 2–4 options, at least one with score 2. `next` links to another node, and without it the chain ends. Weak answers (score 0–1) should lead to a *harder* follow-up. Make it 2–4 nodes deep on any path. No cycles. The speaker is a validator, a Fed examiner, internal audit, the CFO or the CRO, and `say` is spoken in their voice.
- **num**: `answer` (number), `tol` (absolute tolerance > 0, sized to the rounding a careful person would do), `unit` (e.g. `"%"`, `"bp"`, `"$m"`, `"pp"`, or `""`). Write the worked solution in `why`, showing the arithmetic. **Check your arithmetic twice.**

## Concept card schema
`{ id: "<topic>-<slug>", topic, title, slides: [{ h, b }] }` with 3–5 slides. `h` is a heading of at most 6 words, and `b` is at most about 60 words. A card is a mini-lesson for a learner who is weak on that topic: the core mental model, the mechanism, then where it bites in practice. Items reference cards through `card`.

## Text style: plain English (the learner asked for this)
The learner found the first version too hard to read. Every item must be easy to read on a phone, for a reader whose first language may not be English.
- **Short sentences.** Aim for 15 words or fewer, with one idea per sentence. Split long sentences.
- **Everyday words.** Write "use", not "leverage"; "show", not "evidence"; "too low", not "understated"; "ignore", not "abstract away".
- **No idioms or slang.** Avoid phrases like soaks up, bites, flatter, dodge, red flag, sanity check, rule of thumb, on the hook, or "the elephant in the room".
- **Spell out abbreviations** the first time they appear in each item's `q`: "stress capital buffer (SCB)". After that the short form is fine. Common terms are also tappable in the app through `content/glossary.js`.
- **Explain, don't assume.** If a question depends on a concept, give a half-sentence reminder of what it is.
- **`simple`** (required) holds 1–2 short sentences, at most 45 words, in the plainest possible words. Say what the idea is and why the right answer is right, as if to a smart newcomer. It's shown first, before the expert `why`.
- **Formatting:** plain text plus `**bold**` and `*italic*` only. No HTML or LaTeX. Use Unicode for math (β σ Δ ≈ × ÷ ≤ ≥ √ ²).
- **Regulation:** US framework first (CCAR/DFAST, SCB, CECL, SR 11-7). Mention IFRS 9 or Basel only as a contrast. Label illustrative numbers as illustrative. Never invent specific regulatory thresholds, dates or rule numbers.

## The bar: what "not basic" means
Bad (too basic): "What does PD stand for?" or "Which is a measure of central tendency?"
Good: a question that a competent analyst could get wrong in a real review, where the wrong options are traps people actually fall into. Examples:
- Interpreting a lagged log-difference coefficient under a 9-quarter shock.
- Noticing that a backtest's "holdout" overlaps the fit window.
- Spotting that a deposit beta model is estimated only on a hiking cycle.
- Realising that a PD model's TTC calibration makes it understate stress sensitivity.
- Choosing between a Q-factor and a model change.
- Knowing why ES replaced VaR in FRTB, and what that means for tail coverage.

**No length tells.** Writers tend to make the right answer the longest and most qualified option, and learners learn to pick it. Keep the best option tight, and move its supporting detail into `why`. Give wrong options concrete, plausible rationales, and let a wrong option be the longest one often. The checker rejects any question whose best option is more than about 10% longer than every other option. The tests fail if the best option is the longest in 40% or more of questions.

Tier 1 items teach a single core idea through a concrete case. They are not definitions or acronym quizzes. Tiers 2–3 are where the traps live. Use `flaw` and `chain` liberally in the day-job topics. These two formats train the skill the learner asked for: finding issues.

See `content/packs/000-examples.js` for one gold example of each format. Match that depth.

## Checking
`node tools/check.mjs content/packs/<your-file>.js` must print OK. `node test.mjs` runs the engine tests and checks every pack.

## Drafts
Put unreviewed packs in `content/drafts/`; the app never loads them. To ship one, review it, move it into `content/packs/` and run `node tools/packs.mjs`. The app hides any topic with fewer than 5 shipped items.

## Refill loop
The learner exports a progress code from Settings → Export. Decode it with `node tools/decode.mjs <code>` to see topic levels, weak items and the bank version. Then write a new pack aimed at the weak topics and the next tier, review it with a separate agent, run `node tools/packs.mjs` (this lists the pack in index.html and sw.js and bumps the cache), run `node test.mjs`, and push.
