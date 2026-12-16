(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
  {
    id: "reg-014",
    topic: "reg",
    tier: 2,
    format: "num",
    card: "reg-omit",
    q: "In a long NCO regression (rate in percentage points, pp), unemployment has a coefficient of 0.20. House price index (HPI) growth has a coefficient of −0.10. In the data, HPI growth falls 0.80pp for each 1pp rise in unemployment. What unemployment coefficient does the short regression estimate? The short regression leaves out HPI growth.",
    answer: 0.28,
    tol: 0.005,
    unit: "",
    simple: "Leaving out HPI growth moves part of its effect onto unemployment. Multiply the two links: −0.10 × −0.80 = +0.08. So 0.20 becomes 0.28.",
    why: "Short β = long β + γ × δ = 0.20 + (−0.10)(−0.80) = 0.20 + 0.08 = 0.28. The short model puts the HPI effect into the unemployment coefficient. That overstates the pure unemployment effect by 40%.",
    atWork: "If a model must drop a driver for data reasons, estimate how the dropped driver links to the kept ones. Quote the implied bias, so reviewers see what the kept coefficient absorbs."
  },
  {
    id: "reg-015",
    topic: "reg",
    tier: 1,
    format: "mcq",
    card: "reg-inference",
    q: "A quarterly NCO regression on macro drivers has a Durbin–Watson (DW) statistic of 0.8. The developer re-runs it with White standard errors, which fix unequal error spread (heteroskedasticity). The t-stats barely change. The developer writes: 'inference is now robust.' What is wrong?",
    options: [
      {
        t: "White SEs fix heteroskedasticity only. Use HAC (Newey–West) SEs or model the dynamics",
        ok: true,
        why: "Correct. A DW of 0.8 signals strong positive autocorrelation. White's fix handles unequal error spread only. So the standard errors are still too small. With regressors in levels, also test for a spurious regression."
      },
      {
        t: "Nothing. Robust SEs correct for any violation of the error assumptions, so inference is now sound",
        why: "'Robust' names one specific fix. Here it is for unequal error spread. It does not cover autocorrelation, linked inputs, or a wrong model."
      },
      {
        t: "The coefficients are now biased by the autocorrelation, so re-estimate with GLS to remove the bias",
        why: "Autocorrelation leaves OLS coefficients unbiased, if no lagged dependent variable is used. It makes the standard errors wrong. Bias is not the problem here."
      },
      {
        t: "Robust SEs should have changed a lot if the model was misspecified, so the stable t-stats are a good sign",
        why: "Stable White SEs only show there is little unequal error spread. They say nothing about serial correlation or the model's form."
      }
    ],
    simple: "The White fix handles only unequal error spread. A Durbin–Watson of 0.8 points to errors linked over time. So the standard errors are still too small.",
    why: "Each fix targets one problem. White: unequal error spread. Newey–West: unequal spread plus links over time, up to a set lag. Clustering: shared shocks within groups. With regressors in levels and DW this low, also test whether the series are stationary (stable over time) and cointegrated (trending together).",
    atWork: "In the documentation, say which problem each standard-error fix addresses. For quarterly macro drivers, default to HAC standard errors, not plain White."
  },
  {
    id: "reg-016",
    topic: "reg",
    tier: 3,
    format: "flaw",
    card: "reg-inference",
    q: "An excerpt from a bank-level panel model of commercial and industrial (C&I) loan NCO rates. Tap every line that has a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Data: FR Y-14Q C&I loan data, 28 bank holding companies (BHCs) × 40 quarters (2014Q1–2023Q4). Dependent variable: bank-level C&I NCO rate.",
        "Specification: bank fixed effects. Inputs: unemployment (lag 1 quarter), BBB spread, and the bank's CRE concentration share.",
        "A 'charter type' dummy, which never changes over time, is also included to capture business-model differences.",
        "Standard errors: conventional OLS (ordinary least squares). The t-statistic on unemployment is 6.8, from about 1,070 observations.",
        "A Hausman test rejects random effects (p < 0.01), so fixed effects are kept.",
        "The panel is unbalanced: 3 BHCs leave after 2019 mergers. Their loss rates before leaving matched peers, so they are kept.",
        "Within R² = 0.34; overall R² = 0.71.",
        "Projection: bank effects held at their estimated values. Macro paths are the Fed's severely adverse scenario variables."
      ]
    },
    flaws: [
      {
        line: 2,
        why: "A time-invariant dummy is perfectly collinear with bank fixed effects. So it cannot be estimated. Software drops it silently, or the output is meaningless. Business-model effects are already in the fixed effects."
      },
      {
        line: 3,
        why: "Unemployment and the BBB spread are the same for all banks in a quarter. So errors are linked across banks within a quarter. Conventional SEs treat about 1,070 observations as independent. But the macro coefficient comes from about 40 quarters. Cluster by quarter, or use time-series-robust SEs. The t-stat of 6.8 is badly overstated."
      }
    ],
    simple: "Macro inputs are the same for all banks in a quarter. So the real sample is closer to the number of quarters. Standard errors that ignore this look far too small.",
    why: "This is the panel trap: bank-level rows, but macro-level variation. Fixed effects absorb anything constant within a bank. The macro coefficients' effective sample size is closer to the number of quarters than 1,070. The Hausman result, the gap between within and overall R², and keeping merged banks are normal practice.",
    atWork: "For every panel model, ask at which level each input varies. Cluster at the level where shocks are shared. Re-run key t-stats with quarter clustering."
  },
  {
    id: "reg-017",
    topic: "reg",
    tier: 3,
    format: "chain",
    card: "reg-omit",
    q: "Validation of a subprime auto PD model. The validator has questioned the APR variable, which is the annual percentage rate (APR) on the loan.",
    nodes: {
      start: {
        say: "Your PD model regresses 12-month default on the APR charged. The APR coefficient is +0.15 in log-odds per point, p < 0.001. Marketing reads this as 'cutting APR cuts defaults'. Is that a fair reading?",
        options: [
          {
            t: "No. APR is set using risk information we partly cannot see, so it is linked to the error. A causal read needs outside, random-like variation.",
            score: 2,
            why: "Right. Pricing responds to risk, so the coefficient mixes reverse cause and effect with any true affordability effect. Causal evidence needs outside variation: a pricing-grid change, a cutoff, or an instrument.",
            next: "iv"
          },
          {
            t: "We controlled for FICO, LTV, income and term. So the APR coefficient is already free of risk-based pricing. It can be read as a price effect.",
            score: 1,
            why: "Observed controls help. But lenders and dealers also price on soft information and dealer-specific risk that you cannot see. So the link remains.",
            next: "ctrl"
          },
          {
            t: "It is significant at 1%, and the sign is stable across vintages (loan groups by start date). So yes: cutting APR should lower defaults.",
            score: 0,
            why: "Significance does not prove cause. A positive sign is exactly what risk-based pricing produces, even with no affordability effect.",
            next: "ctrl"
          }
        ]
      },
      ctrl: {
        say: "Suppose you hold the APR coefficient fixed. The stress model projects defaults under higher unemployment and wider spreads. What does APR do in the projection?",
        options: [
          {
            t: "APR is a management decision, not a scenario driver. Model PD on origination risk and macro drivers, and treat repricing as a separate sensitivity.",
            score: 2,
            why: "Good. It separates what the scenario provides from what management controls. It avoids making a linked variable a driver. Document any pricing response as its own sensitivity.",
            next: "iv"
          },
          {
            t: "Hold APR at its starting level for every vintage. The scenario gives no APR path. Holding it flat looks neutral.",
            score: 1,
            why: "Simple to do. But it freezes a variable whose link to risk the model has not identified. It still reports the coefficient as if it were causal.",
            next: "iv"
          },
          {
            t: "Forecast APR with its own macro model, and feed it into the PD model. Then the stress path reflects the repricing that banks actually do.",
            score: 0,
            why: "That stacks one linked relationship on another. The stressed PD then depends on a pricing model that nobody validated.",
            next: "iv"
          }
        ]
      },
      iv: {
        say: "We have a natural experiment. A pricing-grid change in 2022Q2 cut APR for one FICO tier, at a cutoff. You used it as an instrument (an outside variable that moves APR but not defaults directly). The first-stage F-statistic is 4.1. Is that adequate?",
        options: [
          {
            t: "No. An F this low, well under 10, signals a weak instrument. The estimate is biased toward OLS, and the confidence intervals are unreliable.",
            score: 2,
            why: "Correct. A weak first stage undermines both the estimate and the inference. Alternatives: report the reduced form, use weak-instrument-robust intervals (Anderson–Rubin), or use the cutoff in a regression-discontinuity design."
          },
          {
            t: "Yes. The cutoff is clean, and the exclusion rule holds. So first-stage strength does not matter for validity.",
            score: 0,
            why: "The exclusion rule (the instrument affects defaults only through APR) is necessary, but not enough. With a weak first stage, even a tiny violation or sampling noise causes large bias."
          },
          {
            t: "It is below the common cutoff of 10. But the sign and size look sensible, so we will report the IV estimate with a caveat and carry on.",
            score: 1,
            why: "Disclosing it is good. But you would still base a pricing conclusion on an estimate you know is unreliable."
          }
        ]
      }
    },
    simple: "Price and default affect each other. Riskier borrowers get higher APRs. So the APR coefficient is not proof of cause. Check who set the price, and on what basis.",
    why: "Pricing and default are set together. Riskier borrowers get higher APRs. So observed APR coefficients are not causal. Credible causal work needs outside variation and strong instruments. For stress, decide whether the variable is driven by the scenario or is a management lever.",
    atWork: "Before you use any price, limit or term as a PD driver, ask: who set it, and based on what? If the answer uses information you cannot see, do not read the coefficient causally."
  },
  {
    id: "reg-018",
    topic: "reg",
    tier: 2,
    format: "mcq",
    card: "reg-inference",
    q: "A 2005–2023 quarterly NCO regression has two observations with Cook's D above 1: 2009Q1 and 2020Q2. Cook's D measures how much one point moves the results. Dropping both cuts the unemployment coefficient by 60%. What is the right conclusion?",
    options: [
      {
        t: "Keep both, report results with and without them, and flag that the slope is fragile",
        ok: true,
        why: "Correct. Influence checks say the slope is not well pinned down. These are the quarters a stress model needs. Report both versions. Look for other data or cycles to confirm."
      },
      {
        t: "Drop both as outliers, since two crisis quarters distort the fit of an otherwise stable relationship",
        why: "In a stress model, crisis quarters carry the signal you need. Deleting them leaves the model blind to the scenarios you will project."
      },
      {
        t: "Keep both and say nothing. R² is high, so their effect on the slope does not matter.",
        why: "A high R² can coexist with a slope that depends on two points. Validators will run the leave-out test themselves."
      },
      {
        t: "Cook's D above 1 means the residuals in those quarters are large, so the model is misspecified there",
        why: "Cook's D mixes leverage and residual size. A high-leverage point can have a small residual. It pulls the line toward itself."
      }
    ],
    simple: "Two quarters pull the slope hard. If removing them cuts the coefficient by 60%, the slope is fragile. Keep them, and show both versions.",
    why: "Cook's D measures one observation's influence on all fitted values. It depends on the residual and the leverage. When a key coefficient falls sharply without two points, the data show weak identification. That matters, because the scenario sits in that region.",
    atWork: "Add a leave-one-out table (or leave-one-episode-out) for each key driver coefficient to the documentation. Do it before the validator does."
  },
  {
    id: "reg-019",
    topic: "reg",
    tier: 3,
    format: "flaw",
    card: "reg-inference",
    q: "From a deposit model selection memo. Tap every line that has a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Model D1: natural log (ln) of total deposits on ln of nominal GDP. Quarterly, 2000Q1–2023Q4. Ordinary least squares (OLS).",
        "R-squared (R²) = 0.99. The t-statistic on ln GDP is 61. Both are cited as proof of a strong, stable relationship.",
        "Durbin–Watson (DW) = 0.15. Residuals are called 'mildly autocorrelated', with no further testing.",
        "Challenger model D2: change in ln(deposits) on change in ln(GDP) and change in the policy rate. R² = 0.18.",
        "D1 is picked as the champion model, because its R² is more than five times the challenger's.",
        "The sample includes the 2020 deposit surge. We re-ran with and without 2020Q2–2021Q1 and show the sensitivity.",
        "Scenario input: nominal GDP path from the Fed's published severely adverse scenario.",
        "Adjusted R² is shown next to R² for D2, which has two inputs."
      ]
    },
    flaws: [
      {
        line: 1,
        why: "Two trending series regressed in levels can give R² near 1 and huge t-stats, even when unrelated. This is a spurious regression. The numbers are not evidence of a stable link."
      },
      {
        line: 2,
        why: "A DW of 0.15 is a classic sign of a spurious regression. It is not 'mild'. The t-stats mean little until stationarity and cointegration are tested."
      },
      {
        line: 4,
        why: "R² cannot be compared across a levels model and a differenced model. The targets have different variance to explain. Compare out-of-sample forecast errors on the same target, such as growth rates."
      }
    ],
    simple: "Two trending series can look related when they are not. A high R² and a large t-stat do not prove a real link. Test before you trust them.",
    why: "Trending levels regressions give R² near 1 and DW near 0 by default. The fix: test how many times each series must be differenced to become stable. Test cointegration. Or work in differences. Pick models by out-of-sample error on the same target. The 2020 sensitivity and the Fed GDP path are good practice.",
    atWork: "If R² is above 0.95 and DW is below 0.5, treat it as a warning sign. Re-estimate in differences before you report anything."
  },
  {
    id: "reg-020",
    topic: "reg",
    tier: 1,
    format: "num",
    card: "reg-inference",
    q: "A 40-quarter NCO regression has 6 drivers plus an intercept, and R² = 0.80. What is the adjusted R²? Adjusted R² takes a penalty for each extra driver.",
    answer: 0.764,
    tol: 0.005,
    unit: "",
    simple: "Adjusted R² takes a penalty for each extra driver. Here it falls from 0.80 to 0.764. The penalty for six drivers is about 3.6 points.",
    why: "Adjusted R² = 1 − (1 − R²) × (n − 1) / (n − k − 1) = 1 − 0.20 × 39 / 33 = 1 − 0.2364 = 0.764. Six drivers on 40 observations cost about 3.6 points of R².",
    atWork: "Report adjusted R² next to R² when you have more than a few drivers on a short quarterly sample. Better still, report out-of-sample error."
  },
  {
    id: "reg-021",
    topic: "reg",
    tier: 2,
    format: "num",
    card: "reg-inference",
    q: "Two normal-error regressions use the same 60 quarters. Model A: residual sum of squares (RSS) = 12.0, with k = 4 parameters, intercept included. Model B: RSS = 10.5, with k = 7 parameters, intercept included. The Akaike information criterion (AIC) is n·ln(RSS/n) + 2k. The Bayesian information criterion (BIC) is n·ln(RSS/n) + k·ln(n). By how much does BIC favor A over B? That is BIC_B − BIC_A. Use ln 60 = 4.0943.",
    answer: 4.27,
    tol: 0.1,
    unit: "",
    simple: "Both criteria reward fit and punish extra drivers. BIC has the lower score for model A, so BIC prefers A. AIC prefers B, so the two criteria disagree.",
    why: "BIC_A = 60·ln(0.2) + 4·4.0943 = −96.57 + 16.38 = −80.19. BIC_B = 60·ln(0.175) + 7·4.0943 = −104.58 + 28.66 = −75.92. BIC_B − BIC_A = 4.27, so BIC prefers A. AIC_A = −88.57 and AIC_B = −90.58, so AIC prefers B by 2.0. The penalties differ at this sample size. A gap this size is not a decisive win either way.",
    atWork: "When AIC and BIC disagree, do not pick the one that suits the story. Choose on out-of-sample error and sound reasoning. Disclose both criteria."
  },
  {
    id: "reg-022",
    topic: "reg",
    tier: 3,
    format: "flaw",
    card: "reg-inference",
    q: "From the development memo of a C&I NCO model. Tap every line that has a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Candidate pool: 38 macro and market variables, in levels and changes, with lags 0 to 4.",
        "Forward stepwise selection (adding one driver at a time) at p < 0.05 gave a 5-driver model.",
        "Final-model p-values from the OLS output: 0.003, 0.011, 0.020, 0.030, 0.040.",
        "Fit on 2005Q1–2019Q4. The holdout (test) period 2020Q1–2023Q4 gives a root mean squared error (RMSE) of 1.4 times the in-sample RMSE.",
        "After seeing the holdout results, the spread lag moved from 2 quarters to 1, and a second GDP term was added. Holdout RMSE improved to 1.1 times.",
        "Signs were fixed in the plan before estimation. One candidate with the wrong sign was removed before ranking.",
        "Only the final specification is documented. The number of specifications tried was not tracked.",
        "Rolling-window estimates (re-fit on moving time windows) of the unemployment coefficient range from 0.09 to 0.14."
      ]
    },
    flaws: [
      {
        line: 2,
        why: "These p-values come from the final model, picked from many candidates. Searching inflates significance, so the p-values are not valid evidence. Judge the model on holdout results and stability, or adjust for the search."
      },
      {
        line: 4,
        why: "Tuning on the holdout spoils it. The 1.1 result is no longer out-of-sample. You need a fresh holdout, or a test window fixed in advance."
      },
      {
        line: 6,
        why: "Without a log of specifications tried, nobody can judge how much the search inflated the results. Keep a specification ledger: a list of every model tried."
      }
    ],
    simple: "Trying many variables can make weak ones look significant. Reported p-values then overstate the evidence. Keep a log of every model tried.",
    why: "Searching a big pool, then reporting final p-values and a holdout used for tuning, is p-hacking (trying many models until one looks significant). That is true even without bad intent. Stepwise selection itself is common. The problems are the missing search log, the nominal p-values and the spoiled holdout. Pre-set signs, a stable rolling coefficient and a 1.4 holdout ratio are sensible.",
    atWork: "Keep a spec ledger: every candidate, why it was tried, and the outcome. Lock the holdout window before development starts."
  },
  {
    id: "reg-023",
    topic: "reg",
    tier: 1,
    format: "num",
    card: "reg-inference",
    q: "You screen 20 candidate drivers. None truly affects NCOs. Each is tested alone at the 5% significance level. What is the chance (in %) that at least one comes out 'significant'?",
    answer: 64,
    tol: 1,
    unit: "%",
    simple: "Each test has a 5% chance of a false alarm. Across 20 tests, the chance that at least one false alarm appears is about 64%.",
    why: "P(at least one) = 1 − 0.95²⁰ = 1 − 0.3585 = 0.6415, about 64%. You expect one false positive on average (20 × 0.05). So finding something is more likely than not.",
    atWork: "Count every candidate and lag you tried. If you tried about 20 or more, require a stricter test or confirm out of sample before you accept a driver."
  },
  {
    id: "reg-024",
    topic: "reg",
    tier: 2,
    format: "chain",
    card: "reg-omit",
    q: "A Federal Reserve horizontal review of your card NCO model. The examiner noticed a driver with the wrong sign.",
    nodes: {
      start: {
        say: "Your card NCO model has a positive coefficient on real GDP growth (+0.08). In severely adverse, GDP falls. Your model then books lower losses from that term. How do you defend that?",
        options: [
          {
            t: "We don't defend it. Unemployment and GDP are about −0.9 correlated, so the split is unstable. We'll test alternatives.",
            score: 2,
            why: "Right. You name the cause: a correlation of about −0.9 and VIFs above 13. You refuse to defend an odd sign. You commit to sub-sample tests and stress paths under each fix: drop one, combine them, or constrain the sign on conceptual grounds.",
            next: "attrib"
          },
          {
            t: "It is not significant (p = 0.12), so the term is effectively zero. It does not change the stressed projection in any meaningful way.",
            score: 1,
            why: "An insignificant estimate is not zero. Its point value still enters the projection. It offsets part of unemployment's effect.",
            next: "attrib"
          },
          {
            t: "The GDP path comes from the Fed. The sign is just what the data say. So it is the scenario's behavior, not a model weakness.",
            score: 0,
            why: "The scenario is fixed, but the model's response is your job. A sign that contradicts economic logic is a finding on conceptual soundness.",
            next: "attrib"
          }
        ]
      },
      attrib: {
        say: "In severely adverse, unemployment rises 5.5pp and GDP growth falls 8pp. Unemployment adds +1.10pp of NCO (coefficient 0.20). Your GDP term gives −0.64pp (0.08 × −8). The net is +0.46. Dropping GDP and re-estimating gives an unemployment coefficient of 0.12, so +0.66pp. How do you choose, and what do you submit?",
        options: [
          {
            t: "Choose on sound reasons first. Disclose the +0.46 vs +0.66pp gap. Add an overlay if unresolved.",
            score: 2,
            why: "Correct. The choice rests on principle, made before looking at outputs. The sensitivity is disclosed. Any leftover uncertainty has a governed fallback: a documented management overlay."
          },
          {
            t: "Use whichever model gives the higher stressed loss. A conservative choice is easy to defend.",
            score: 1,
            why: "Being conservative has a place. But picking a model by its stressed output is driven by results. The examiner will ask what principle you used."
          },
          {
            t: "Average the two paths, so neither model dominates. The result sits in the middle.",
            score: 1,
            why: "A documented blend can be fine. But without saying why neither model is preferred, it looks like avoiding a decision."
          },
          {
            t: "Keep the original model. The 0.20pp gap is small next to the portfolio's total loss.",
            score: 0,
            why: "The gap is 0.20pp on a path of about 0.5pp. That is roughly 40%. It is material, and a reviewer will say so."
          }
        ]
      }
    },
    simple: "Correlated drivers make single coefficients unreliable. Do not defend a wrong sign by saying the scenario caused it. Test alternatives, and show each result.",
    why: "With highly collinear drivers, single coefficients are fragile. The combination is stable. The examiner wants you to decide on principle, measure the sensitivity, and not hide behind significance or the scenario provider.",
    atWork: "For every wrong-signed coefficient, attach a driver attribution table for severely adverse. Show how it changes under the alternative model."
  },
  {
    id: "reg-025",
    topic: "reg",
    tier: 2,
    format: "flaw",
    card: "reg-omit",
    q: "From a card NCO model document with sign constraints. Tap every line that has a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Model: ln(card NCO rate), 2008Q1–2023Q4. Drivers: unemployment (lag 1 quarter), real disposable income growth, house price index (HPI) growth.",
        "Sign priors (expected signs) were set in the plan before estimation: unemployment (+), income growth (−), HPI growth (−).",
        "OLS gave an HPI growth coefficient of +0.011 (SE 0.013). The coefficient was overridden by hand to −0.010. A t-statistic of −2.4 is reported.",
        "A second unemployment lag had a small wrong-sign coefficient (−0.03, p = 0.35). It was dropped. The stressed NCO moved by +0.04pp.",
        "Constrained least squares, with all three signs enforced, gives a stressed NCO within 0.05pp of the unconstrained model.",
        "Income growth coefficient = −0.045 (SE 0.012).",
        "All three signs now match the priors. So no further review of the drivers' logic was done.",
        "Scenario inputs are the Fed's severely adverse variables. No management overlay is applied."
      ]
    },
    flaws: [
      {
        line: 2,
        why: "Overriding a fitted coefficient by hand is not valid. The reported t-stat of −2.4 does not match the estimate's own SE: −0.010 / 0.013 = −0.77. This fakes significance. If a sign must hold, re-estimate under the constraint and report constrained inference."
      },
      {
        line: 6,
        why: "Right signs are necessary, but not enough. Reviewers still expect a reason for each driver, a transmission story, stability tests and attribution checks. A constraint can force signs, which says little about soundness."
      }
    ],
    simple: "Sign checks matter, but a hand-set number is not a real estimate. Build any constraint into the model, and show what changes without it.",
    why: "Sign constraints are fine when the priors are fixed beforehand and built into the estimator (bounded or Bayesian methods), with sensitivity shown. The flaws are overriding a fitted coefficient by hand, and treating sign agreement as the end of validation.",
    atWork: "If you must enforce a sign, do it inside the estimator. Show the unconstrained result next to it, and the difference in stressed losses."
  },
  {
    id: "reg-026",
    topic: "reg",
    tier: 1,
    format: "coef",
    card: "reg-logs",
    q: "A commercial real estate (CRE) model uses regime dummies. The pre-crisis period, 2005Q1–2007Q4, is the baseline (the omitted category). How do recovery-era NCOs compare with recession-era NCOs, all else equal?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "Coef",
        "Std err"
      ],
      rows: [
        [
          "Intercept (pre-crisis, 2005Q1–2007Q4)",
          "-5.50",
          "0.20"
        ],
        [
          "Recession dummy (2008Q1–2010Q4)",
          "0.80",
          "0.25"
        ],
        [
          "Recovery dummy (2011Q1–2019Q4)",
          "-0.30",
          "0.22"
        ],
        [
          "What the model predicts: ln(CRE NCO rate)",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "About 67% lower (exp(−0.30 − 0.80) − 1)",
        ok: true,
        why: "Correct. Dummy coefficients are measured against the baseline. The recovery-versus-recession gap is −0.30 − 0.80 = −1.10 in logs. Then exp(−1.10) = 0.333."
      },
      {
        t: "About 26% lower (exp(−0.30) − 1)",
        why: "That is recovery versus the pre-crisis baseline. It is not recovery versus recession."
      },
      {
        t: "About 30% lower",
        why: "This reads −0.30 as a percentage. It also compares against the wrong baseline."
      },
      {
        t: "They cannot be compared, since each dummy is measured against pre-crisis",
        why: "Any two categories can be compared by subtracting their coefficients. The omitted category counts as 0. The standard error needs the covariance, but the point estimate is immediate."
      }
    ],
    simple: "Each dummy is measured against the pre-crisis baseline. To compare recovery with recession, subtract them: −0.30 − 0.80 = −1.10. That is about 67% lower.",
    why: "With an intercept, K categories need K − 1 dummies. Each dummy measures the shift from the omitted base. Differences between dummies compare two non-base groups. Changing the omitted category relabels the coefficients but not the fit.",
    atWork: "Pick the omitted category on purpose: the most common or most natural benchmark. Report comparisons that answer your question, with their standard errors."
  },
);
