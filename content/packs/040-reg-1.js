(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.cards.push(
  {
    id: "reg-logs",
    topic: "reg",
    title: "Reading log models",
    slides: [
      {
        h: "Three functional forms",
        b: "**Log-level** ln y = a + βx: a Δx multiplies y by exp(βΔx). **Level-log** y = a + β ln x: a 1% rise in x adds about β/100 units to y. **Log-log** ln y = a + β ln x: β is an elasticity, and the exact effect of a g% move is (1+g)^β − 1."
      },
      {
        h: "Approximation drift",
        b: "'β × Δx ≈ % change' only holds when β·Δx is small. At 0.36 it is off by about 7 points; at 0.8 it is badly wrong. Stress scenarios are big moves, so always compute exp(β·Δx) − 1 and (1+g)^β − 1."
      },
      {
        h: "Retransformation",
        b: "OLS in logs gives E[ln y], not E[y]. exp(fitted) is closer to a median. Under normal errors, E[y] ≈ exp(fitted + σ²/2); with non-normal errors use Duan smearing. If σ² grows in stress, the correction grows too."
      }
    ]
  },
  {
    id: "reg-logit",
    topic: "reg",
    title: "Logit: odds, not probabilities",
    slides: [
      {
        h: "Coefficients live in log-odds",
        b: "A logit β is the change in ln(odds). exp(β) is an **odds ratio**, which is not a risk ratio. Only when PD is small does odds ≈ probability, and stress pushes PDs out of that zone."
      },
      {
        h: "Marginal effects move with PD",
        b: "∂p/∂x = β·p(1−p). The same β moves a 20% PD about 16 times as many percentage points as a 1% PD per unit of x. Always state the baseline. For a portfolio, average the individual effects (**AME**) or just push the scenario through each loan."
      },
      {
        h: "Bounded rates and scales",
        b: "For rates in [0,1] with zeros use a **fractional logit** (binomial quasi-likelihood, robust SEs), not OLS on ln(y). Logit and probit coefficients are on different scales (logit ≈ 1.6–1.8× probit), so compare predicted PDs, not raw betas."
      }
    ]
  },
  {
    id: "reg-omit",
    topic: "reg",
    title: "Omitted variables and collinearity",
    slides: [
      {
        h: "OVB has a formula",
        b: "Short-regression β = true β + γ·δ, where γ is the omitted variable's effect on y and δ is its slope on the included x. Sign of bias = sign(γ) × sign(δ). Say the direction out loud before you defend a coefficient."
      },
      {
        h: "Collinearity: variance, not bias",
        b: "High VIF inflates standard errors and makes signs unstable between samples. It does not bias OLS. Dropping a relevant variable to cure it *does* create OVB. Joint F-tests can reject while every t-stat is insignificant."
      },
      {
        h: "Partial vs total effects",
        b: "Each coefficient holds the others fixed. In a scenario where unemployment, GDP and HPI move together, the projection uses the sum of all terms. Quoting one β as 'the effect of unemployment' misleads, and a scenario that breaks the historical correlation can break the model."
      }
    ]
  },
  {
    id: "reg-inference",
    topic: "reg",
    title: "Standard errors and specification search",
    slides: [
      {
        h: "Fix the right problem",
        b: "White (robust) SEs fix heteroskedasticity only. Serial correlation needs HAC/Newey-West or dynamics. Weighted least squares buys efficiency, not unbiasedness. None of these repair an omitted variable or an endogenous regressor."
      },
      {
        h: "Who shares the shock?",
        b: "In a bank panel, macro variables are the same for every bank in a quarter, so errors are correlated within quarter. Clustering by bank alone can badly understate SEs; the effective sample size for a macro coefficient is closer to the number of quarters."
      },
      {
        h: "Search inflates significance",
        b: "Try 20 irrelevant candidates at 5% and P(at least one 'significant') ≈ 64%. Stepwise selection, holdout-driven tweaks and unlogged specifications make the final p-values meaningless. Log every spec tried and keep a holdout untouched."
      }
    ]
  },
  {
    id: "reg-interact",
    topic: "reg",
    title: "Interactions and importance",
    slides: [
      {
        h: "Main effects are conditional",
        b: "With x₁, x₂ and x₁×x₂, the coefficient on x₁ is its effect **when x₂ = 0**. If x₂ is FICO or LTV, zero is outside the data and the 'main effect' is an extrapolation. The slope at a relevant x₂ is β₁ + β₃·x₂."
      },
      {
        h: "Center first",
        b: "Centering x₂ at a meaningful value (portfolio mean) makes the main effect the effect for a typical borrower and cuts the correlation between main terms and the product. Fit is unchanged; interpretation improves."
      },
      {
        h: "Importance depends on the question",
        b: "Standardized betas rank drivers by effect per historical SD. A stress scenario moves each driver by its own amount, so contribution = β × scenario move. Rank on that, and attribute by driver."
      }
    ]
  },
);
self.RISKIQ.items.push(
  {
    id: "reg-001",
    topic: "reg",
    tier: 1,
    format: "coef",
    card: "reg-logs",
    q: "Your CRE model is log-log. In the scenario the CRE price index falls 20%, with vacancy unchanged. What happens to the projected NCO rate?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "Coef",
        "Std err"
      ],
      rows: [
        [
          "Intercept",
          "-3.20",
          "0.55"
        ],
        [
          "ln(CRE price index)",
          "-1.50",
          "0.30"
        ],
        [
          "Vacancy rate (pp)",
          "0.08",
          "0.03"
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
        t: "It rises by about 40% (0.8^−1.5 ≈ 1.40)",
        ok: true,
        why: "Correct. In a log-log model the effect of a price ratio of 0.8 is 0.8^(−1.5) = 1.397, so about +40%."
      },
      {
        t: "It rises by 30% (1.5 × 20%)",
        why: "That uses the elasticity as a linear rule. It is only a good approximation for small moves, and 20% is not small. The error here is about 10 points."
      },
      {
        t: "It rises by about 33% (1.5 × ln 0.8 = 0.335)",
        why: "Tempting: you correctly take the log of the price ratio, but then you read the resulting 0.335 as a percentage. It is a change in ln(NCO), so you must exponentiate: exp(0.335) = 1.40."
      },
      {
        t: "It rises by 1.5 percentage points",
        why: "The dependent variable is ln(NCO rate), so the effect is proportional, not additive in percentage points."
      }
    ],
    why: "ln y = a + β ln x ⇒ y₁/y₀ = (x₁/x₀)^β. With β = −1.5 and x₁/x₀ = 0.8: 0.8^−1.5 = 1.397. If the jump-off NCO rate is 0.50%, the projection is about 0.70%.",
    atWork: "When quoting a log-log sensitivity to management, compute the ratio form (1+g)^β − 1 for the actual scenario move and show it next to the elasticity."
  },
  {
    id: "reg-002",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-logs",
    q: "A card NCO model is level-log: the NCO rate is in percent, and the driver enters as ln(unemployment rate). Unemployment doubles from 4% to 8% in the scenario. Other drivers are unchanged. What is the projected change in NCO?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "Coef",
        "Std err"
      ],
      rows: [
        [
          "Intercept",
          "1.10",
          "0.60"
        ],
        [
          "ln(unemployment rate)",
          "0.90",
          "0.15"
        ],
        [
          "Real disposable income growth (pp)",
          "-0.08",
          "0.03"
        ],
        [
          "Dep. var: card NCO rate (%)",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "+0.62pp (0.90 × ln 2)",
        ok: true,
        why: "Correct. In a level-log model, ΔNCO = β × Δln(x) = 0.90 × ln(8/4) = 0.90 × 0.693 = 0.62pp."
      },
      {
        t: "+3.6pp (0.90 × 4pp)",
        why: "This treats the driver as if it entered in levels. The model uses ln(unemployment), so a 4pp move matters only through the ratio 8/4."
      },
      {
        t: "+0.90pp, because the coefficient is the effect of a doubling",
        why: "The coefficient is the effect of a one-unit change in the log, which is a multiplication by e ≈ 2.72, not by 2. A doubling is 0.693 of a log unit."
      },
      {
        t: "+90% on the NCO rate",
        why: "That reads it as a log-level or elasticity form. In level-log the dependent variable is a level in percent, so the output is in percentage points of NCO."
      }
    ],
    why: "Level-log: y = a + β ln x ⇒ Δy = β·ln(x₁/x₀). Here 0.90 × 0.693 = 0.624pp. The effect is concave in x: going 8% → 16% adds the same 0.62pp as 4% → 8%.",
    atWork: "Check which side of the equation carries the log before you describe a sensitivity. Say 'pp of NCO per doubling' for level-log, and '% of NCO per pp' for log-level."
  },
  {
    id: "reg-003",
    topic: "reg",
    tier: 1,
    format: "coef",
    card: "reg-logs",
    q: "An auto NCO model includes a COVID dummy for 2020Q2–2021Q1 to absorb the period when stimulus and forbearance kept losses low. What does the dummy coefficient say?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "Coef",
        "Std err"
      ],
      rows: [
        [
          "Intercept",
          "-5.10",
          "0.35"
        ],
        [
          "Unemployment rate (pp, lag 1Q)",
          "0.09",
          "0.02"
        ],
        [
          "Used-car price growth (pp, y/y)",
          "-0.04",
          "0.01"
        ],
        [
          "COVID dummy (2020Q2–2021Q1)",
          "-0.60",
          "0.15"
        ],
        [
          "Dep. var: ln(auto NCO rate)",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "NCOs ran about 45% below what the other drivers predicted",
        ok: true,
        why: "Correct. A dummy in a log-level model shifts ln(y) by β, so the multiplicative effect is exp(−0.60) − 1 = −45%."
      },
      {
        t: "NCOs were 60% lower, because the −0.60 coefficient is a proportional effect in a log model",
        why: "That reads β as a percentage. At −0.60 the shortcut is far off: exp(−0.60) = 0.549, so the shortfall is about 45%."
      },
      {
        t: "NCOs were 0.60pp lower, the dummy shifting the rate by its coefficient in every quarter",
        why: "The dependent variable is a log, so the dummy shifts the rate proportionally, not in percentage points."
      },
      {
        t: "A binary regressor cannot be read as a percentage effect; it only flags the quarters",
        why: "It can. In a log-level model the dummy's exp(β) − 1 is exactly the proportional difference between dummy = 1 and dummy = 0, holding other drivers fixed."
      }
    ],
    why: "ln y = … + β·D ⇒ y(D=1)/y(D=0) = exp(β) = exp(−0.60) = 0.549, i.e. −45%. In projections the dummy is 0, so the model assumes the stimulus-era suppression does not recur.",
    atWork: "When you add an event dummy, translate it as exp(β) − 1 in the documentation and state what the projection assumes about the dummy."
  },
  {
    id: "reg-004",
    topic: "reg",
    tier: 1,
    format: "coef",
    card: "reg-logit",
    q: "A logit auto-loan default model. A borrower currently has a 12-month PD of 2.0%. Their debt-to-income ratio rises by 10pp, nothing else changes. What is their new PD?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "Coef (log-odds)",
        "Std err"
      ],
      rows: [
        [
          "Intercept",
          "-5.30",
          "0.40"
        ],
        [
          "DTI (pp)",
          "0.04",
          "0.01"
        ],
        [
          "FICO (per 10 pts)",
          "-0.09",
          "0.02"
        ],
        [
          "Dep. var: default within 12 months",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "About 2.95%",
        ok: true,
        why: "Correct. Odds go from 0.0204 to 0.0204 × exp(0.40) = 0.0304, and PD = 0.0304 / 1.0304 = 2.95%."
      },
      {
        t: "About 2.8% (PD rises 40% in relative terms)",
        why: "That treats β·Δx = 0.40 as a proportional change in PD. 0.40 is a change in log-odds. Odds rise 49%, which is close to the PD rise only when PD is tiny (here PD rises 47.7%)."
      },
      {
        t: "About 2.4% (PD rises 0.4pp)",
        why: "That reads the 0.40 as percentage points of PD. It is a log-odds shift."
      },
      {
        t: "About 40%",
        why: "That treats 0.40 as the new probability. Coefficients apply to the log-odds scale; you need to invert the logit."
      }
    ],
    why: "Odds₀ = 0.02/0.98 = 0.02041. Odds₁ = 0.02041 × exp(0.04 × 10) = 0.02041 × 1.4918 = 0.03045. PD₁ = 0.03045/1.03045 = 2.95%. The odds ratio is 1.49, but the PD ratio is 1.48 only because the baseline is small.",
    atWork: "When you describe a logit sensitivity, say 'odds ratio' and give the PD at a named baseline. Never state an odds ratio as 'X% more likely' for a high-PD segment."
  },
  {
    id: "reg-005",
    topic: "reg",
    tier: 3,
    format: "coef",
    card: "reg-logit",
    q: "One logit model is used for two segments with the same unemployment coefficient of 0.30 per pp. Unemployment rises 3pp in the scenario. Which statement about the PD response is right?",
    exhibit: {
      type: "table",
      head: [
        "Segment",
        "Baseline 1-yr PD",
        "Unemployment coef (log-odds)"
      ],
      rows: [
        [
          "Super-prime card",
          "1%",
          "0.30"
        ],
        [
          "Subprime card",
          "20%",
          "0.30"
        ],
        [
          "Scenario",
          "Unemployment +3pp",
          "Other drivers fixed"
        ]
      ]
    },
    options: [
      {
        t: "Subprime rises ~18pp (to ~38%); super-prime ~1.4pp (to ~2.4%), though its relative rise is larger",
        ok: true,
        why: "Correct. Odds multiply by exp(0.90) = 2.46 in both. Subprime: odds 0.25 → 0.615, PD 38.1%. Super-prime: odds 0.0101 → 0.0248, PD 2.42%. Same β, very different pp moves."
      },
      {
        t: "Both segments rise by the same number of percentage points because the coefficient is the same",
        why: "The coefficient is the same in log-odds. In probability space the response is β·p(1−p), which is 16 times larger at p = 20% than at p = 1%."
      },
      {
        t: "Both PDs are multiplied by exp(0.90) = 2.46, so subprime goes to about 49% and super-prime to 2.5%",
        why: "That treats the odds ratio as a risk ratio. It only works for small p. At 20% it overshoots: the correct stressed PD is 38%."
      },
      {
        t: "Marginal effect β·p(1−p)·3 gives the exact answers: +0.9pp for super-prime and +14.4pp for subprime",
        why: "The marginal effect is a local linear approximation. For a 3pp move at a 20% baseline it understates the change (14.4pp versus the exact 18.1pp) because the logistic curve is steepening."
      }
    ],
    why: "Super-prime: odds 0.010101 × 2.4596 = 0.024845, PD 2.42% (+1.42pp, 2.4×). Subprime: odds 0.25 × 2.4596 = 0.6149, PD 38.07% (+18.1pp, 1.9×). A single β drives wildly different absolute losses, because the effect depends on where the segment starts on the curve.",
    atWork: "When a logit model feeds several segments, report stressed PDs by segment and the pp change. Do not reuse one 'odds ratio' headline across segments."
  },
  {
    id: "reg-006",
    topic: "reg",
    tier: 3,
    format: "mcq",
    card: "reg-logit",
    q: "A loan-level HELOC default logit has a highly skewed PD distribution: most loans at 0.5–2%, a tail at 15–30%. The memo reports the 'marginal effect of LTV' computed at the mean of every covariate. A validator objects. What is the best reporting and use?",
    options: [
      {
        t: "Report the average marginal effect, and for stress push the scenario through each loan and aggregate",
        ok: true,
        why: "Correct. Marginal effects depend on each loan's p(1−p). The AME averages that heterogeneity, and a scenario simulation avoids relying on a local linear approximation at all."
      },
      {
        t: "Keep the marginal effect at the covariate means: the logit coefficient is constant, so the effect on PD must be constant too",
        why: "The coefficient is constant, the probability effect is not. At the mean covariates you get the effect for a borrower who doesn't exist, and with a skewed book it can be far from the average effect."
      },
      {
        t: "Report the odds ratio instead, since it is the same for every loan and needs no baseline PD",
        why: "The odds ratio is constant but it is not the quantity that drives losses. A fixed odds ratio produces much larger absolute PD moves for riskier loans, which is exactly where the book's tail sits."
      },
      {
        t: "Use the marginal effect at the median borrower, which is robust to the skew",
        why: "The median borrower is just another point on a curved function. It's more representative than the mean in some books, but it still isn't the average of the individual effects."
      }
    ],
    why: "For a logit, ∂p/∂x = β·p(1−p). The function p(1−p) is nonlinear, so f(mean x) ≠ mean f(x). The AME averages the right thing; the scenario simulation (stress every loan, then sum) is better still because the shock is not marginal.",
    atWork: "When asked 'what is the sensitivity of the portfolio to LTV?', answer with a shifted-scenario run on the whole book, not a marginal effect at a representative loan."
  },
  {
    id: "reg-007",
    topic: "reg",
    tier: 2,
    format: "mcq",
    card: "reg-logit",
    q: "You model annual card NCO rates by segment (rates between 0% and about 12%, several segment-years at exactly 0%). Reviewers dislike OLS on the raw rate because it can predict negative values. Which approach respects the bounds and keeps the zeros?",
    options: [
      {
        t: "A fractional logit (binomial quasi-likelihood, logit link, robust SEs)",
        ok: true,
        why: "Correct. It keeps predictions in (0,1), accepts exact zeros, and is consistent as long as the conditional mean is correctly specified."
      },
      {
        t: "OLS on ln(rate), dropping the zero observations since the log is undefined there",
        why: "Dropping zeros removes exactly the benign observations, which biases the sample toward worse outcomes. Retransformation bias also appears when you go back to the rate."
      },
      {
        t: "Beta regression, which is built for rates bounded between 0 and 1",
        why: "A standard beta regression requires outcomes strictly inside (0,1), so exact zeros break it unless you add a zero-inflation component or fudge the data."
      },
      {
        t: "OLS on the raw rate, with predictions floored at zero after fitting to fix the negatives",
        why: "Flooring is an ad hoc patch. It doesn't fix the linear-in-parameters response, and under stress the linear model can overshoot or distort the shape of the response."
      }
    ],
    why: "Papke–Wooldridge fractional logit models E[y|x] = Λ(xβ) directly, handling the zeros and ones, and robust SEs cover the fact that the binomial variance is only a working assumption. Interpretation follows the logit rules: marginal effects depend on the baseline.",
    atWork: "For any bounded rate target (NCO rate, prepayment, LGD), try a fractional logit as a benchmark before defending a log transform or a floor."
  },
  {
    id: "reg-008",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-interact",
    q: "A CRE default model interacts unemployment with a high-LTV flag (LTV above 80%). Unemployment rises 1pp. By how much does the default rate rise for the high-LTV segment, holding other drivers fixed?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "Coef",
        "Std err"
      ],
      rows: [
        [
          "Intercept",
          "-5.00",
          "0.30"
        ],
        [
          "Unemployment (pp)",
          "0.10",
          "0.03"
        ],
        [
          "High-LTV flag (1 = LTV > 80%)",
          "0.40",
          "0.15"
        ],
        [
          "Unemployment × High-LTV",
          "0.06",
          "0.02"
        ],
        [
          "Dep. var: ln(default rate)",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "About 17.4% (exp(0.10 + 0.06) − 1)",
        ok: true,
        why: "Correct. For high-LTV loans the unemployment slope is the main effect plus the interaction: 0.10 + 0.06 = 0.16, and exp(0.16) = 1.174."
      },
      {
        t: "About 10.5% (exp(0.10) − 1)",
        why: "The unemployment main effect applies only where the flag is 0, i.e. LTV ≤ 80%. For high-LTV loans the slope is steeper."
      },
      {
        t: "About 6.2% (exp(0.06) − 1)",
        why: "The interaction coefficient is the *extra* slope for the flag group, not the whole slope."
      },
      {
        t: "About 75% (exp(0.10 + 0.40 + 0.06) − 1)",
        why: "The 0.40 is a level shift for the flag. It's added once whenever the loan is high-LTV and doesn't change because unemployment moves by 1pp."
      }
    ],
    why: "Slope for high-LTV = β_UR + β_UR×LTV = 0.10 + 0.06 = 0.16 per pp, so exp(0.16) − 1 = 17.4%. For low-LTV the slope is 0.10 and the rise is 10.5%.",
    atWork: "Report an interaction model as a table of slopes by group (with SEs of the sum), not as the raw main-effect coefficients."
  },
  {
    id: "reg-009",
    topic: "reg",
    tier: 3,
    format: "coef",
    card: "reg-interact",
    q: "A card PD model interacts unemployment with FICO (uncentered). The development memo says 'each 1pp of unemployment raises PD by 146%, the strongest driver in the model.' The book's mean FICO is 700. What is the effect of +1pp unemployment at the mean FICO?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "Coef",
        "Std err"
      ],
      rows: [
        [
          "Intercept",
          "2.50",
          "1.10"
        ],
        [
          "Unemployment (pp)",
          "0.90",
          "0.20"
        ],
        [
          "FICO (pts)",
          "-0.0015",
          "0.0005"
        ],
        [
          "Unemployment × FICO",
          "-0.0010",
          "0.0003"
        ],
        [
          "Dep. var: ln(PD)",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "About 22% (exp(0.90 − 0.0010 × 700) − 1)",
        ok: true,
        why: "Correct. The 0.90 is the slope for a borrower with FICO = 0. At FICO 700 the slope is 0.90 − 0.70 = 0.20, and exp(0.20) = 1.221."
      },
      {
        t: "About 146% (exp(0.90) − 1)",
        why: "That is the memo's number. The main effect is the effect when FICO = 0, a value outside any real book, so it's an extrapolation."
      },
      {
        t: "About 60%, because the interaction only partially offsets the main effect",
        why: "The offset is large: 0.0010 × 700 = 0.70 out of 0.90. There is no 'partial' hand-waving here; the slope is computed exactly."
      },
      {
        t: "It can't be determined without re-centering FICO and re-estimating",
        why: "Re-estimation with a centered variable would give the same slope at 700 with a proper SE, but the point estimate is already available from the table: β₁ + β₃·700."
      }
    ],
    why: "In y = … + β₁x + β₂z + β₃xz, the effect of x is β₁ + β₃z. With z = 700: 0.90 + (−0.0010)(700) = 0.20, so +22.1% per pp. At FICO 780 the slope is 0.12; at 620 it's 0.28. Centering FICO at 700 would make the headline coefficient 0.20.",
    atWork: "Center continuous variables in interaction terms before you present them, and make the reported 'unemployment sensitivity' the slope at a named borrower profile with its standard error."
  },
  {
    id: "reg-010",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-interact",
    q: "A colleague says unemployment is the model's most important driver because its standardized coefficient (0.36) beats the spread's (0.28). Using the scenario column, which driver contributes more to the stressed NCO rate?",
    exhibit: {
      type: "table",
      head: [
        "Driver",
        "Coef (on ln NCO)",
        "Hist. SD",
        "Std. coef",
        "Severely adverse move"
      ],
      rows: [
        [
          "Unemployment rate (pp)",
          "0.12",
          "3.0",
          "0.36",
          "+3.0pp"
        ],
        [
          "BBB–Treasury spread (pp)",
          "0.35",
          "0.8",
          "0.28",
          "+2.5pp"
        ],
        [
          "Dep. var: ln(NCO rate)",
          "",
          "",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "The spread: 0.35 × 2.5 = 0.875 log points versus 0.12 × 3.0 = 0.36",
        ok: true,
        why: "Correct. Contribution in a scenario is β × scenario move. The spread's contribution is about 2.4 times unemployment's, even though its standardized coefficient is smaller."
      },
      {
        t: "Unemployment, because a larger standardized coefficient means a larger effect",
        why: "Standardized coefficients rank importance per historical SD. The scenario moves the spread by 3.1 of its own SDs and unemployment by only 1.0 of its own, so historical SDs are the wrong scale."
      },
      {
        t: "They contribute equally, since both are statistically significant",
        why: "Significance says nothing about magnitude of contribution."
      },
      {
        t: "The spread, because its raw coefficient 0.35 is larger than 0.12",
        why: "Right driver, wrong reason. The raw betas are in different units. If the scenario had moved unemployment 10pp and the spread 0.5pp, the answer would flip."
      }
    ],
    why: "Spread: 0.35 × 2.5 = 0.875, or exp(0.875) = 2.4× the NCO rate. Unemployment: 0.12 × 3.0 = 0.36, or 1.43×. Total 1.235 log points (3.4×). The spread's scenario move is 2.5/0.8 = 3.1 SDs; unemployment's is 3.0/3.0 = 1.0 SD, so a standardized coefficient hides this.",
    atWork: "Build a driver attribution table (β × scenario move, per quarter) for every stressed path. Rank importance on that, not on standardized betas."
  },
  {
    id: "reg-011",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-omit",
    q: "A reviewer notes that none of the three unemployment lags in your NCO model is significant at 5% and suggests dropping all of them. The joint test result is below. What is the right response?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "Coef",
        "Std err",
        "t-stat"
      ],
      rows: [
        [
          "Unemployment (lag 0)",
          "0.30",
          "0.22",
          "1.36"
        ],
        [
          "Unemployment (lag 1)",
          "0.25",
          "0.21",
          "1.19"
        ],
        [
          "Unemployment (lag 2)",
          "0.20",
          "0.23",
          "0.87"
        ],
        [
          "Joint F-test, all 3 lags = 0",
          "F(3, 52) = 9.4",
          "p < 0.001",
          ""
        ],
        [
          "Correlation between adjacent lags",
          "0.96",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "Keep the block: the lags are jointly significant. Test their sum, or smooth the lag structure",
        ok: true,
        why: "Correct. The 0.96 correlation between adjacent lags inflates each SE, so individual t-stats are uninformative. The combined effect (sum ≈ 0.75) is well determined; a distributed-lag restriction or a single smoothed term is the usual remedy."
      },
      {
        t: "Drop all three: none is individually significant at 5%, so none earns a place in the model",
        why: "Individual t-tests are the wrong test for a block of collinear regressors. Dropping them removes the model's main macro channel and produces severe omitted-variable bias elsewhere."
      },
      {
        t: "Keep only lag 0, which has the largest t-stat, and drop lags 1 and 2 to remove the collinearity",
        why: "Picking the biggest t-stat is a results-driven choice. Lag 0 would then absorb the other lags' effects, and the timing structure would be distorted."
      },
      {
        t: "The joint F-test is not valid here because the regressors are 0.96 correlated, so rely on the individual t-stats",
        why: "The joint F-test remains valid under collinearity. What collinearity destroys is the individual coefficients' precision, not the joint test."
      }
    ],
    why: "Collinearity inflates the variance of each coefficient but not the variance of their sum or of the joint test. 'Jointly significant, individually insignificant' is the classic signature. Rule: test the block, report the sum.",
    atWork: "When a validator challenges lag terms on t-stats, answer with the joint F-test and the sum of lag coefficients with its SE."
  },
  {
    id: "reg-012",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-omit",
    q: "Dropping 2020–2023 from the sample flips the GDP growth coefficient from positive (wrong sign) to negative while unemployment moves modestly. A reviewer asks what you conclude and what you do about it.",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "2005–2023",
        "2005–2019",
        "VIF"
      ],
      rows: [
        [
          "Unemployment (pp)",
          "0.24 (0.09)",
          "0.17 (0.08)",
          "14.2"
        ],
        [
          "Real GDP growth (pp, y/y)",
          "+0.08 (0.06)",
          "-0.15 (0.07)",
          "13.1"
        ],
        [
          "HPI growth (pp, y/y)",
          "-0.03 (0.01)",
          "-0.03 (0.01)",
          "2.4"
        ],
        [
          "Corr(unemployment, GDP growth)",
          "-0.91",
          "-0.88",
          ""
        ],
        [
          "Dep. var: ln(NCO rate)",
          "",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "The split is unstable, a collinearity symptom. Choose drivers on conceptual grounds, then test stressed-loss sensitivity",
        ok: true,
        why: "Correct. High VIF and sign instability say the two coefficients are individually poorly identified. What matters is the combined effect, so pick one representation (or one combined indicator) conceptually, then test stability and whether the stress projection is robust to the choice."
      },
      {
        t: "VIFs above 10 show the OLS assumptions are violated, so the coefficients are biased and the model must be rebuilt",
        why: "Collinearity does not bias OLS. It inflates variance and makes estimates sample-sensitive. Bias comes from omitted variables or endogeneity."
      },
      {
        t: "Collinearity only affects forecasts, not coefficient interpretation, so keep both as estimated and cite the full-sample fit",
        why: "It's the reverse. Collinearity wrecks coefficient interpretation. Forecasting is fine only if scenario paths preserve the historical correlation, and a stress scenario may not."
      },
      {
        t: "Drop GDP growth because it has the wrong sign in the full sample, and re-estimate on 2005–2023 without it",
        why: "Dropping on sign alone is results-driven. Also, dropping a relevant correlated variable can bias unemployment's coefficient. The choice needs a conceptual justification and a sensitivity run."
      }
    ],
    why: "With a −0.9 correlation the two variables carry nearly the same information. The regression can't tell their effects apart, so each flips between samples. The stable quantity is the combination.",
    atWork: "Rerun the model on two sub-samples and compare coefficients and stressed paths. If the stress result moves materially, document it and consider an overlay."
  },
  {
    id: "reg-013",
    topic: "reg",
    tier: 1,
    format: "mcq",
    card: "reg-omit",
    q: "Your CRE NCO regression includes unemployment but omits CRE price growth. In the data, higher unemployment goes with falling CRE prices, and falling prices raise NCOs. In which direction is the unemployment coefficient biased?",
    options: [
      {
        t: "Upward: it soaks up part of the omitted price effect",
        ok: true,
        why: "Correct. Bias = γ·δ. The omitted variable's effect on NCO (price growth, γ < 0) times its slope on unemployment (δ < 0) is positive, so the coefficient overstates the pure unemployment effect."
      },
      {
        t: "Downward: price growth's effect works against unemployment and partly cancels it",
        why: "That mixes up the signs. Both links are negative (prices fall with unemployment, and falling prices raise NCO), so the two negatives multiply to a positive bias."
      },
      {
        t: "No bias, because price growth is not a variable of interest in the model",
        why: "OVB doesn't depend on whether you care about the omitted variable. It depends on the omitted variable being correlated with an included one and also driving the outcome."
      },
      {
        t: "Cannot say without the omitted variable's coefficient estimate and its correlation",
        why: "You only need the signs of the two relationships for direction; magnitude needs estimates."
      }
    ],
    why: "Short-regression β = β_long + γ·δ. Here γ (price growth on NCO) < 0 and δ (price growth on unemployment) < 0, so the bias is positive. For projection under a scenario with history-like co-movement, the short model may still forecast acceptably, but the attribution to unemployment is wrong.",
    atWork: "For every key coefficient in a model review, write the sign of γ·δ for the most important omitted driver. If the bias runs the same way as the result you want, say so."
  },
);
