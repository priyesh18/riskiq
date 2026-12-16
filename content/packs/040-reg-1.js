(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.cards.push(
  {
    id: "reg-logs",
    topic: "reg",
    title: "Reading log models",
    slides: [
      {
        h: "Three model shapes",
        b: "**Log-level:** ln y = a + βx. A change Δx multiplies y by exp(βΔx). **Level-log:** y = a + β ln x. A 1% rise in x adds about β/100 to y. **Log-log:** ln y = a + β ln x. β is an elasticity. A g% move in x changes y by (1+g)^β − 1."
      },
      {
        h: "Shortcuts break on big moves",
        b: "The rule 'β × Δx ≈ % change' works only when β × Δx is small. At 0.36 it is off by about 7 points. At 0.8 it is badly wrong. Stress scenarios are big moves. So use the exact form: exp(β × Δx) − 1."
      },
      {
        h: "Converting back to levels",
        b: "A model in logs predicts the average of ln y, not the average of y. Taking exp of the prediction gives something closer to the median. Under normal errors, E[y] ≈ exp(fitted + σ²/2). Other error shapes need Duan smearing. In stress, σ² can grow, so the correction grows too."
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
        b: "A logit coefficient β is the change in the log of the odds. exp(β) is an **odds ratio**. An odds ratio is not a risk ratio. Odds and probability are nearly equal only when PD is small. Stress pushes PDs out of that small range."
      },
      {
        h: "Marginal effects move with PD",
        b: "The effect on PD is β·p(1−p). The same β moves a 20% PD about 16 times as many points as a 1% PD. Always state the starting PD. For a portfolio, average the loan-by-loan effects (**AME**), or push the scenario through each loan."
      },
      {
        h: "Bounded rates and scales",
        b: "For rates between 0 and 1 that include zeros, use a **fractional logit** with robust standard errors (SEs). Do not use OLS on ln(y). Logit coefficients are about 1.6 to 1.8 times probit ones. So compare predicted PDs, not raw coefficients."
      }
    ]
  },
  {
    id: "reg-omit",
    topic: "reg",
    title: "Omitted variables and collinearity",
    slides: [
      {
        h: "Omitted variable bias has a formula",
        b: "A short regression's β = true β + γ·δ. Here γ is the missing variable's effect on y. δ is its slope on the variable you kept. The bias has the sign of γ times δ. State that direction before you defend a coefficient."
      },
      {
        h: "Collinearity: variance, not bias",
        b: "Collinearity means inputs move together. High variance inflation factor (VIF) values make standard errors larger. Signs can then flip between samples. Collinearity does not bias OLS. Dropping a needed variable to fix it does cause bias."
      },
      {
        h: "Partial vs total effects",
        b: "Each coefficient holds the other inputs fixed. In a scenario, unemployment, GDP and house prices (HPI) move together. The projection adds up all the terms. Quoting one coefficient as 'the effect of unemployment' misleads."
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
        b: "White (robust) standard errors fix only uneven error spread. Errors linked over time need HAC (Newey-West) standard errors, or a dynamic model. Weighted least squares gives efficiency, not unbiasedness. None of these fix a missing variable."
      },
      {
        h: "Who shares the shock?",
        b: "In a bank panel, macro inputs are the same for every bank in a quarter. So errors are linked within each quarter. Clustering by bank alone can understate standard errors badly. For a macro coefficient, the real sample size is about the number of quarters."
      },
      {
        h: "Search inflates significance",
        b: "Try 20 irrelevant inputs at 5% significance. The chance that at least one looks significant is about 64%. Stepwise selection, tweaks driven by the holdout test, and unlogged models make p-values meaningless. Log every model you try."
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
        b: "With x₁, x₂ and x₁×x₂, the x₁ coefficient is its effect **when x₂ = 0**. If x₂ is FICO or LTV, zero is outside the data. So the 'main effect' is an extrapolation. The slope at a real x₂ is β₁ + β₃·x₂."
      },
      {
        h: "Center first",
        b: "Center x₂ at a useful value, such as the portfolio average. Then the main effect is the effect for a typical borrower. Centering also reduces correlation between the main terms and the product. The fit does not change. The meaning becomes clearer."
      },
      {
        h: "Importance depends on the question",
        b: "Standardized coefficients rank drivers by effect per historical standard deviation (SD). A stress scenario moves each driver by its own amount. So contribution = β × scenario move. Rank drivers on that, and split results by driver."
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
    q: "Your commercial real estate (CRE) model is log-log. In the scenario, the CRE price index falls 20%. Vacancy stays the same. What happens to the projected net charge-off (NCO) rate?",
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
          "What the model predicts: ln(CRE NCO rate)",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "It rises by about 40% (0.8^−1.5 ≈ 1.40)",
        ok: true,
        why: "Correct. In a log-log model, a price ratio of 0.8 has effect 0.8^(−1.5) = 1.397. So NCO rises about 40%."
      },
      {
        t: "It rises by 30% (1.5 × 20%)",
        why: "This uses the elasticity as a simple rule. That works only for small moves. A 20% move is not small. The error here is about 10 points."
      },
      {
        t: "It rises by about 33% (1.5 × ln 0.8 = 0.335)",
        why: "This is tempting. You take the log of the price ratio correctly. But then you read 0.335 as a percentage. It is a change in ln(NCO). You must use exp(0.335) = 1.40."
      },
      {
        t: "It rises by 1.5 percentage points",
        why: "The model predicts the log of the rate. So the effect is a multiple, not a number of percentage points."
      }
    ],
    simple: "In a log-log model, a percent change in price multiplies the result. A 20% price fall lifts the NCO rate by about 40%, not 30%.",
    why: "In a log-log model, y₁/y₀ = (x₁/x₀)^β. Here β = −1.5 and x₁/x₀ = 0.8. So 0.8^−1.5 = 1.397. From a starting NCO rate of 0.50%, the projection is about 0.70%.",
    atWork: "When you quote a log-log sensitivity, compute the exact ratio for the scenario move: (1+g)^β − 1. Show it next to the elasticity."
  },
  {
    id: "reg-002",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-logs",
    q: "A card net charge-off (NCO) model is level-log. The NCO rate is in percent. The driver enters as the natural log (ln) of unemployment. Unemployment doubles from 4% to 8%. Other drivers do not change. What is the projected change in NCO?",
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
          "What the model predicts: card NCO rate (%)",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "+0.62pp (0.90 × ln 2)",
        ok: true,
        why: "Correct. In a level-log model, change in NCO = β × change in ln(x). So 0.90 × ln(8/4) = 0.90 × 0.693 = 0.62pp."
      },
      {
        t: "+3.6pp (0.90 × 4pp)",
        why: "This treats unemployment as if it entered in levels. The model uses its log. So a 4-point move matters only through the ratio 8/4."
      },
      {
        t: "+0.90pp, because the coefficient is the effect of a doubling",
        why: "The coefficient is the effect of one unit of log change. That is a multiple of e, about 2.72, not 2. A doubling is only 0.693 log units."
      },
      {
        t: "+90% on the NCO rate",
        why: "This reads the model as log-level or elasticity. In level-log, the output is a level in percent. So the answer is in points of NCO, not a percent change."
      }
    ],
    simple: "This model uses the log of unemployment. Doubling unemployment adds 0.90 × ln 2, about 0.62 points, to the NCO rate.",
    why: "In a level-log model, Δy = β × ln(x₁/x₀). Here 0.90 × 0.693 = 0.624pp. The effect depends on the ratio, not the size. Going from 8% to 16% adds the same 0.62pp as 4% to 8%.",
    atWork: "Before you describe a sensitivity, check which side has the log. Say 'pp of NCO per doubling' for level-log. Say '% of NCO per pp' for log-level."
  },
  {
    id: "reg-003",
    topic: "reg",
    tier: 1,
    format: "coef",
    card: "reg-logs",
    q: "An auto NCO model has a COVID dummy for 2020Q2 to 2021Q1. A dummy is a 0-or-1 flag. That period had stimulus payments and loan forbearance, which kept losses low. What does the dummy coefficient say?",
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
          "What the model predicts: ln(auto NCO rate)",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "NCOs ran about 45% below what the other drivers predicted",
        ok: true,
        why: "Correct. A dummy in a log-level model shifts ln(y) by β. So the multiplier is exp(−0.60) − 1 = −45%."
      },
      {
        t: "NCOs were 60% lower, because the −0.60 coefficient is a proportional effect in a log model",
        why: "This reads β as a percentage. At −0.60 that shortcut is far off. exp(−0.60) = 0.549, so the shortfall is about 45%."
      },
      {
        t: "NCOs were 0.60pp lower, the dummy shifting the rate by its coefficient in every quarter",
        why: "The model output is a log. So the dummy changes the rate by a multiple, not by points."
      },
      {
        t: "A 0-or-1 flag cannot be read as a percentage effect; it only marks the quarters",
        why: "It can. In a log-level model, exp(β) − 1 is the exact difference between dummy = 1 and dummy = 0. Other drivers stay fixed."
      }
    ],
    simple: "In a log model, a 0-or-1 flag works as a multiplier. Here exp(−0.60) is 0.549, so NCOs ran about 45% lower in that period.",
    why: "ln y = … + β·D, so y(D=1) / y(D=0) = exp(β) = exp(−0.60) = 0.549. That is −45%. In projections the dummy is 0. So the model assumes the stimulus effect does not return.",
    atWork: "When you add an event dummy, write its effect as exp(β) − 1. State what the projection assumes about the dummy."
  },
  {
    id: "reg-004",
    topic: "reg",
    tier: 1,
    format: "coef",
    card: "reg-logit",
    q: "A logit model predicts auto-loan default. A borrower's 12-month probability of default (PD) is 2.0%. Their debt-to-income ratio (DTI) rises by 10 points. Nothing else changes. What is their new PD?",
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
          "What the model predicts: default within 12 months",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "About 2.95%",
        ok: true,
        why: "Correct. Odds go from 0.0204 to 0.0204 × exp(0.40) = 0.0304. Then PD = 0.0304 / 1.0304 = 2.95%."
      },
      {
        t: "About 2.8% (PD rises 40% in relative terms)",
        why: "This treats the 0.40 as a percent change in PD. But 0.40 is a change in log-odds. Odds rise 49%. PD rises 47.7%, close only because PD is small."
      },
      {
        t: "About 2.4% (PD rises 0.4pp)",
        why: "This reads the 0.40 as percentage points of PD. But 0.40 is a shift in log-odds."
      },
      {
        t: "About 40%",
        why: "This treats 0.40 as the new probability. Coefficients apply to the log-odds scale. You must convert back to a probability."
      }
    ],
    simple: "The model works in odds, not directly in probabilities. A 10-point rise in DTI adds 0.40 to the log-odds. That lifts PD from 2.0% to 2.95%.",
    why: "Odds₀ = 0.02 / 0.98 = 0.02041. Odds₁ = 0.02041 × exp(0.04 × 10) = 0.02041 × 1.4918 = 0.03045. PD₁ = 0.03045 / 1.03045 = 2.95%. The odds ratio is 1.49. The PD ratio is only 1.48, because the starting PD is small.",
    atWork: "When you describe a logit sensitivity, say 'odds ratio' and give the PD at a named starting point. Never say 'X% more likely' for a high-PD segment."
  },
  {
    id: "reg-005",
    topic: "reg",
    tier: 3,
    format: "coef",
    card: "reg-logit",
    q: "One logit model covers two segments. Both have the same unemployment coefficient, 0.30 per point. Unemployment rises 3 points in the scenario. Which statement about the PD response is right?",
    exhibit: {
      type: "table",
      head: [
        "Segment",
        "Starting 1-year PD",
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
          "Unemployment +3 points",
          "Other drivers fixed"
        ]
      ]
    },
    options: [
      {
        t: "Subprime rises ~18 points (to ~38%); super-prime ~1.4 points (to ~2.4%), though its relative rise is larger",
        ok: true,
        why: "Correct. Odds multiply by exp(0.90) = 2.46 in both groups. Subprime: odds 0.25 → 0.615, PD 38.1%. Super-prime: odds 0.0101 → 0.0248, PD 2.42%. Same coefficient, very different point moves."
      },
      {
        t: "Both segments rise by the same number of percentage points because the coefficient is the same",
        why: "The coefficient is the same on the log-odds scale. But the PD effect is β × p × (1 − p). That is about 16 times larger at p = 20% than at p = 1%."
      },
      {
        t: "Both PDs are multiplied by exp(0.90) = 2.46, so subprime goes to about 49% and super-prime to 2.5%",
        why: "This treats the odds ratio as a risk ratio. That works only for small PDs. At 20% it overshoots. The correct stressed PD is 38%."
      },
      {
        t: "Marginal effect β·p(1−p)·3 gives the exact answers: +0.9 points for super-prime and +14.4 points for subprime",
        why: "The marginal effect is a local straight-line guess. For a 3-point move from 20%, it understates the change. It gives 14.4 points, not the exact 18.1, because the curve gets steeper."
      }
    ],
    simple: "The same coefficient multiplies the odds in both segments. A 20% PD has more room to move, so it rises far more in points.",
    why: "Super-prime: odds 0.010101 × 2.4596 = 0.024845, PD 2.42% (+1.42 points, 2.4×). Subprime: odds 0.25 × 2.4596 = 0.6149, PD 38.07% (+18.1 points, 1.9×). One coefficient gives very different losses. The effect depends on where each segment starts.",
    atWork: "When one logit model feeds several segments, report stressed PDs and point changes by segment. Do not reuse one odds ratio for all segments."
  },
  {
    id: "reg-006",
    topic: "reg",
    tier: 3,
    format: "mcq",
    card: "reg-logit",
    q: "A home equity line of credit (HELOC) default logit has a skewed PD spread. Most loans sit at 0.5 to 2%. A tail sits at 15 to 30%. The memo reports the 'marginal effect of loan-to-value (LTV)', computed at the average of every input. A validator objects. What is the best way to report and use it?",
    options: [
      {
        t: "Report the average marginal effect, and for stress push the scenario through each loan and aggregate",
        ok: true,
        why: "Correct. A marginal effect depends on each loan's p(1−p). The average marginal effect (AME) averages that spread. Running the scenario on each loan avoids a straight-line guess."
      },
      {
        t: "Keep the marginal effect at the average inputs. The coefficient is fixed, so the PD effect is fixed too",
        why: "The coefficient is fixed, but the PD effect is not. At average inputs you get the effect for a borrower who does not exist. With a skewed book, that can be far from the true average."
      },
      {
        t: "Report the odds ratio instead, since it is the same for every loan and needs no starting PD",
        why: "The odds ratio is fixed, but it is not what drives losses. A fixed odds ratio gives much bigger PD moves for riskier loans. Those loans sit in the tail."
      },
      {
        t: "Use the marginal effect at the median borrower, which is robust to the skew",
        why: "The median borrower is just one point on a curved function. It can be more typical than the average. But it is still not the average of the individual effects."
      }
    ],
    simple: "A logit's effect on PD depends on each loan's starting PD. So average the loan-by-loan effects, or run the stress on every loan and add up the results.",
    why: "For a logit, ∂p/∂x = β·p(1−p). The function p(1−p) is curved, so f(average x) is not the average of f(x). The AME averages the right thing. A full scenario run on each loan is better still, because a stress is a large move.",
    atWork: "When asked how sensitive the portfolio is to LTV, run the shifted scenario on the whole book. Do not quote a marginal effect for one typical loan."
  },
  {
    id: "reg-007",
    topic: "reg",
    tier: 2,
    format: "mcq",
    card: "reg-logit",
    q: "You model annual card NCO rates by segment. Rates sit between 0% and about 12%. Several segment-years are exactly 0%. Reviewers dislike ordinary least squares (OLS) on the raw rate, because it can predict negative rates. Which approach keeps predictions in bounds and handles the zeros?",
    options: [
      {
        t: "A fractional logit (a logit model for rates, with robust standard errors)",
        ok: true,
        why: "Correct. It keeps predictions between 0 and 1. It accepts exact zeros. It is consistent if the model for the average outcome is right."
      },
      {
        t: "OLS on ln(rate), dropping the zero observations since the log is undefined there",
        why: "Dropping zeros removes the good cases. That biases the sample toward worse outcomes. Converting back to the rate also adds bias."
      },
      {
        t: "Beta regression, which is built for rates bounded between 0 and 1",
        why: "Standard beta regression needs values strictly between 0 and 1. Exact zeros break it, unless you add extra parts or change the data."
      },
      {
        t: "OLS on the raw rate, with predictions floored at zero after fitting to fix the negatives",
        why: "Flooring is an ad hoc patch. It does not fix the straight-line shape. Under stress, a linear model can overshoot or distort the response."
      }
    ],
    simple: "A fractional logit keeps predictions between 0 and 1, and it handles exact zeros. Straight-line models can predict negative rates, so reviewers reject them.",
    why: "The Papke–Wooldridge fractional logit models the average outcome, E[y|x], directly. It handles zeros and ones. Robust standard errors cover the fact that the binomial variance is only an assumption. Effects depend on the starting rate.",
    atWork: "For any bounded rate target (NCO rate, prepayment rate, loss given default (LGD)), try a fractional logit as a benchmark. Do this before defending a log transform or a floor."
  },
  {
    id: "reg-008",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-interact",
    q: "A commercial real estate (CRE) default model has an interaction. Unemployment is interacted with a high loan-to-value (LTV) flag. The flag is 1 when LTV is above 80%. Unemployment rises 1 point. By how much does the default rate rise for high-LTV loans, holding other drivers fixed?",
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
          "What the model predicts: ln(default rate)",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "About 17.4% (exp(0.10 + 0.06) − 1)",
        ok: true,
        why: "Correct. For high-LTV loans, the unemployment slope is the main effect plus the interaction. That is 0.10 + 0.06 = 0.16. Then exp(0.16) = 1.174."
      },
      {
        t: "About 10.5% (exp(0.10) − 1)",
        why: "The main unemployment effect applies only when the flag is 0. That means LTV is 80% or less. High-LTV loans have a steeper slope."
      },
      {
        t: "About 6.2% (exp(0.06) − 1)",
        why: "The interaction term is the extra slope for the flag group. It is not the whole slope."
      },
      {
        t: "About 75% (exp(0.10 + 0.40 + 0.06) − 1)",
        why: "The 0.40 is a level shift for the flag. It is added once for high-LTV loans. It does not change when unemployment moves by 1 point."
      }
    ],
    simple: "For high-LTV loans, the unemployment effect is bigger. Add the main effect and the interaction together. That gives 0.16 per point, about 17.4% growth.",
    why: "The slope for high-LTV loans = 0.10 + 0.06 = 0.16 per point. So exp(0.16) − 1 = 17.4%. For low-LTV loans the slope is 0.10. The rise is 10.5%.",
    atWork: "Report an interaction model as a table of slopes by group, with standard errors. Do not present raw main-effect coefficients alone."
  },
  {
    id: "reg-009",
    topic: "reg",
    tier: 3,
    format: "coef",
    card: "reg-interact",
    q: "A card PD model interacts unemployment with FICO score, and FICO is not centered. The development memo says: 'each 1 point of unemployment raises PD by 146%, the strongest driver.' The book's average FICO is 700. What is the effect of +1 point of unemployment at FICO 700?",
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
          "What the model predicts: ln(PD)",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "About 22% (exp(0.90 − 0.0010 × 700) − 1)",
        ok: true,
        why: "Correct. The 0.90 is the slope when FICO = 0. At FICO 700 the slope is 0.90 − 0.70 = 0.20. Then exp(0.20) = 1.221."
      },
      {
        t: "About 146% (exp(0.90) − 1)",
        why: "That is the memo's number. The main effect is the slope at FICO = 0. No real borrower has that score, so it is an extrapolation."
      },
      {
        t: "About 60%, because the interaction only partially offsets the main effect",
        why: "The offset is large. 0.0010 × 700 = 0.70, out of 0.90. The slope can be computed exactly, so no partial guess is needed."
      },
      {
        t: "It cannot be determined without re-centering FICO and re-estimating",
        why: "Re-estimating would give the same slope at 700, with a proper standard error. But the number is already in the table: β₁ + β₃ × 700."
      }
    ],
    simple: "The unemployment effect depends on FICO. At FICO 700, the slope is 0.20 per point, not 0.90. That gives about 22%, not 146%.",
    why: "In y = … + β₁x + β₂z + β₃xz, the effect of x is β₁ + β₃z. With z = 700: 0.90 + (−0.0010)(700) = 0.20. So the rise is +22.1% per point. At FICO 780 the slope is 0.12. At 620 it is 0.28. Centering FICO at 700 would make the headline coefficient 0.20.",
    atWork: "Center continuous inputs in interaction terms before you present them. Report unemployment sensitivity as the slope at a named borrower profile, with its standard error."
  },
  {
    id: "reg-010",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-interact",
    q: "A colleague says unemployment is the model's most important driver. Its standardized coefficient is 0.36. The spread's is 0.28. Using the scenario column, which driver contributes more to the stressed NCO rate?",
    exhibit: {
      type: "table",
      head: [
        "Driver",
        "Coef (on ln NCO)",
        "Historical SD",
        "Std. coef",
        "Severely adverse scenario move"
      ],
      rows: [
        [
          "Unemployment rate (pp)",
          "0.12",
          "3.0",
          "0.36",
          "+3.0 points"
        ],
        [
          "BBB–Treasury spread (pp)",
          "0.35",
          "0.8",
          "0.28",
          "+2.5 points"
        ],
        [
          "What the model predicts: ln(NCO rate)",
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
        why: "Correct. A driver's contribution in a scenario is β × scenario move. The spread's contribution is about 2.4 times unemployment's. Its standardized coefficient is smaller, but its scenario move is larger."
      },
      {
        t: "Unemployment, because a larger standardized coefficient means a larger effect",
        why: "Standardized coefficients rank importance per historical SD. The scenario moves the spread by 3.1 of its own SDs. It moves unemployment by only 1.0 of its own. So historical SDs are the wrong scale."
      },
      {
        t: "They contribute equally, since both are statistically significant",
        why: "Significance shows whether an effect is likely real. It does not show how big the contribution is."
      },
      {
        t: "The spread, because its raw coefficient 0.35 is larger than 0.12",
        why: "Right driver, wrong reason. The raw coefficients are in different units. If the scenario moved unemployment 10 points and the spread 0.5 points, the answer would flip."
      }
    ],
    simple: "Contribution equals the coefficient times the scenario move. The spread moves more in this scenario, so it adds more to stressed NCOs.",
    why: "Spread: 0.35 × 2.5 = 0.875, so exp(0.875) = 2.4 times the NCO rate. Unemployment: 0.12 × 3.0 = 0.36, so 1.43 times. Total 1.235 log points, about 3.4 times. The spread moves 2.5 / 0.8 = 3.1 of its own SDs. Unemployment moves 3.0 / 3.0 = 1.0 SD.",
    atWork: "For every stressed path, build a driver table: coefficient × scenario move, by quarter. Rank drivers on that, not on standardized coefficients."
  },
  {
    id: "reg-011",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-omit",
    q: "A reviewer notes that none of the three unemployment lags in your NCO model is significant at 5%. A lag is the value from an earlier quarter. They suggest dropping all three. The joint test is below. What is the right response?",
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
          "Correlation between neighboring lags",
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
        why: "Correct. A 0.96 correlation between neighboring lags inflates each standard error. So single t-stats say little. The sum (about 0.75) is well measured. A restriction across lags is the usual fix."
      },
      {
        t: "Drop all three: none is individually significant at 5%, so none earns a place in the model",
        why: "Single t-tests are the wrong test for a group of overlapping inputs. Dropping them removes the main macro channel. That causes serious omitted-variable bias elsewhere."
      },
      {
        t: "Keep only lag 0, which has the largest t-stat, and drop lags 1 and 2 to remove the collinearity",
        why: "Picking the biggest t-stat is a choice driven by results. Lag 0 would then absorb the other lags' effects. The timing pattern would be distorted."
      },
      {
        t: "The joint F-test is not valid here because the regressors are 0.96 correlated, so rely on the individual t-stats",
        why: "The joint F-test still works under collinearity. Collinearity damages the precision of single coefficients, not the joint test."
      }
    ],
    simple: "When inputs move together, single t-stats are unreliable. A joint test checks the whole group at once. Here the group is significant, so keep it.",
    why: "Collinearity inflates the variance of each coefficient. It does not inflate the variance of their sum, or of the joint test. Jointly significant but individually insignificant is the classic sign. The rule: test the group, then report the sum.",
    atWork: "When a validator challenges lag terms using t-stats, answer with the joint F-test. Also give the sum of the lag coefficients, with its standard error."
  },
  {
    id: "reg-012",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-omit",
    q: "Dropping 2020 to 2023 from the sample flips the GDP growth coefficient. It goes from positive, the wrong sign, to negative. Unemployment changes only a little. A reviewer asks what you conclude and what you do about it.",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "2005–2023",
        "2005–2019",
        "VIF (variance inflation factor)"
      ],
      rows: [
        [
          "Unemployment (pp)",
          "0.24 (0.09)",
          "0.17 (0.08)",
          "14.2"
        ],
        [
          "Real GDP growth (pp, year on year)",
          "+0.08 (0.06)",
          "-0.15 (0.07)",
          "13.1"
        ],
        [
          "House price index (HPI) growth (pp, year on year)",
          "-0.03 (0.01)",
          "-0.03 (0.01)",
          "2.4"
        ],
        [
          "Correlation: unemployment and GDP growth",
          "-0.91",
          "-0.88",
          ""
        ],
        [
          "What the model predicts: ln(NCO rate)",
          "",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "The results are unstable. This is a sign of collinearity. Pick drivers for sound economic reasons, then test stressed-loss sensitivity",
        ok: true,
        why: "Correct. High VIF and flipping signs show the two coefficients are poorly identified. What matters is their combined effect. Pick one representation for sound reasons, then test whether the stress path holds up."
      },
      {
        t: "VIFs above 10 show the OLS assumptions are violated, so the coefficients are biased and the model must be rebuilt",
        why: "Collinearity does not bias OLS. It inflates variance and makes estimates sensitive to the sample. Bias comes from omitted variables or from inputs linked to the error."
      },
      {
        t: "Collinearity only affects forecasts, not coefficient interpretation, so keep both as estimated and cite the full-sample fit",
        why: "It is the reverse. Collinearity ruins coefficient interpretation. Forecasts are fine only if scenario paths keep the historical correlation. A stress scenario may not."
      },
      {
        t: "Drop GDP growth because it has the wrong sign in the full sample, and re-estimate on 2005–2023 without it",
        why: "Dropping a driver on sign alone is driven by results. Dropping a correlated variable can also bias the unemployment coefficient. The choice needs an economic reason and a sensitivity test."
      }
    ],
    simple: "The two growth inputs move together, so the model cannot separate them. Their signs flip between samples. Pick drivers for economic reasons, then test the stress results.",
    why: "With a −0.9 correlation, the two variables carry nearly the same information. The regression cannot tell their effects apart, so each flips between samples. The stable quantity is their combined effect.",
    atWork: "Rerun the model on two sub-samples. Compare the coefficients and the stressed paths. If the stress result moves a lot, document it and consider a management overlay."
  },
  {
    id: "reg-013",
    topic: "reg",
    tier: 1,
    format: "mcq",
    card: "reg-omit",
    q: "Your commercial real estate (CRE) net charge-off (NCO) regression includes unemployment. It leaves out CRE price growth. In the data, higher unemployment goes with falling CRE prices. Falling prices raise NCOs. In which direction is the unemployment coefficient biased?",
    options: [
      {
        t: "Upward: it picks up part of the missing price effect",
        ok: true,
        why: "Correct. Bias = γ × δ. Here γ is the missing variable's effect on NCO (price growth, γ < 0). δ is its slope on unemployment (δ < 0). Their product is positive, so the coefficient is too high."
      },
      {
        t: "Downward: price growth's effect works against unemployment and partly cancels it",
        why: "This mixes up the signs. Both links are negative: prices fall with unemployment, and falling prices raise NCOs. Two negatives multiply to a positive bias."
      },
      {
        t: "No bias, because price growth is not a variable of interest in the model",
        why: "Bias does not depend on whether you care about the missing variable. It depends on that variable being linked to an included driver and also driving the outcome."
      },
      {
        t: "Cannot say without the missing variable's coefficient and its link to unemployment",
        why: "You only need the signs of the two links to get the direction. Size needs the estimates."
      }
    ],
    simple: "Leaving out CRE price growth pushes its effect onto unemployment. Both links have negative signs, so the bias is upward.",
    why: "A short regression's β = β_long + γ × δ. Here γ (price growth on NCO) is negative, and δ (price growth on unemployment) is negative. So the bias is positive. For a scenario like history, the short model may still forecast well. But credit for losses given to unemployment is overstated.",
    atWork: "For each key coefficient in a model review, write the sign of γ × δ for the biggest missing driver. If the bias runs the same way as the result you want, say so."
  },
);
