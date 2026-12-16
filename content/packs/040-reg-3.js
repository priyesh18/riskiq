(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
  {
    id: "reg-027",
    topic: "reg",
    tier: 3,
    format: "flaw",
    card: null,
    q: "From a commercial and industrial (C&I) net charge-off (NCO) satellite model memo. Tap every line that has a real problem in how dummy variables are set up or used. A dummy is a 0-or-1 flag.",
    exhibit: {
      type: "lines",
      lines: [
        "Dependent variable: quarterly C&I NCO rate, logit-transformed, 2008Q1–2024Q4.",
        "Seasonality: one 0-or-1 dummy for each calendar quarter (Q1 to Q4) is included, along with the intercept.",
        "A COVID dummy, equal to 1 for 2020Q2–2021Q4, absorbs the effect of government support programs on charge-offs.",
        "In the severely adverse projection, the COVID dummy is set to 1 for all nine quarters. The reason given: 2020 was the most recent recession.",
        "A crisis dummy for 2008Q4–2009Q4 is added. With it, the unemployment coefficient falls from 0.21 to 0.09 and loses significance. The dummy is kept.",
        "Portfolio energy-sector share enters as a control, centered on its average (demeaned).",
        "Coefficients are reported with standard errors that are robust to unequal error spread and to errors linked over time (HAC).",
        "In projections, the quarter dummies take their calendar values."
      ]
    },
    flaws: [
      {
        line: 1,
        why: "Four quarter dummies plus an intercept are perfectly collinear. This is the dummy trap. Software either fails or silently drops one. The seasonal effects then depend on an arbitrary base. Use three dummies, or drop the intercept, and state the base quarter."
      },
      {
        line: 3,
        why: "The COVID dummy captures support programs that held charge-offs down, so its coefficient is negative. Switching it on in severely adverse brings that support into a scenario that assumes none. That lowers projected losses. A dummy is not a scenario variable. Set it to 0 in projections."
      },
      {
        line: 4,
        why: "A dummy over the one severe episode absorbs the variation that identifies stress sensitivity. That is why the unemployment coefficient collapses. The model then understates losses in any new severe scenario. Explain the crisis through the drivers, or show projections with and without the dummy."
      }
    ],
    simple: "Dummies need care. Four season dummies with an intercept cause a trap. A dummy over the one stress episode hides the sensitivity you need to measure.",
    why: "Dummies in stress models need two checks. Are they identified, with no dummy trap? And what do they do in the projection? Does switching one on or off bring in or remove history that the scenario does not contain? A dummy over the only severe episode is the most dangerous, because it hides the stress sensitivity you need to estimate.",
    atWork: "For every dummy in a stress model, write its projection value and the reason. Re-run the model without any dummy that overlaps a stress episode. Compare the macro coefficients."
  },
  {
    id: "reg-028",
    topic: "reg",
    tier: 3,
    format: "coef",
    card: "reg-logs",
    q: "A CRE NCO model uses a linear spline in HPI year-on-year change. A linear spline is a line that bends at a set point, called the knot. Here the knot is at 0, so the second term applies only when HPI change is negative. The sample range is −12% to +14%. In the scenario, HPI falls 15% year on year, versus flat. What happens to the NCO rate, holding other drivers fixed?",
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
          "HPI y/y change × (1 if change < 0): extra slope below zero",
          "-0.045",
          "0.015"
        ],
        [
          "Vacancy rate (pp)",
          "0.06",
          "0.02"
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
        t: "About 2.3× (+128%): exp(0.055 × 15)",
        ok: true,
        why: "Correct. Below the knot, the slope is both terms added: −0.010 + (−0.045) = −0.055. A 15-point fall gives 0.825 log points. That is a 2.28 times multiple."
      },
      {
        t: "About 2.0× (+96%): exp(0.045 × 15), the extra slope below the knot only",
        why: "This uses only the extra-slope term. In this spline, the base slope still applies below the knot."
      },
      {
        t: "About 1.16× (+16%): exp(0.010 × 15), the base slope with no kink",
        why: "This uses only the base slope. That is the effect when HPI is rising. It misses the kink."
      },
      {
        t: "About +83%, reading the 0.825 log points as a percentage",
        why: "0.825 is a change in ln(NCO). The proportional change is exp(0.825) − 1 = 128%."
      }
    ],
    simple: "Below zero, HPI has two slopes added together. A 15-point fall gives a 0.825 log change. That is about 2.3 times the NCO rate.",
    why: "Slope below the knot = −0.010 + (−0.045) = −0.055 per point. Effect = exp(0.055 × 15) = exp(0.825) = 2.28. The scenario's −15% is outside the −12% sample minimum. So the steep slope is partly extrapolated. The 128% rise carries uncertainty: the extra slope has an SE of 0.015.",
    atWork: "For spline and kinked models, show the slope on each side of the knot in a table. Mark scenario points that fall outside the range where the kink was estimated."
  },
  {
    id: "reg-029",
    topic: "reg",
    tier: 2,
    format: "flaw",
    card: "reg-logs",
    q: "From a CRE NCO model memo that uses a cubic (third-power) term in unemployment. Tap every line that has a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Target: ln(CRE NCO rate), 2001Q1–2023Q4 (92 observations). Driver: unemployment rate (UR); sample range 3.5% to 9.9%.",
        "Residuals plotted against UR curve upward (convexity). UR squared and UR cubed were added. Adjusted R² rose from 0.74 to 0.83. AIC fell by 9.",
        "The cubic term is significant at 5% (p = 0.04). Leaving out one cycle at a time keeps the same sign.",
        "Severely adverse scenario: UR peaks at 12.5%. No limit is set on going beyond the data.",
        "The fitted curve peaks at UR = 11.2% and falls beyond that. Projected NCO at 12.5% is 8% below its peak. This is called 'natural saturation'.",
        "Projection horizon: 9 quarters from the starting point. UR peaks in quarter 6.",
        "Scenario variables are taken directly from the Fed's published scenario tables.",
        "Backtest over 2019Q4–2021Q4 uses a model re-fit on data through 2019Q3. Mean absolute percentage error (MAPE) is 11%."
      ]
    },
    flaws: [
      {
        line: 3,
        why: "The peak UR of 12.5% is 2.6 points above the highest unemployment in the sample. No limit or sensitivity test is applied. A polynomial's tail is set by its highest-power term, so the fit says nothing about that range."
      },
      {
        line: 4,
        why: "A cubic turns down because of its algebra, not because of credit economics. Calling a model-made fall in losses 'saturation' defends an odd path without evidence. Cap it at the sample peak, use a monotone form, or apply an overlay."
      }
    ],
    simple: "A curve fitted to past data can turn down for no real reason. Here the model shows lower losses at higher unemployment. That path needs a cap, not a story.",
    why: "Polynomial terms can fit a curve in past data. But high-order polynomials extrapolate badly. The AIC gain and the leave-one-cycle-out check are good evidence for the shape inside the data. The problem is using the fit beyond the observed range.",
    atWork: "Plot the fitted response over the scenario range. Mark the sample range, and check that the curve always rises. For points outside the range, set a floor on the slope, or use a monotone form."
  },
  {
    id: "reg-030",
    topic: "reg",
    tier: 3,
    format: "mcq",
    card: "reg-omit",
    q: "A CRE model uses appraisal-based loan-to-value (LTV) at origination. Appraisals are noisy. They are often stale or generous. The LTV coefficient is small and weakly significant. The team concludes: 'LTV barely matters for CRE losses.' What is the issue?",
    options: [
      {
        t: "Measurement error pulls the LTV coefficient toward zero. The true effect is likely larger",
        ok: true,
        why: "Correct for classical error. Noise in observed LTV weakens its link to losses. So stress losses driven by LTV may be understated. Better valuations, repeated measures or an instrument can reduce the bias. If appraisal errors are systematically generous, the direction can differ."
      },
      {
        t: "Measurement error biases the coefficient away from zero, so the true LTV effect is smaller than estimated",
        why: "For classical errors in one input, the bias is toward zero. It is the other way around."
      },
      {
        t: "There is no bias: with thousands of loans the appraisal errors average out, so the small coefficient is reliable",
        why: "Averaging fixes noise in the outcome. Noise in an input adds spread that is unrelated to losses. That biases the slope, however big the sample."
      },
      {
        t: "It only inflates the standard error, so the coefficient is unbiased but imprecise; weak significance is the real issue",
        why: "That is true for noise in the outcome. For noise in an input, the coefficient itself is biased."
      }
    ],
    simple: "Noisy inputs make a link look weaker than it is. A small LTV coefficient may hide a real risk. So the team should not conclude that LTV barely matters.",
    why: "With a noisy measure x* = x + noise, the estimate settles at β × var(x) / (var(x) + var(noise)) as data grows. That is smaller than β. Other, better-measured correlated inputs also pick up some of the missing signal. So their coefficients are biased too.",
    atWork: "When a key risk driver (LTV, debt service coverage ratio (DSCR), appraisal value) is a noisy measure, ask for its measurement error. Re-estimate with a refreshed value or an instrument. Treat the weakened result as a lower bound."
  },
  {
    id: "reg-031",
    topic: "reg",
    tier: 2,
    format: "num",
    card: "reg-logs",
    q: "A stress-quarter forecast comes from a log model of the NCO rate, measured in basis points (bp). The fitted ln(NCO) is 4.60. The residual standard deviation is 0.50, and errors are roughly normal. What is the expected NCO rate in bp after the correction for converting back from logs (retransformation)? Use exp(4.60) = 99.5.",
    answer: 112.7,
    tol: 1,
    unit: "bp",
    simple: "Converting back from logs gives the median, not the average. For losses, add a small correction. Here it lifts 99.5 bp to about 112.7 bp.",
    why: "E[y] = exp(fitted + σ²/2) = exp(4.60 + 0.125) = exp(4.725) = 99.5 × exp(0.125) = 99.5 × 1.133 = 112.7bp. The plain exp(fitted) gives 99.5bp, about 12% too low.",
    atWork: "In log-model projections, say whether you report the median-type exp(fitted) or the corrected average. For loss projections, you need the average."
  },
  {
    id: "reg-032",
    topic: "reg",
    tier: 1,
    format: "mcq",
    card: "reg-inference",
    q: "A segment-level default-rate regression has 200 cells. Some cells have 30 obligors (borrowers), and some have 20,000. A developer proposes weighting each cell by its obligor count. A skeptic asks what the weights buy. What is the best answer?",
    options: [
      {
        t: "Efficiency. Small cells are noisier, so down-weighting them gives more precise estimates. OLS stays unbiased",
        ok: true,
        why: "Correct. Weighted least squares (WLS), with weights set by the inverse of each cell's variance, is the efficient method here. Unweighted OLS stays unbiased, but it is less precise."
      },
      {
        t: "It removes the bias that small noisy cells introduce, since their rates pull the fitted coefficients away from the truth",
        why: "Small cells add noise, not bias. OLS coefficients are unbiased if the average relationship is right. Weighting changes efficiency, not bias."
      },
      {
        t: "It makes robust standard errors unnecessary, because the weights already model the heteroskedasticity from cell size",
        why: "If the variance model is only roughly right, you still want robust standard errors on top of WLS."
      },
      {
        t: "It lets the model focus on severity, since large cells hold most of the dollars and deserve more influence on the fit",
        why: "Weighting by size changes what you estimate when effects vary across cells. Counts weight for precision, not severity. State whether you want efficiency or a dollar-weighted answer."
      }
    ],
    simple: "Small cells give noisier rates. Weighting by cell size makes the estimate more precise. It does not fix bias.",
    why: "Binomial variance p(1−p)/n makes small cells noisy. WLS with weights proportional to n fixes efficiency, not bias. Using size weights to focus on dollar losses is a different goal. Be explicit about which one you want.",
    atWork: "Estimate both weighted and unweighted versions, and compare the coefficients. Large differences point to effects that vary across cell sizes. That is a question about the model's form, not just the weights."
  },
  {
    id: "reg-033",
    topic: "reg",
    tier: 3,
    format: "coef",
    card: "reg-inference",
    q: "A bank-level NCO panel is estimated three ways: pooled OLS, random effects (RE) and fixed effects (FE). The Hausman test rejects RE (χ² = 21.3, p < 0.001). What does this tell you about the CRE concentration coefficient, and how should projections be built?",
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
          "What the model predicts: bank NCO rate",
          "",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "Bank effects are linked to concentration, so RE and pooled overstate it. Use FE and bank intercepts",
        ok: true,
        why: "Correct. The CRE coefficient drops from 0.040 to 0.010 once bank effects are fixed. So most of the pooled effect was selection: riskier books also hold more CRE. The macro coefficient barely moves, because it does not vary across banks."
      },
      {
        t: "RE is more efficient, so keep it. The gap between 0.040 and 0.010 is noise",
        why: "RE is efficient only if bank effects are unrelated to the inputs. A Hausman rejection says that fails, so RE is inconsistent."
      },
      {
        t: "The rejection means FE is misspecified, so go back to pooled OLS, which uses all the variation in the data",
        why: "Pooled OLS is even more exposed to linked bank effects. The test favors FE."
      },
      {
        t: "It signals unequal error spread, not linked bank effects. So use robust standard errors and keep RE",
        why: "The classic Hausman test compares coefficients. Unequal error spread is a different problem. Robust standard errors would not restore consistency."
      }
    ],
    simple: "Fixed effects remove each bank's fixed traits. Here the CRE coefficient shrinks a lot, so the pooled number overstated concentration risk.",
    why: "FE removes bank-specific constants, so only changes within a bank identify the coefficients. The macro coefficient is shared by all banks in a quarter, so it barely changes across estimators. The concentration coefficient changes because it is linked to unseen bank risk culture.",
    atWork: "In a panel model, compare FE and RE coefficients in one table. If any move a lot, document the within-bank meaning. Use bank intercepts when projecting."
  },
  {
    id: "reg-034",
    topic: "reg",
    tier: 3,
    format: "coef",
    card: "reg-inference",
    q: "A mortgage loss given default (LGD) model is estimated two ways: ordinary least squares (OLS) and quantile regression. Quantile regression fits a chosen percentile, such as the 90th (Q90). The stress model uses OLS. What do the quantile results imply?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "OLS (mean)",
        "Q50 (median)",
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
          "What the model predicts: LGD (%). All coefficients illustrative",
          "",
          "",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "Q95 sensitivity is 2 to 3 times the mean's. So a mean-based stress understates tail severity. Consider tail-aware LGD",
        ok: true,
        why: "Correct. Slopes that grow with the percentile show that LGD spread widens with LTV and house price falls. That is what stress is about. Illustratively, +10 points of LTV adds 8 points at Q95, versus 3 at the mean. Q95 estimates are noisier, so say so."
      },
      {
        t: "Q95 coefficients above OLS signal an estimation error, since quantile coefficients must average to the OLS coefficient",
        why: "There is no such rule. Quantile coefficients can differ by percentile. Their pattern shows how the spread of outcomes changes."
      },
      {
        t: "Use Q50, since the median is more robust than the mean, and the stress result is unchanged",
        why: "The median coefficients (0.25, −0.35) are close to OLS. But stress cares about the upper tail, where sensitivities are much larger."
      },
      {
        t: "The tail slopes only reflect outliers; trimming them will bring them back to OLS",
        why: "Trimming the tail removes the very cases the stress model must capture. Differences across percentiles come from changing spread, not from outliers."
      }
    ],
    simple: "A mean model hides how much losses grow in bad cases. Upper-percentile slopes are much steeper here. So a mean-based stress is too mild for the tail.",
    why: "OLS describes the average. When LGD spread grows with LTV and falling HPI, the upper percentiles respond more. Caveats: Q95 slopes rely on few observations, quantile lines can cross, and a conditional 95th percentile is not the portfolio's 95th percentile.",
    atWork: "For severity or LGD stress, run quantile regressions as a check. Compare them with the mean-model stress. If tail slopes are much steeper, document the gap. Consider an overlay or a quantile-based severity."
  },
  {
    id: "reg-035",
    topic: "reg",
    tier: 1,
    format: "num",
    card: "reg-logit",
    q: "In a logit PD model, the LTV coefficient is 0.03 per point (in log-odds). For a loan with LTV = 80 and PD = 5%, what is the elasticity of PD with respect to LTV? That is the % change in PD for a 1% change in LTV.",
    answer: 2.28,
    tol: 0.03,
    unit: "",
    simple: "Elasticity is the % change in PD for a 1% change in LTV. For this loan it is about 2.28. So a 1% rise in LTV lifts PD by about 2.3%.",
    why: "For a logit, ∂p/∂x = β·p(1−p). So elasticity = (∂p/∂x) × (x/p) = β·x·(1−p) = 0.03 × 80 × 0.95 = 2.28. A 1% rise in LTV (0.8 points) raises PD by about 2.3%, from 5.0% to about 5.11%.",
    atWork: "When someone asks for an elasticity from a logit model, make them name the starting PD and LTV. The elasticity changes along the curve."
  },
  {
    id: "reg-036",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-logs",
    q: "A deposit pricing model regresses the change in the bank's interest-bearing deposit rate on up and down moves in the fed funds rate (in basis points, bp). The fed funds rate is the central bank's policy rate. The scenario cuts fed funds by 200bp, from 5.25%. Deposit rates are currently at 2.5%. What is the right reading of the model's output?",
    exhibit: {
      type: "table",
      head: [
        "Term",
        "Coef",
        "Std err"
      ],
      rows: [
        [
          "Fed funds change (bp) × 1 if change > 0 (hikes)",
          "0.45",
          "0.05"
        ],
        [
          "Fed funds change (bp) × 1 if change < 0 (cuts)",
          "0.20",
          "0.06"
        ],
        [
          "What the model predicts: change in deposit rate (bp), level-level (no logs)",
          "",
          ""
        ],
        [
          "Sample: 2015Q1–2023Q4. The only cutting episode is 2019Q3–2020Q1, which ends at the zero lower bound.",
          "",
          ""
        ]
      ]
    },
    options: [
      {
        t: "−40bp (0.20 × −200). But the cut beta rests on one episode at the zero lower bound. Run a sensitivity with a larger beta",
        ok: true,
        why: "Correct. The arithmetic is beta × change in a level-level model. But the cut beta is distorted by the floor, and by lags in a short episode. Applying it from a 2.5% starting level is extrapolation, and it may understate pass-through."
      },
      {
        t: "Deposit rates fall by 90bp (0.45 × −200), since the hike beta describes how deposit rates follow fed funds moves",
        why: "That applies the hike beta to a cut. The model is asymmetric. Using the wrong branch ignores the difference in pass-through that was estimated."
      },
      {
        t: "Deposit rates fall by about 65bp, using the average of the two betas (0.325) to smooth out the asymmetry, then apply to −200",
        why: "Averaging the betas throws away the asymmetry the model was built to capture. The average has no basis in the estimation."
      },
      {
        t: "−40bp is exact, because the model is level-level, so no sample caveat or extrapolation risk applies to the output",
        why: "The arithmetic is exact. But the sample, one cutting episode that ends at the floor, sets how reliable it is. Level-level does not remove the extrapolation risk."
      }
    ],
    simple: "Cuts and hikes can pass through to deposit rates differently. The cut rate here comes from one episode near zero. So the −40bp is a weak guide.",
    why: "Level-level: change in deposit rate = β × change in fed funds (FFR). So 0.20 × −200 = −40bp. But asymmetry measured mostly near a floor reflects the floor, not customer behavior. Starting from 2.5%, cuts may pass through more. So treat 0.20 as a floor-affected estimate, not a bound.",
    atWork: "For deposit betas, plot the estimation window's rate levels against the scenario's. If the scenario runs in a range the data never saw, include a documented sensitivity."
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
            t: "It marks a stimulus period that broke the unemployment link. We show results with and without it, and disclose the 2008–10 limit.",
            score: 2,
            why: "Right. You justify it on mechanism. You measure its effect on the key coefficient, with estimates with and without it and stability tests. You disclose what the model has not learned: the stress response is identified from 2008–10 only.",
            next: "window"
          },
          {
            t: "It only removes noise from the 2020 quarters. So there is nothing to disclose, since the dummy is zero in every projection quarter.",
            score: 1,
            why: "It does more than that. It changes what identifies the unemployment slope. The validator will want the with and without comparison.",
            next: "window"
          },
          {
            t: "The dummy is significant at 1% and lifts adjusted R². So the data justify it. The sign matches stimulus-era suppression.",
            score: 0,
            why: "A dummy always fits the quarters it targets. Significance cannot justify it. The economic mechanism and stability evidence can.",
            next: "window"
          }
        ]
      },
      window: {
        say: "A colleague wants to extend the dummy through 2022Q2, because NCOs still look low relative to the model. How do you decide?",
        options: [
          {
            t: "Fix the window in advance, using policy start and end dates. Then test sensitivity. Extending it to fit residuals is a fudge.",
            score: 2,
            why: "Correct. A window set in advance, plus sensitivity testing, keeps the dummy from soaking up errors. Extending it until residuals look good absorbs unexplained variation. That is not a policy-based adjustment."
          },
          {
            t: "Extend it to 2022Q2. The residuals are still low, and a better fit helps the stress projection.",
            score: 0,
            why: "Each added dummy quarter removes an observation from the effective sample. The better fit is purely mechanical. It shrinks the information about unemployment sensitivity."
          },
          {
            t: "Add a dummy for any quarter whose residual is over 2 standard deviations (σ). This rule treats every outlier the same way.",
            score: 0,
            why: "Picking dummies by residual size is data-driven outlier removal. The dummy then absorbs whatever the model cannot explain, including stress effects."
          }
        ]
      }
    },
    simple: "A dummy can fix a known event with a clear reason. A dummy added to fit the residuals hides model failures. Set the dates before you look at results.",
    why: "Event dummies are fine when tied to a written mechanism and a window set in advance. Disclose their effect on key coefficients. They become a risk when chosen by residuals. Then they hide the model's failures and shrink the stress information.",
    atWork: "For every event dummy, write down the outside dates it is based on. Show the key driver coefficients with and without it."
  },
  {
    id: "reg-038",
    topic: "reg",
    tier: 2,
    format: "coef",
    card: "reg-inference",
    q: "A CRE NCO model has a partial-adjustment form: ln(NCO) depends on its own value one quarter earlier, and on unemployment. Unemployment rises 4 points and stays there. What is the eventual rise in the NCO rate? How does that compare with the first-quarter response?",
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
          "ln(NCO rate), lag 1 quarter",
          "0.60",
          "0.07"
        ],
        [
          "Unemployment rate (pp)",
          "0.05",
          "0.015"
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
        t: "About +65% eventually, versus +22% in the first quarter",
        ok: true,
        why: "Correct. The long-run slope is 0.05 / (1 − 0.60) = 0.125 per point. So 4 points gives exp(0.50) = 1.65. The first-quarter effect is exp(0.05 × 4) = 1.22."
      },
      {
        t: "About +22% in total, from exp(0.05 × 4)",
        why: "That is the first-quarter effect only. The lag term carries 60% of each quarter's level into the next. So the response keeps building."
      },
      {
        t: "About +50%: 0.05 × 4 / (1 − 0.60) = 0.50, read as a percent",
        why: "The 0.50 is a long-run change in ln(NCO). The proportional rise is exp(0.50) − 1 = 65%. The shortcut understates it by 15 points."
      },
      {
        t: "It rises 22% each quarter the shock lasts, compounding exp(0.20) each quarter",
        why: "The lag coefficient is 0.60, below 1. So the response levels off at a finite value. It does not compound without limit."
      }
    ],
    simple: "The effect keeps building for several quarters. The long-run rise is about 65%. The first quarter shows only about 22%.",
    why: "Long-run multiplier = β / (1 − ρ) = 0.05 / 0.40 = 0.125 per point, where ρ is the lag coefficient (0.60). So 4 points is 0.50 log points, and exp(0.50) = 1.65. After the first quarter the path is 0.20, 0.32, 0.39, 0.435 log points. That is about +54% after four quarters. The multiplier exists only if the lag coefficient is below 1 in size.",
    atWork: "For any model with a lagged outcome, quote both the first-period effect and the long-run effect. State how far along that path the 9-quarter horizon gets."
  },
);
