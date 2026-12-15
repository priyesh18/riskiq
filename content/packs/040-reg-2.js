(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
  {
    id: "reg-014",
    topic: "reg",
    tier: 2,
    format: "num",
    card: "reg-omit",
    q: "The 'long' NCO regression (pp of NCO) has an unemployment coefficient of 0.20 and an HPI growth coefficient of −0.10. In the data, HPI growth falls 0.80pp for each 1pp rise in unemployment. What unemployment coefficient does the short regression (HPI growth omitted) estimate?",
    answer: 0.28,
    tol: 0.005,
    unit: "",
    why: "Short β = β_long + γ·δ = 0.20 + (−0.10)(−0.80) = 0.20 + 0.08 = 0.28. The short model bakes the HPI channel into the unemployment coefficient, overstating the 'pure' unemployment effect by 40%.",
    atWork: "If a model has to drop a driver for data reasons, estimate the auxiliary regression and quote the implied bias, so reviewers see what the surviving coefficient is absorbing."
  },
  {
    id: "reg-015",
    topic: "reg",
    tier: 1,
    format: "mcq",
    card: "reg-inference",
    q: "A quarterly NCO regression on macro drivers has a Durbin–Watson of 0.8. The developer re-runs with White heteroskedasticity-robust standard errors, sees the t-stats barely change, and writes 'inference is now robust'. What is wrong?",
    options: [
      {
        t: "White SEs fix heteroskedasticity only. Use HAC (Newey–West) SEs or model the dynamics",
        ok: true,
        why: "Correct. A DW of 0.8 signals strong positive autocorrelation, and White's estimator handles heteroskedasticity only, so the SEs are still too small. With levels regressors, also test for a spurious regression."
      },
      {
        t: "Nothing. Robust SEs correct for any violation of the error assumptions, so inference is now sound",
        why: "'Robust' is a label for a specific correction (here heteroskedasticity). It does not cover autocorrelation, endogeneity or misspecification."
      },
      {
        t: "The coefficients are now biased by the autocorrelation, so re-estimate with GLS to remove the bias",
        why: "Autocorrelation leaves OLS coefficients unbiased (absent lagged dependent variables) but makes the SEs wrong. Bias is not the problem."
      },
      {
        t: "Robust SEs should have changed a lot if the model was misspecified, so the stable t-stats are a good sign",
        why: "Stable White SEs only tell you there is little heteroskedasticity. They carry no information on serial correlation or specification."
      }
    ],
    why: "Each correction targets one assumption. White: heteroskedasticity. Newey–West: heteroskedasticity plus autocorrelation up to a lag. Clustering: dependence within groups. With levels regressors and DW this low, also test for stationarity and cointegration.",
    atWork: "In the documentation, state which assumption each SE correction addresses. With quarterly macro drivers, default to HAC, not plain White."
  },
  {
    id: "reg-016",
    topic: "reg",
    tier: 3,
    format: "flaw",
    card: "reg-inference",
    q: "An excerpt from a bank-level panel model of C&I NCO rates. Tap every line with a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Data: FR Y-14Q C&I, 28 BHCs × 40 quarters (2014Q1–2023Q4); dependent variable is the bank-level C&I NCO rate.",
        "Specification: bank fixed effects; regressors are unemployment (lag 1Q), BBB spread, and the bank's CRE concentration share.",
        "A time-invariant 'charter type' dummy is also included to capture business-model differences.",
        "Standard errors: conventional OLS. The t-statistic on unemployment is 6.8 (about 1,070 observations).",
        "Hausman test rejects random effects (p < 0.01), so fixed effects are retained.",
        "The panel is unbalanced: 3 BHCs exit after 2019 mergers. Their pre-exit loss rates were in line with peers, so they are kept.",
        "Within R² = 0.34; overall R² = 0.71.",
        "Projection: bank effects held at estimated values; macro paths are the Fed severely adverse scenario variables."
      ]
    },
    flaws: [
      {
        line: 2,
        why: "A time-invariant dummy is perfectly collinear with the bank fixed effects, so it is not identified (software silently drops it or the output is meaningless). Business-model effects are already in the FE."
      },
      {
        line: 3,
        why: "Unemployment and the BBB spread are identical for all banks in a quarter, so errors are correlated across banks within a quarter. Conventional SEs treat about 1,070 observations as independent, but the macro coefficient is identified off about 40 quarters. Cluster by quarter (or use time-series-robust SEs, possibly two-way); the t-stat of 6.8 is wildly overstated."
      }
    ],
    why: "The panel trap: bank-level observations, macro-level variation. Fixed effects eat anything constant within a bank, and the macro coefficients have an effective sample size closer to the number of quarters than 1,070. The Hausman result, the within/overall R² gap, and keeping merged banks are normal practice.",
    atWork: "For every panel model, ask at which level each regressor varies, and cluster at the level where shocks are shared. Re-run the key t-stats with quarter clustering."
  },
  {
    id: "reg-017",
    topic: "reg",
    tier: 3,
    format: "chain",
    card: "reg-omit",
    q: "Validation of a subprime auto PD model. The validator has questioned the APR variable.",
    nodes: {
      start: {
        say: "Your PD model regresses 12-month default on the APR charged. The APR coefficient is +0.15 in log-odds per pp, p < 0.001. Marketing reads this as 'cutting APR cuts defaults'. Is that a fair reading?",
        options: [
          {
            t: "No. APR is set from risk information we partly can't see, so it is endogenous. A causal read needs exogenous variation, e.g. a pricing-grid change.",
            score: 2,
            why: "Right. You name the mechanism (pricing responds to risk, so the coefficient mixes reverse causality with any true affordability effect). Identification needs exogenous variation: a pricing-grid change, a cutoff discontinuity or an instrument.",
            next: "iv"
          },
          {
            t: "We controlled for FICO, LTV, income and term, so the APR coefficient is already net of risk-based pricing and can be read as a price effect.",
            score: 1,
            why: "Observed controls help, but underwriters and dealers price on soft information, collateral quirks and dealer-specific risk that you can't see. The residual correlation remains.",
            next: "ctrl"
          },
          {
            t: "It's significant at 1% and the sign is stable across vintages, so yes: cutting APR should lower defaults on the repriced book.",
            score: 0,
            why: "Significance doesn't deliver causality. The positive sign is exactly what risk-based pricing produces with no affordability effect at all.",
            next: "ctrl"
          }
        ]
      },
      ctrl: {
        say: "Suppose you hold the APR coefficient fixed. The stress model will project defaults under a scenario with higher unemployment and wider spreads. What does APR do in the projection?",
        options: [
          {
            t: "APR is a management decision, not a scenario driver. Model PD on origination risk and macro drivers, and treat repricing as a separate sensitivity.",
            score: 2,
            why: "Good. It separates what the scenario provides from what management controls, and avoids making an endogenous variable a driver. Model PD on origination risk characteristics and macro drivers; document any pricing response as its own sensitivity.",
            next: "iv"
          },
          {
            t: "Hold APR at its jump-off level for every vintage, since the scenario supplies no APR path and holding it flat is the neutral assumption.",
            score: 1,
            why: "Mechanically simple, but it freezes a variable whose relationship to risk the model hasn't identified, and still reports the coefficient as if it were causal.",
            next: "iv"
          },
          {
            t: "Forecast APR with its own macro-driven model and feed it into the PD model, so the stress path reflects the repricing response banks actually make.",
            score: 0,
            why: "That stacks one endogenous relationship on another and makes the stressed PD depend on a pricing model nobody validated.",
            next: "iv"
          }
        ]
      },
      iv: {
        say: "We have a natural experiment: a pricing-grid change in 2022Q2 that cut APR for one FICO tier at a cutoff. You used it as an instrument. The first-stage F-statistic is 4.1. Is that adequate?",
        options: [
          {
            t: "No. An F this low (well under the rule-of-thumb 10) signals a weak instrument: IV is biased toward OLS and CIs are unreliable.",
            score: 2,
            why: "Correct. A weak first stage undermines both the point estimate and the inference. Alternatives: report the reduced form, use weak-instrument-robust (Anderson–Rubin) intervals, or exploit the cutoff with a regression-discontinuity design."
          },
          {
            t: "Yes. The cutoff is a clean natural experiment and the exclusion restriction holds, so first-stage strength doesn't matter for validity.",
            score: 0,
            why: "Exclusion validity is necessary but not sufficient. With a weak first stage, even a tiny violation or sampling noise leads to large bias."
          },
          {
            t: "It is below the rule-of-thumb 10, but the sign and size look sensible, so we'll report the IV estimate with a caveat and carry on.",
            score: 1,
            why: "Disclosure is good, but you'd still base a pricing conclusion on an estimator you know is unreliable."
          }
        ]
      }
    },
    why: "Pricing and default are jointly determined: riskier borrowers get higher APRs. Observational APR coefficients are not causal. Credible identification needs exogenous variation, and strong instruments. For stress, decide whether the variable is scenario-driven or a management lever.",
    atWork: "Before using any price, limit or term variable as a PD driver, ask 'who set it, and based on what?' If the answer includes information you can't see, don't read the coefficient causally."
  },
  {
    id: "reg-018",
    topic: "reg",
    tier: 2,
    format: "mcq",
    card: "reg-inference",
    q: "A 2005–2023 quarterly NCO regression has two observations with Cook's D above 1: 2009Q1 and 2020Q2. Dropping them cuts the unemployment coefficient by 60%. What is the right conclusion?",
    options: [
      {
        t: "Keep both, report results with and without them, and flag that the slope is fragile",
        ok: true,
        why: "Correct. Influence diagnostics say the slope is not well pinned down, and these are exactly the observations a stress model needs. Report both versions and seek cross-sectional or alternative-cycle data to corroborate."
      },
      {
        t: "Drop both as outliers, since two crisis quarters distort the fit of an otherwise stable relationship",
        why: "In a stress model, the crisis quarters are the signal you are trying to model. Deleting them makes the model blind to the scenarios you will project."
      },
      {
        t: "Keep both and say nothing: R² is high, so their influence on the slope doesn't matter for the model",
        why: "A high R² is compatible with a slope that depends on two points. Validators will run the leave-out test themselves."
      },
      {
        t: "Cook's D above 1 means the residuals in those quarters are large, so the model is misspecified there",
        why: "Cook's D combines leverage and residual size. A high-leverage point can have a small residual precisely because it pulls the line towards itself."
      }
    ],
    why: "Cook's D = influence of one observation on all fitted values, a function of residual and leverage. When the key coefficient disappears without two points, the data are telling you the sensitivity is weakly identified, which matters because the scenario sits in that region.",
    atWork: "Add a leave-one-out (or leave-one-episode-out) table for each key driver coefficient to the model documentation before the validator builds it for you."
  },
  {
    id: "reg-019",
    topic: "reg",
    tier: 3,
    format: "flaw",
    card: "reg-inference",
    q: "From a deposit model selection memo. Tap every line with a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "D1: ln(total deposits) on ln(nominal GDP); quarterly 2000Q1–2023Q4; OLS.",
        "R² = 0.99 and the t-statistic on ln GDP is 61; both are cited as evidence of a strong, stable relationship.",
        "Durbin–Watson = 0.15; residuals described as 'mildly autocorrelated', with no further testing.",
        "Challenger D2: Δln(deposits) on Δln(GDP) and Δ(policy rate); R² = 0.18.",
        "D1 is selected as champion because its R² is more than five times the challenger's.",
        "The sample includes the 2020 deposit surge. We re-ran with and without 2020Q2–2021Q1, and the sensitivity is shown.",
        "Scenario input: Fed-published nominal GDP path under the severely adverse scenario.",
        "Adjusted R² is shown alongside R² for D2, which has two regressors."
      ]
    },
    flaws: [
      {
        line: 1,
        why: "Two trending series regressed in levels will deliver R² near 1 and huge t-stats even when unrelated (spurious regression). These statistics are not evidence of a stable relationship."
      },
      {
        line: 2,
        why: "DW of 0.15 is a textbook symptom of a spurious/non-cointegrated levels regression. Calling it 'mild' is wrong, and the t-statistics are meaningless until stationarity and cointegration are tested."
      },
      {
        line: 4,
        why: "R² is not comparable between a levels model and a differenced model; the dependent variables have different variance to explain. Compare out-of-sample forecast errors on the same target (e.g. growth rates)."
      }
    ],
    why: "Levels regressions on trending series produce R² near 1 and DW near 0 by construction. The fix is to test integration order and cointegration, or work in differences/an error-correction form, and select models on out-of-sample error on the same target. The 2020 sensitivity and the Fed GDP path are good practice.",
    atWork: "If R² is above 0.95 and DW is below 0.5, treat it as a red flag and re-estimate in differences before you report anything."
  },
  {
    id: "reg-020",
    topic: "reg",
    tier: 1,
    format: "num",
    card: "reg-inference",
    q: "A 40-quarter NCO regression has 6 drivers plus an intercept and R² = 0.80. What is the adjusted R²?",
    answer: 0.764,
    tol: 0.005,
    unit: "",
    why: "Adj R² = 1 − (1 − R²)(n − 1)/(n − k − 1) = 1 − 0.20 × 39/33 = 1 − 0.2364 = 0.764. Six drivers on 40 observations cost about 3.6 points of R².",
    atWork: "Report adjusted R² (or better, out-of-sample error) next to R² whenever you have more than a handful of drivers on a short quarterly sample."
  },
  {
    id: "reg-021",
    topic: "reg",
    tier: 2,
    format: "num",
    card: "reg-inference",
    q: "Two Gaussian regressions on the same 60 quarters. Model A: RSS = 12.0, k = 4 parameters (intercept included). Model B: RSS = 10.5, k = 7 parameters (intercept included). AIC = n·ln(RSS/n) + 2k and BIC = n·ln(RSS/n) + k·ln(n). By how much does BIC favor A over B (BIC_B − BIC_A)? Use ln 60 = 4.0943.",
    answer: 4.27,
    tol: 0.1,
    unit: "",
    why: "BIC_A = 60·ln(0.2) + 4·4.0943 = −96.57 + 16.38 = −80.19. BIC_B = 60·ln(0.175) + 7·4.0943 = −104.58 + 28.66 = −75.92. BIC_B − BIC_A = 4.27, so BIC prefers A. AIC_A = −88.57 and AIC_B = −90.58, so AIC prefers B by 2.0. The penalties differ at this n, and a gap of this size is not a decisive win either way.",
    atWork: "When AIC and BIC disagree, don't pick the one that suits the story. Choose on out-of-sample error and conceptual soundness, and disclose both criteria."
  },
  {
    id: "reg-022",
    topic: "reg",
    tier: 3,
    format: "flaw",
    card: "reg-inference",
    q: "From the development memo of a C&I NCO model. Tap every line with a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Candidate pool: 38 macro and market variables (levels, changes, lags 0–4).",
        "Forward stepwise selection at p < 0.05 produced a 5-variable model.",
        "Final-model p-values (from OLS output): 0.003, 0.011, 0.020, 0.030, 0.040.",
        "Fit on 2005Q1–2019Q4; holdout 2020Q1–2023Q4 gives RMSE 1.4× the in-sample RMSE.",
        "After seeing the holdout, the spread lag was moved from 2Q to 1Q and a second GDP term was added; holdout RMSE improved to 1.1×.",
        "Signs were fixed in the development plan before estimation; one candidate with the wrong sign was excluded before ranking.",
        "Only the final specification is documented; the number of specifications tried was not tracked.",
        "Rolling-window estimates of the unemployment coefficient range from 0.09 to 0.14."
      ]
    },
    flaws: [
      {
        line: 2,
        why: "These p-values come from the final model after selecting among 38 × several lag candidates. Selection inflates apparent significance, so the nominal p-values are not valid evidence. Use holdout performance and stability to judge, or adjust for the search."
      },
      {
        line: 4,
        why: "Tuning the specification on the holdout contaminates it: the 1.1× result is no longer out-of-sample. A fresh holdout, or a rolling-origin evaluation specified in advance, is needed."
      },
      {
        line: 6,
        why: "Without a log of specifications tried, nobody (including a validator) can judge how much the search inflated the result. Keep a specification ledger."
      }
    ],
    why: "Searching a large pool, then reporting final-model p-values and a holdout used for tuning, is p-hacking even without bad intent. Stepwise selection itself is common; the lack of a search log, the nominal p-values and a repaired holdout are the issues. Pre-set signs, a stable rolling coefficient and a 1.4× holdout ratio are sensible.",
    atWork: "Keep a spec ledger (every candidate, why it was tried, outcome) and lock the holdout window before development starts."
  },
  {
    id: "reg-023",
    topic: "reg",
    tier: 1,
    format: "num",
    card: "reg-inference",
    q: "You screen 20 candidate drivers, none of which truly affects NCOs, each tested independently at the 5% level. What is the chance (in %) that at least one comes out 'significant'?",
    answer: 64,
    tol: 1,
    unit: "%",
    why: "P(at least one) = 1 − 0.95²⁰ = 1 − 0.3585 = 0.6415, about 64%. Expect one false positive on average (20 × 0.05), and the chance of finding something is better than even.",
    atWork: "Count every candidate and lag you tried. If the family size is around 20 or more, require a stricter threshold or out-of-sample confirmation before you accept a driver."
  },
  {
    id: "reg-024",
    topic: "reg",
    tier: 2,
    format: "chain",
    card: "reg-omit",
    q: "A Fed horizontal review of your card NCO model. The examiner noticed a driver sign.",
    nodes: {
      start: {
        say: "Your card NCO model has a positive coefficient on real GDP growth (+0.08). In severely adverse, GDP falls and your model books lower losses from that term. How do you defend that?",
        options: [
          {
            t: "We don't defend it. Unemployment and GDP are about −0.9 correlated, so the split is unstable; we'll test alternatives and show stress paths under each.",
            score: 2,
            why: "Right. You diagnose the cause (correlation about −0.9, VIFs above 13), refuse to defend an unintuitive sign, and commit to sub-sample tests and stress paths under each fix: drop one, combine them, or constrain the sign on conceptual grounds.",
            next: "attrib"
          },
          {
            t: "It's statistically insignificant (p = 0.12), so the term is effectively zero and doesn't change the stressed projection in any meaningful way.",
            score: 1,
            why: "An insignificant estimate isn't zero. Its point value still enters the projection and offsets unemployment's contribution.",
            next: "attrib"
          },
          {
            t: "The GDP path is Fed-provided and the sign is just what the data say, so it's the scenario's behavior, not a model weakness we need to defend.",
            score: 0,
            why: "The scenario is fixed, but the model's response is your responsibility. A sign contradicting economic logic is a conceptual-soundness finding.",
            next: "attrib"
          }
        ]
      },
      attrib: {
        say: "In severely adverse, unemployment rises 5.5pp and GDP growth falls 8pp. Unemployment contributes +1.10pp of NCO (coef 0.20), and your GDP term gives −0.64pp (0.08 × −8). Net +0.46. Dropping GDP and re-estimating gives an unemployment coef of 0.12, so +0.66pp. How do you choose, and what do you submit?",
        options: [
          {
            t: "Choose on conceptual and diagnostic grounds before comparing stress outputs, disclose the +0.46 vs +0.66pp gap, overlay if unresolved.",
            score: 2,
            why: "Correct. The decision is made on principle before looking at outputs, the sensitivity is disclosed, and the residual uncertainty has a governed fallback."
          },
          {
            t: "Use whichever specification gives the higher stressed loss, because a conservative choice is easy to defend to the examiner.",
            score: 1,
            why: "Conservatism has a place, but choosing the specification by its stressed output is results-driven. The examiner will ask what principle you applied."
          },
          {
            t: "Average the two models' paths so neither specification dominates and the result sits in the middle of the range.",
            score: 1,
            why: "Averaging can be fine as a documented blend, but without explaining why neither is preferred it looks like avoiding a decision."
          },
          {
            t: "Keep the original specification; the 0.20pp difference is small relative to the portfolio's total loss.",
            score: 0,
            why: "The difference is 0.20pp on a path of about 0.5pp, roughly 40%. That is material and a reviewer will say so."
          }
        ]
      }
    },
    why: "With highly collinear drivers, individual coefficients are fragile but the combination is stable. The examiner wants to see you decide on principle, quantify the sensitivity, and not hide behind significance or the scenario provider.",
    atWork: "For every wrong-signed coefficient, attach a driver-attribution table under severely adverse and show how it changes under the alternative specification."
  },
  {
    id: "reg-025",
    topic: "reg",
    tier: 2,
    format: "flaw",
    card: "reg-omit",
    q: "From a card NCO model document with sign constraints. Tap every line with a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Model: ln(card NCO rate), 2008Q1–2023Q4; drivers: unemployment (lag 1Q), real disposable income growth, HPI growth.",
        "Sign priors were set in the development plan before estimation: unemployment (+), income growth (−), HPI growth (−).",
        "OLS gave an HPI growth coefficient of +0.011 (SE 0.013); the coefficient was overridden to −0.010 and a t-statistic of −2.4 is reported.",
        "A second unemployment lag had a small wrong-signed coefficient (−0.03, p = 0.35); it was dropped, and the stressed NCO moved by +0.04pp.",
        "Bounded least squares with all three signs enforced gives stressed NCO within 0.05pp of the unconstrained model.",
        "Income growth coefficient = −0.045 (SE 0.012).",
        "All three signs now match priors, so no further conceptual review of the drivers was performed.",
        "Scenario inputs are the Fed severely adverse variables; no management overlay."
      ]
    },
    flaws: [
      {
        line: 2,
        why: "Hand-setting a coefficient, then reporting a t-statistic that is inconsistent with the estimate's own SE (−0.010 / 0.013 = −0.77, not −2.4), is a fabrication of significance. If a sign is enforced, re-estimate under the constraint and report constrained inference (or drop the variable)."
      },
      {
        line: 6,
        why: "Right signs are necessary but not sufficient. Reviewers still expect conceptual justification of each driver, a transmission story, stability and attribution checks. 'Signs match' can be achieved by constraint and says little about soundness."
      }
    ],
    why: "Sign constraints are legitimate when they come from priors fixed beforehand and are implemented in estimation (bounded or Bayesian), with sensitivity shown. The flaws are overriding a fitted coefficient by hand and treating sign agreement as the end of validation.",
    atWork: "If you must enforce a sign, do it in the estimator, document the unconstrained result next to it, and show the stressed-loss difference."
  },
  {
    id: "reg-026",
    topic: "reg",
    tier: 1,
    format: "coef",
    card: "reg-logs",
    q: "A CRE model uses regime dummies with 2005Q1–2007Q4 (pre-crisis) as the omitted category. How do the recovery-era NCOs compare with the recession-era NCOs, all else equal?",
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
          "Dep. var: ln(CRE NCO rate)",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "About 67% lower (exp(−0.30 − 0.80) − 1)",
        ok: true,
        why: "Correct. Dummy coefficients are relative to the omitted category. The recovery–recession gap is −0.30 − 0.80 = −1.10 in logs, and exp(−1.10) = 0.333."
      },
      {
        t: "About 26% lower (exp(−0.30) − 1)",
        why: "That is recovery versus the omitted pre-crisis group, not versus recession."
      },
      {
        t: "About 30% lower",
        why: "It reads −0.30 as a percentage and compares it to the wrong baseline."
      },
      {
        t: "They can't be compared, since the recession dummy is measured against pre-crisis",
        why: "Any two categories can be compared by differencing their coefficients (the omitted category is 0). Their SE needs the covariance, but the point estimate is immediate."
      }
    ],
    why: "With the intercept in the model, K categories need K − 1 dummies, each measuring the shift from the omitted base. Differences between dummies compare non-base groups. Changing the omitted category re-labels the coefficients but not the fit.",
    atWork: "Choose the omitted category deliberately (the most common or the most natural benchmark) and report contrasts that answer the question being asked, with their standard errors."
  },
);
