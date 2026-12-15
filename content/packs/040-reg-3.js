(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
  {
  "id": "reg-027",
  "topic": "reg",
  "tier": 3,
  "format": "flaw",
  "card": null,
  "q": "From a C&I net charge-off satellite model memo. Tap every line with a real problem in how dummy variables are specified or used.",
  "exhibit": {
    "type": "lines",
    "lines": [
      "Dependent variable: quarterly C&I NCO rate (logit-transformed), 2008Q1–2024Q4.",
      "Seasonality: dummies for all four calendar quarters (Q1–Q4) are included alongside the intercept.",
      "A COVID dummy equal to 1 for 2020Q2–2021Q4 absorbs the effect of government support programs on charge-offs.",
      "In the severely adverse projection the COVID dummy is set to 1 in all nine quarters, since 2020 was the most recent recession.",
      "A crisis dummy for 2008Q4–2009Q4 is added; with it, the unemployment coefficient falls from 0.21 to 0.09 and loses significance, and the dummy is kept.",
      "Portfolio energy-sector share enters as a demeaned control.",
      "Coefficients are reported with heteroskedasticity- and autocorrelation-robust standard errors.",
      "In projections, the quarter dummies take their calendar values."
    ]
  },
  "flaws": [
    {
      "line": 1,
      "why": "Four quarter dummies plus an intercept are perfectly collinear (the dummy trap). Software either fails or silently drops one, so the reported seasonal effects depend on an arbitrary omitted base. Use three dummies, or drop the intercept, and state the base quarter."
    },
    {
      "line": 3,
      "why": "The COVID dummy captures support programs that *held charge-offs down*, so its coefficient is negative. Switching it on in severely adverse imports that support into a scenario that assumes none, which lowers projected losses. A dummy is not a scenario variable. Set it to 0 in projections."
    },
    {
      "line": 4,
      "why": "A dummy over the one severe episode in the sample soaks up the variation that identifies stress sensitivity, which is why the unemployment coefficient collapses. The model then understates losses in any new severe scenario. Explain the crisis through the drivers, or show the projection both with and without the dummy."
    }
  ],
  "why": "Dummies in stress models need two checks. Are they identified (no dummy trap)? And what do they do in the projection: does switching one on or off import or remove history the scenario doesn't contain? A dummy over the only severe episode is the most dangerous of all, because it hides the stress sensitivity you are trying to estimate.",
  "atWork": "For every dummy in a stress model, write down its projection value and why. Re-run the model without any dummy that overlaps a stress episode, and compare the coefficients on the macro drivers."
},
  {
    id: "reg-028",
    topic: "reg",
    tier: 3,
    format: "coef",
    card: "reg-logs",
    q: "A CRE NCO model uses a linear spline in HPI year-on-year change with a knot at 0: the second term applies only when HPI change is negative. Sample range −12% to +14%. In the scenario HPI falls 15% y/y (versus flat). What happens to the NCO rate, holding other drivers fixed?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "Coef",
        "Std err"
      ],
      rows: [
        [
          "HPI y/y change (pp)",
          "-0.010",
          "0.004"
        ],
        [
          "HPI y/y change × 1[change < 0] (extra slope below zero)",
          "-0.045",
          "0.015"
        ],
        [
          "Vacancy rate (pp)",
          "0.06",
          "0.02"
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
        t: "About 2.3× (+128%): exp(0.055 × 15)",
        ok: true,
        why: "Correct. Below the knot the slope is the sum of both terms: −0.010 + (−0.045) = −0.055. A 15pp fall gives 0.825 log points, which is a 2.28× multiple."
      },
      {
        t: "About 2.0× (+96%): exp(0.045 × 15), the extra slope below the knot only",
        why: "This uses only the extra-slope term. In a spline with a continuous basis, the base slope still applies below the knot."
      },
      {
        t: "About 1.16× (+16%): exp(0.010 × 15), the base slope with no kink",
        why: "That uses only the base slope, which is the effect when HPI is rising. It misses the kink."
      },
      {
        t: "About +83%, reading the 0.825 log points as a percentage",
        why: "0.825 is a change in ln(NCO). The proportional change is exp(0.825) − 1 = 128%."
      }
    ],
    why: "Slope below the knot = −0.010 + −0.045 = −0.055 per pp. Effect = exp(0.055 × 15) = exp(0.825) = 2.28. Note the scenario's −15% lies outside the −12% sample minimum, so the steep slope is partly extrapolated: the 128% rise carries parameter uncertainty (the extra slope has SE 0.015).",
    atWork: "For spline and kinked models, report the slope on each side of the knot in a table, and mark scenario points that fall outside the range where the kink was estimated."
  },
  {
    id: "reg-029",
    topic: "reg",
    tier: 2,
    format: "flaw",
    card: "reg-logs",
    q: "From a CRE NCO model memo using a cubic in unemployment. Tap every line with a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Target: ln(CRE NCO rate), 2001Q1–2023Q4 (92 obs). Driver: unemployment rate (UR); sample range 3.5%–9.9%.",
        "Residuals against UR show convexity; UR² and UR³ were added. Adjusted R² rose from 0.74 to 0.83 and AIC fell by 9.",
        "The cubic term is significant at 5% (p = 0.04); leave-one-cycle-out estimates keep the same sign.",
        "Severely adverse scenario: UR peaks at 12.5%. No extrapolation limit is applied.",
        "The fitted curve peaks at UR = 11.2% and declines beyond; projected NCO at 12.5% is 8% below its peak, which is described as 'natural saturation'.",
        "Projection horizon: 9 quarters from the jump-off; UR peaks in quarter 6.",
        "Scenario variables are taken directly from the Fed-published scenario tables.",
        "Backtest over 2019Q4–2021Q4 uses a model re-fit on data through 2019Q3; MAPE 11%."
      ]
    },
    flaws: [
      {
        line: 3,
        why: "Peak UR of 12.5% is 2.6pp beyond the highest unemployment ever observed in the sample, and no limit or sensitivity is applied. The fit says nothing about behavior out there; a polynomial's tail behavior is dictated by its highest-order term."
      },
      {
        line: 4,
        why: "A cubic turns down because of its algebra, not because of credit economics. Describing a model-produced decline in losses under higher stress as 'saturation' is an unintuitive stressed path defended without evidence. Cap at the sample peak, use a monotone form (spline with floor on slope), or apply an overlay."
      }
    ],
    why: "Adding polynomial terms to fit convexity is fine in sample, but high-order polynomials extrapolate badly. The AIC gain and a leave-one-cycle-out stability check are good evidence for the in-sample shape; the issue is applying the fit beyond the observed range.",
    atWork: "Plot the fitted response over the scenario range, mark the sample range, and check monotonicity. Impose a floor on the slope or use a monotone form for out-of-range scenario points."
  },
  {
    id: "reg-030",
    topic: "reg",
    tier: 3,
    format: "mcq",
    card: "reg-omit",
    q: "A CRE model uses appraisal-based LTV at origination, which has substantial measurement noise (appraisals are often stale or generous). The LTV coefficient is small and weakly significant, and the team concludes 'LTV barely matters for CRE losses'. What is the issue?",
    options: [
      {
        t: "Measurement error attenuates the LTV coefficient toward zero; true sensitivity is likely larger",
        ok: true,
        why: "Correct for classical error: noise in the observed LTV weakens its link to the outcome, so stress losses driven by LTV may be understated. Better measurement (updated valuations), repeated measures or an instrument can reduce the bias. If appraisal errors are not classical (systematically generous), the direction can differ."
      },
      {
        t: "Measurement error biases the coefficient away from zero, so the true LTV effect is smaller than estimated",
        why: "It's the other way for classical errors in a single regressor: the bias is toward zero (attenuation)."
      },
      {
        t: "There is no bias: with thousands of loans the appraisal errors average out, so the small coefficient is reliable",
        why: "Averaging fixes noise in the dependent variable. Noise in a regressor adds variance to x that is unrelated to y, which biases the slope no matter how large the sample."
      },
      {
        t: "It only inflates the standard error, so the coefficient is unbiased but imprecise; weak significance is the real issue",
        why: "Measurement error in the dependent variable has that effect. For regressors, the coefficient itself is biased."
      }
    ],
    why: "With x* = x + noise, plim β̂ = β × var(x)/(var(x) + var(noise)). Other, better-measured correlated regressors also pick up some of the omitted signal, so their coefficients are biased too.",
    atWork: "When a key risk driver (LTV, DSCR, appraisal value) is a noisy measure, ask for the measurement error variance, re-estimate with a refreshed value or instrument and treat the attenuated result as a lower bound."
  },
  {
    id: "reg-031",
    topic: "reg",
    tier: 2,
    format: "num",
    card: "reg-logs",
    q: "A stress-quarter forecast from a log model of the NCO rate in basis points gives a fitted ln(NCO) of 4.60. The regression residual standard deviation is 0.50 and errors are approximately normal. What is the expected NCO rate in bp after the retransformation correction? (exp(4.60) = 99.5)",
    answer: 112.7,
    tol: 1,
    unit: "bp",
    why: "E[y] = exp(fitted + σ²/2) = exp(4.60 + 0.125) = exp(4.725) = 99.5 × exp(0.125) = 99.5 × 1.133 = 112.7bp. The naive exp(fitted) gives 99.5bp, about 12% too low.",
    atWork: "In log-model projections, state whether you report the median-type exp(fitted) or the corrected mean. For loss projections you need the mean."
  },
  {
    id: "reg-032",
    topic: "reg",
    tier: 1,
    format: "mcq",
    card: "reg-inference",
    q: "A segment-level default-rate regression has 200 cells, some with 30 obligors and some with 20,000. A developer proposes weighting by obligor count. A skeptic asks what the weights buy. What is the best answer?",
    options: [
      {
        t: "Efficiency: small cells are noisier, so down-weighting them gives more precise estimates; OLS stays unbiased",
        ok: true,
        why: "Correct. WLS with weights inversely proportional to the variance is the efficient estimator under this heteroskedasticity. Unweighted OLS remains unbiased but less precise."
      },
      {
        t: "It removes the bias that small noisy cells introduce, since their rates pull the fitted coefficients away from the truth",
        why: "Small cells add noise, not bias. OLS coefficients are unbiased if the conditional mean is right; weighting changes efficiency."
      },
      {
        t: "It makes robust standard errors unnecessary, because the weights already model the heteroskedasticity from cell size",
        why: "If the variance model is only approximately right, you still want robust SEs on top of WLS."
      },
      {
        t: "It lets the model focus on severity, since large cells hold most of the dollars and deserve more influence on the fit",
        why: "Exposure weighting does change what you estimate if the effect varies across cells, but counts weight for precision, not for severity. State whether you want efficiency or a dollar-weighted estimand."
      }
    ],
    why: "Binomial variance p(1−p)/n makes small cells noisy. WLS with weights ∝ n fixes efficiency but not bias. A secondary use is changing the estimand to dollar-weighted. Be explicit about which one you are doing.",
    atWork: "Estimate both weighted and unweighted and compare coefficients. Large differences point to heterogeneity across cell sizes, which is a specification question, not a weighting one."
  },
  {
    id: "reg-033",
    topic: "reg",
    tier: 3,
    format: "coef",
    card: "reg-inference",
    q: "A bank-level NCO panel is estimated by pooled OLS, random effects and fixed effects. The Hausman test rejects RE (χ² = 21.3, p < 0.001). What does this tell you about the CRE concentration coefficient and about how to build projections?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "Pooled OLS",
        "Random effects",
        "Fixed effects"
      ],
      rows: [
        [
          "Unemployment (pp)",
          "0.090",
          "0.088",
          "0.085"
        ],
        [
          "CRE concentration share (pp)",
          "0.045",
          "0.040",
          "0.010"
        ],
        [
          "Hausman test (RE vs FE)",
          "",
          "χ² = 21.3, p < 0.001",
          ""
        ],
        [
          "Dep. var: bank NCO rate",
          "",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "Bank effects are correlated with concentration, so RE and pooled overstate it; use FE and bank intercepts",
        ok: true,
        why: "Correct. The CRE coefficient collapses from 0.040 to 0.010 once bank effects are held fixed, so most of the pooled effect was cross-sectional selection (riskier books also hold more CRE). The macro coefficient barely moves because it doesn't vary across banks."
      },
      {
        t: "RE is more efficient, so keep it; the gap between 0.040 and 0.010 is within noise and FE just adds variance",
        why: "RE is efficient only if the effects are uncorrelated with regressors. A Hausman rejection says that assumption fails, so RE is inconsistent."
      },
      {
        t: "The rejection means FE is misspecified, so go back to pooled OLS, which uses all the variation in the data",
        why: "Pooled OLS is even more exposed to correlated bank effects. The test favors FE."
      },
      {
        t: "It signals heteroskedasticity rather than correlated effects, so move to robust standard errors and keep RE",
        why: "The classic Hausman test compares coefficients. Heteroskedasticity is a different problem and robust SEs would not restore consistency."
      }
    ],
    why: "FE removes bank-specific constants, so only within-bank variation identifies the coefficients. The macro coefficient (common to all banks within a quarter) is nearly unchanged across estimators. The concentration coefficient changes because it is correlated with the unobserved bank risk culture.",
    atWork: "In a panel model, compare FE and RE coefficients in a table. If anything moves materially, document the within-bank interpretation and use bank intercepts when projecting."
  },
  {
    id: "reg-034",
    topic: "reg",
    tier: 3,
    format: "coef",
    card: "reg-inference",
    q: "A mortgage LGD model (percent; illustrative coefficients) is estimated by OLS and by quantile regression. The stress model currently uses OLS. What do the quantile results imply?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "OLS (mean)",
        "Q50",
        "Q90",
        "Q95"
      ],
      rows: [
        [
          "LTV at default (pp)",
          "0.30",
          "0.25",
          "0.55",
          "0.80"
        ],
        [
          "HPI change since origination (pp)",
          "-0.40",
          "-0.35",
          "-0.70",
          "-1.00"
        ],
        [
          "Dep. var: LGD (%); all coefficients illustrative",
          "",
          "",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "Q95 sensitivity is 2–3× the mean's, so a mean-based stress understates tail severity; consider tail-aware LGD",
        ok: true,
        why: "Correct. Slopes growing with the quantile show LGD dispersion widens with LTV and house price decline, which is what stress is about. Illustratively, +10pp LTV adds 8pp at Q95 versus 3pp at the mean. Q95 estimates are noisier, so say so."
      },
      {
        t: "Q95 coefficients exceeding OLS signal an estimation error, since quantile coefficients must average to the OLS coefficient",
        why: "There is no such restriction. Quantile coefficients can differ across τ; their pattern describes how the conditional distribution changes shape."
      },
      {
        t: "Use Q50, since the median is more robust than the mean, and the stress result is unchanged",
        why: "The median coefficients (0.25, −0.35) are close to OLS, but stress cares about the upper tail, where the sensitivities are much larger."
      },
      {
        t: "The tail slopes only reflect outliers; trimming them will bring them back to OLS",
        why: "Trimming the tail removes the very observations the stress model is trying to capture. Differences across quantiles are a feature of the data's heteroskedasticity, not an outlier artifact."
      }
    ],
    why: "OLS describes the conditional mean. When the spread of LGD grows with LTV and falling HPI, the upper quantiles respond more. Caveats: Q95 slopes rely on few observations, quantiles can cross, and a conditional 95th percentile is not the same as the portfolio's 95th percentile.",
    atWork: "For severity or LGD stress, run quantile regressions as a benchmark and compare against the mean-model stress. If the tail slopes are much steeper, document the gap and consider an overlay or a quantile-based severity."
  },
  {
    id: "reg-035",
    topic: "reg",
    tier: 1,
    format: "num",
    card: "reg-logit",
    q: "In a logit PD model, the LTV coefficient is 0.03 per pp (in log-odds). For a loan with LTV = 80 and PD = 5%, what is the elasticity of PD with respect to LTV (% change in PD per 1% change in LTV)?",
    answer: 2.28,
    tol: 0.03,
    unit: "",
    why: "For a logit, ∂p/∂x = β·p(1−p), so elasticity = (∂p/∂x)(x/p) = β·x·(1−p) = 0.03 × 80 × 0.95 = 2.28. A 1% rise in LTV (0.8pp) raises PD by about 2.3%, i.e. from 5.0% to about 5.11%.",
    atWork: "When someone asks for an elasticity from a logit model, make them name the baseline PD and x: the elasticity changes along the curve."
  },
  {
    id: "reg-036",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-logs",
    q: "A deposit pricing model regresses the change in the bank's interest-bearing deposit rate on up and down changes in the fed funds rate (bp). The scenario cuts fed funds by 200bp from 5.25%, with deposit rates currently at 2.5%. What is the right reading of the model's output?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "Coef",
        "Std err"
      ],
      rows: [
        [
          "Δ fed funds (bp) × 1[Δ > 0] (hikes)",
          "0.45",
          "0.05"
        ],
        [
          "Δ fed funds (bp) × 1[Δ < 0] (cuts)",
          "0.20",
          "0.06"
        ],
        [
          "Dep. var: Δ deposit rate (bp), level-level",
          "",
          ""
        ],
        [
          "Sample: 2015Q1–2023Q4; the only cutting episode is 2019Q3–2020Q1, ending at the zero lower bound",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "−40bp (0.20 × −200), but the cut beta rests on one episode ending at the zero bound, so run a higher-beta sensitivity",
        ok: true,
        why: "Correct. The arithmetic is β × Δ in a level-level model, but the cut beta is contaminated by the floor (and by lags in a short episode), so applying it from a 2.5% starting level is extrapolation and may understate pass-through."
      },
      {
        t: "Deposit rates fall by 90bp (0.45 × −200), since the hike beta describes how deposit rates follow fed funds",
        why: "That applies the hike beta to a cut. The model is explicitly asymmetric, and using the wrong branch ignores the estimated pass-through difference."
      },
      {
        t: "Deposit rates fall by about 65bp: average the two betas (0.325) to smooth the asymmetry, then apply to −200",
        why: "Averaging the betas discards the asymmetry the model was built to capture and has no basis in the estimation."
      },
      {
        t: "−40bp is exact because the model is level-level, so no extrapolation or sample caveat applies to the output",
        why: "The arithmetic is exact, but the sample (one cutting episode, ending at the floor) determines how reliable it is. Level-level doesn't remove the extrapolation risk."
      }
    ],
    why: "Level-level: Δdeposit = β·ΔFFR, so 0.20 × −200 = −40bp. But beta asymmetry measured mostly near a floor reflects the constraint, not customer behavior. Starting from 2.5%, cuts plausibly pass through more, so treat 0.20 as a floor-contaminated estimate, not a bound.",
    atWork: "For deposit betas, always plot the estimation window's rate levels against the scenario's. If the scenario operates in a regime the data never saw, include a documented sensitivity."
  },
  {
    id: "reg-037",
    topic: "reg",
    tier: 2,
    format: "chain",
    card: "reg-inference",
    q: "Validation meeting on the auto NCO model's COVID treatment.",
    nodes: {
      start: {
        say: "Unemployment hit 14.7% in April 2020, yet auto NCOs fell. Your model has a COVID dummy (2020Q2–2021Q1, coefficient −0.60 in logs) and sets it to zero in projections. Why is this acceptable?",
        options: [
          {
            t: "It marks a stimulus regime that broke the unemployment link; we show estimates with and without it and disclose that stress is identified from 2008–10.",
            score: 2,
            why: "Right. You justify it on mechanism, quantify the effect on the key coefficient (estimates with and without, stability tests), and disclose what the model has not learned: the stress response is identified from 2008–10 only.",
            next: "window"
          },
          {
            t: "It removes noise from the 2020 quarters, nothing more, so there is nothing to disclose because the dummy is zero in every projection quarter.",
            score: 1,
            why: "It does more than that: it changes what identifies the unemployment slope. The validator will want the with/without comparison.",
            next: "window"
          },
          {
            t: "The dummy is significant at 1% and improves adjusted R², so the data justify keeping it, and the sign matches stimulus-era suppression.",
            score: 0,
            why: "A dummy always fits the quarters it targets. Significance can't justify it; the economic mechanism and stability evidence do.",
            next: "window"
          }
        ]
      },
      window: {
        say: "A colleague wants to extend the dummy through 2022Q2 because NCOs still look low relative to the model. How do you decide?",
        options: [
          {
            t: "Fix the window ex ante from policy start and end dates, then test sensitivity; extending it to fit residuals is a plug.",
            score: 2,
            why: "Correct. A principled, pre-specified window plus sensitivity keeps the dummy from becoming a residual sponge. Extending it until residuals look good absorbs unexplained variation and isn't a policy-based adjustment."
          },
          {
            t: "Extend it to 2022Q2: the residuals are still low, and a better fit is better for the stress projection.",
            score: 0,
            why: "Each added dummy quarter removes an observation from the effective sample. The better fit is purely mechanical and shrinks the information in the data about unemployment sensitivity."
          },
          {
            t: "Add a dummy for any quarter whose residual exceeds 2σ, a mechanical rule that treats every outlier the same way.",
            score: 0,
            why: "Selecting dummies by residual size is a data-driven outlier removal. The dummy then absorbs whatever the model can't explain, including stress effects."
          }
        ]
      }
    },
    why: "Event dummies are legitimate when tied to a documented mechanism and pre-specified window, and when the effect on key coefficients is disclosed. They become a hazard when chosen by residuals, because they hide the model's failures and shrink the stress information.",
    atWork: "For every event dummy, document the external dates it is based on, and show the key driver coefficients with and without it."
  },
  {
    id: "reg-038",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-inference",
    q: "A CRE NCO model is a partial-adjustment form: ln(NCO) depends on its own lag and on unemployment. Unemployment rises 4pp and stays there. What is the eventual rise in the NCO rate, and how does it compare with the first-quarter response?",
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
          "-1.20",
          "0.30"
        ],
        [
          "ln(NCO rate), lag 1Q",
          "0.60",
          "0.07"
        ],
        [
          "Unemployment rate (pp)",
          "0.05",
          "0.015"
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
        t: "About +65% eventually, versus +22% in the first quarter",
        ok: true,
        why: "Correct. The long-run slope is 0.05 / (1 − 0.60) = 0.125 per pp, so 4pp gives exp(0.50) = 1.65. The first-quarter effect is exp(0.05 × 4) = 1.22."
      },
      {
        t: "About +22% in total: exp(0.05 × 4), the coefficient is the effect of unemployment",
        why: "That is the impact effect only. The lag term carries 60% of each quarter's level forward, so the response keeps building after the first quarter."
      },
      {
        t: "About +50%: 0.05 × 4 / (1 − 0.60) = 0.50, read as a percentage",
        why: "The 0.50 is a long-run change in ln(NCO). The proportional rise is exp(0.50) − 1 = 65%; the shortcut understates it by 15 points."
      },
      {
        t: "It rises 22% every quarter the shock persists, compounding exp(0.20) each quarter",
        why: "The lag coefficient is 0.60 < 1, so the response converges geometrically to a finite level instead of compounding without limit."
      }
    ],
    why: "Long-run multiplier = β/(1 − ρ) = 0.05/0.40 = 0.125 per pp, so 4pp is 0.50 log points and exp(0.50) = 1.65. After the first quarter the path is 0.20, 0.32, 0.39, 0.435 log points, so about +54% after four quarters. The multiplier exists only if |ρ| < 1.",
    atWork: "For any model with a lagged dependent variable, quote the impact and the long-run multiplier, and state how far along the path the 9-quarter horizon gets."
  },
);
