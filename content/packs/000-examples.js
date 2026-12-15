// Gold-standard examples, one per format. Writers: match this depth and style (see AGENTS.md).
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.cards.push(
  {
    id: "cecl-reversion",
    topic: "cecl",
    title: "R&S period and reversion",
    slides: [
      { h: "Three time zones", b: "CECL splits a loan's remaining life into: (1) the **reasonable & supportable (R&S) forecast period**, where your macro forecast drives losses; (2) a **reversion period**; (3) the rest of the life, which uses **historical loss information**." },
      { h: "Why revert?", b: "Nobody can forecast unemployment 7 years out. ASC 326 says beyond what you can reasonably support, revert to historical loss experience. That can be immediate, straight-line or another systematic method, but it has to be documented and applied consistently." },
      { h: "Where it bites", b: "A short R&S period plus fast reversion makes the allowance *less* sensitive to a bad forecast. Lengthening the R&S period in a downturn, or changing the reversion method, moves the ACL. Validators will ask whether that was a policy choice or a results-driven one." },
    ],
  },
);
self.RISKIQ.items.push(
  {
    id: "cecl-000",
    topic: "cecl",
    tier: 2,
    format: "mcq",
    card: "cecl-reversion",
    q: "Your CECL model uses a 2-year R&S forecast and 1-year straight-line reversion. A loan has 6 years of remaining life. What drives the expected losses in years 4–6?",
    options: [
      { t: "Historical (long-run average) loss information", ok: true, why: "Correct. After the reversion period, ASC 326 requires historical loss information, which is usually a through-the-cycle average adjusted for current portfolio characteristics." },
      { t: "The last quarter of the macro forecast, held flat", why: "Holding the final forecast quarter flat extends the forecast beyond the R&S period. Reversion exists to avoid exactly that." },
      { t: "Zero: losses beyond the R&S period are not recognised", why: "This is the incurred-loss mindset. CECL is a lifetime loss measure, so the life beyond R&S still carries expected loss." },
      { t: "The bank's severely adverse stress scenario", why: "Stress scenarios are for capital planning (CCAR/DFAST). CECL wants an expected outcome, not a stressed tail." },
    ],
    why: "R&S forecast → reversion → historical loss rates. In year 3 the loss rate moves straight-line from the forecast-driven rate to the historical rate. Years 4–6 use the historical rate.",
    atWork: "When the ACL jumps after a forecast update, decompose it: how much came from the R&S window, and how much from the reversion assumptions?",
  },
  {
    id: "reg-000",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: null,
    q: "Your satellite model for the C&I net charge-off (NCO) rate is estimated in logs. Unemployment rises from 4% to 7% in the scenario. Holding the other drivers fixed, what happens to the projected NCO rate?",
    exhibit: {
      type: "table",
      head: ["Term", "Coef", "Std err"],
      rows: [
        ["Intercept", "-6.10", "0.40"],
        ["Unemployment rate (pp, lag 1Q)", "0.12", "0.03"],
        ["BBB–Treasury spread (pp)", "0.35", "0.09"],
        ["Dep. var: ln(NCO rate)", "", ""],
      ],
    },
    options: [
      { t: "It rises by about 43% relative to its starting level", ok: true, why: "Correct. In a log-level model the effect is multiplicative: exp(0.12 × 3) = exp(0.36) ≈ 1.43." },
      { t: "It rises by 0.36 percentage points", why: "That reads 0.36 as a change in the NCO rate itself. The 0.36 is a change in ln(NCO rate), so the effect on the rate is multiplicative." },
      { t: "It rises by 36% relative to its starting level", why: "The 'β × Δx ≈ % change' shortcut only holds for small changes. At 0.36 the error is about 7 percentage points. Use exp(0.36) − 1." },
      { t: "It rises by 12%", why: "That's the effect of a 1pp move, and even that is approximate (exp(0.12) − 1 ≈ 12.7%). The scenario moves unemployment by 3pp." },
    ],
    why: "ln(y) = a + βx ⇒ y₁/y₀ = exp(β·Δx). With β = 0.12 and Δx = 3, the ratio is exp(0.36) ≈ 1.433. If the jump-off NCO rate is 0.40%, the projection is about 0.57%.",
    atWork: "Large stress moves make the log approximation drift. Always compute exp(βΔx) − 1 when you explain a projection's sensitivity to reviewers.",
  },
  {
    id: "st-000",
    topic: "st",
    tier: 3,
    format: "flaw",
    card: null,
    q: "Here is an excerpt from a C&I PD satellite model documentation memo. Tap every line that contains a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Target: quarterly C&I default rate, 2005Q1–2023Q4, logit-transformed.",
        "Drivers: unemployment (level, lag 1Q), BBB spread (level, lag 0), real GDP growth (y/y, lag 2Q).",
        "Unemployment coefficient: −0.18 (p = 0.03); retained for statistical significance.",
        "In-sample R² = 0.91; Durbin–Watson statistic = 0.62.",
        "Out-of-time test: model fit on 2005–2023 and scored on 2019–2023; MAPE = 8%.",
        "Projection horizon: 9 quarters from the jump-off, per the CCAR instructions.",
        "Scenario variables are taken directly from the Fed-published scenario tables.",
        "No management overlay applied in the current cycle.",
      ],
    },
    flaws: [
      { line: 2, why: "Wrong sign. Higher unemployment should raise defaults. A negative, 'significant' coefficient points to collinearity with GDP growth or a spurious relationship. Significance does not establish conceptual soundness." },
      { line: 3, why: "A DW of 0.62 means strong positive residual autocorrelation. OLS standard errors are understated, so the p-values above are unreliable. With level regressors it can also signal a spurious regression. Test for stationarity and cointegration." },
      { line: 4, why: "This isn't out-of-time: 2019–2023 is inside the estimation window. Refit on data ending before 2019, then score 2019–2023." },
    ],
    why: "Validators check three things here: the signs make economic sense, the residual diagnostics support inference, and the performance test is a genuine holdout. All three fail in this memo, and an R² of 0.91 on trending series hides them.",
    atWork: "Before you trust a significant driver, run three checks: is the sign intuitive, is the DW or Ljung-Box test clean, and was the OOT window excluded from the fit?",
  },
  {
    id: "mrm-000",
    topic: "mrm",
    tier: 3,
    format: "chain",
    card: null,
    q: "Validation meeting. You own the CRE loss model. The validator has a finding.",
    nodes: {
      start: {
        say: "In severely adverse, your CRE net charge-off rate falls BELOW baseline in quarters 6–9. Walk me through why.",
        options: [
          { t: "We'll attribute the path to its drivers and benchmark it before defending it.", score: 2, why: "Right. An unintuitive stressed path needs a driver attribution before anyone argues about it.", next: "decomp" },
          { t: "Severely adverse has the 10-year yield falling sharply, which eases refinancing pressure on CRE borrowers. That's the model working as intended.", score: 1, why: "It's a plausible mechanism, but you're asserting it rather than showing it. The validator will test it.", next: "mech" },
          { t: "The scenario comes from the Fed, and we apply it mechanically without adjustment, so the output is what it is.", score: 0, why: "The scenario is given, but the model's response to it is your responsibility. This answer usually becomes a finding on conceptual soundness.", next: "mech" },
        ],
      },
      decomp: {
        say: "The decomposition shows the 10Y Treasury term offsets about 70% of the CRE price shock after Q5. That coefficient was estimated on 2010–2021. What's your plan?",
        options: [
          { t: "The 2010–21 sample is one falling-rate, rising-price regime, so the rate effect is probably confounded. We'll respecify and test.", score: 2, why: "Correct. You name the root cause (sample regime). Then remediate with evidence: alternative specifications (term spread, rate changes), sensitivity runs, and, if it's still unresolved, a documented overlay plus a logged limitation." },
          { t: "Drop the rate variable from the specification, since it's the term producing the counterintuitive result in quarters 6–9.", score: 1, why: "That may be where you end up, but dropping a variable because you dislike the output is results-driven. Justify it conceptually and show the performance impact." },
          { t: "Keep it as is. The coefficient is significant at the 1% level and stable across the subsamples we tried.", score: 0, why: "Statistical significance on a confounded sample doesn't establish that the variable behaves sensibly under stress." },
        ],
      },
      mech: {
        say: "Rates also fell sharply in 2009, yet CRE charge-offs climbed into 2010. How does your model square with that?",
        options: [
          { t: "It doesn't, and that's a red flag we need to investigate.", score: 2, why: "Good recovery. You concede the inconsistency and move to evidence: driver decomposition, the estimation window, and a benchmark against 2009–2011." },
          { t: "Each scenario is different, and severely adverse isn't a replay of 2009, so history doesn't have to repeat.", score: 0, why: "That's true in general, but here it's a dodge. Outcomes analysis expects the model to reproduce the main historical stress episodes." },
          { t: "Rates fell sharply in 2009 too, and the model responds to that fall in the same direction, so it's consistent with history.", score: 0, why: "It isn't. Losses rose despite falling rates. If the model were consistent, it would show losses rising." },
        ],
      },
    },
    why: "When a stressed path looks counterintuitive, the expected response is: attribute it to drivers, check it against history and benchmarks, find the root cause, remediate, and use a documented overlay if needed. Never defend the output just because a coefficient is significant or because 'the Fed gave us the scenario'.",
    atWork: "Before every submission, run a driver attribution on any stressed path that isn't monotone. Do it before the validator asks.",
  },
  {
    id: "st-001",
    topic: "st",
    tier: 1,
    format: "num",
    card: null,
    q: "A loan portfolio has $2.0bn exposure at default. Under the scenario, the 1-year PD is 4% and LGD is 45%. What is the expected credit loss over the year, in $m?",
    answer: 36,
    tol: 0.5,
    unit: "$m",
    why: "EL = PD × LGD × EAD = 0.04 × 0.45 × 2,000 = $36m.",
    atWork: "Stress projections are this identity applied per segment and per quarter. When a total looks off, check which of the three factors moved.",
  },
);
