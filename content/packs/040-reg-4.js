(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
  {
    id: "reg-039",
    topic: "reg",
    tier: 2,
    format: "mcq",
    card: "reg-logs",
    q: "A log model of CRE loss severity has residual variance 0.25 in benign quarters and 0.64 in recession quarters. The team applies one pooled correction exp(σ²/2) with σ² = 0.36 to convert to mean losses in every scenario. A colleague says it cancels in scenario/baseline ratios. What is the issue?",
    options: [
      {
        t: "It cancels only if σ² is constant. Under stress it is larger, so the pooled factor understates the stressed mean by about 13%",
        ok: true,
        why: "Correct. With heteroskedasticity the retransformation factor itself depends on the scenario: the pooled 1.20 versus the stress-regime exp(0.32) = 1.38 understates the stressed mean by about 13%. Model the variance as a function of the drivers or use regime-specific corrections."
      },
      {
        t: "Nothing: ratios of scenario to baseline are unaffected by any correction factor, so the pooled exp(σ²/2) is harmless",
        why: "That is true only if the factor is identical in both. Here baseline needs 1.13 and stress needs 1.38, so the true stress multiple carries an extra factor of about 1.22 that a pooled correction drops."
      },
      {
        t: "The correction should be dropped altogether because OLS in logs is unbiased, so exp(fitted) is already the mean",
        why: "OLS is unbiased for E[ln y], not for E[y]. By Jensen's inequality, exp(E[ln y]) underestimates E[y]."
      },
      {
        t: "Use the median forecast exp(fitted) in stress, since it doesn't depend on σ² and is robust to changes in variance",
        why: "The median ignores the fatter right tail that drives expected losses, which is the thing stress tests are meant to capture."
      }
    ],
    why: "Pooled: exp(0.18) = 1.197. Stress-regime: exp(0.32) = 1.377. 1.197 / 1.377 = 0.87, so the stressed mean is about 13% low. Baseline factor exp(0.125) = 1.133, so the pooled approach also overstates baseline by about 6%, compressing the apparent stress multiple.",
    atWork: "Test whether residual variance depends on the drivers (Breusch–Pagan or by-regime). If it does, retransform with a variance function or regime-specific smearing."
  },
  {
    id: "reg-040",
    topic: "reg",
    tier: 2,
    format: "flaw",
    card: "reg-logit",
    q: "From an auto PD logit model document. Tap every line with a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Model: 12-month default logit on 2.1m loan-years; drivers are DTI, FICO, LTV and state unemployment (lag 1Q).",
        "DTI coefficient = 0.04 per pp, interpreted as 'a 10pp higher DTI raises default probability by 40%'.",
        "Portfolio sensitivity to unemployment is the marginal effect at the covariate means multiplied by the scenario change of +5pp.",
        "Odds ratio for FICO per 10 points = 0.91 (95% CI 0.89–0.93).",
        "Calibration by PD decile on a 2022–23 holdout: predicted within 10% of observed in 9 of 10 deciles.",
        "State unemployment enters with a one-quarter lag to reflect reporting delay.",
        "Logit is retained over the earlier probit; coefficients are not comparable across the two without rescaling.",
        "Standard errors two-way clustered by state and quarter."
      ]
    },
    flaws: [
      {
        line: 1,
        why: "0.04 × 10 = 0.40 is a change in log-odds. The odds rise by exp(0.40) − 1 = 49%, and the PD rise depends on the baseline (about +48% at 2%, but much less in relative terms at 30%). 'PD rises by 40%' is wrong at realistic auto-loan baselines."
      },
      {
        line: 2,
        why: "A marginal effect at the means is a local derivative for a borrower who is not in the book, applied to a large (+5pp) shock. With a skewed PD distribution neither the average nor the linear extrapolation holds. Shift unemployment by 5pp for every loan and recompute the PDs."
      }
    ],
    why: "The classic logit misreadings are treating log-odds as probabilities and using one marginal effect for a nonlinear, heterogeneous book. The FICO odds ratio (exp(−0.09) = 0.91), decile calibration, lagged state variable, scale caveat and two-way clustering are all fine.",
    atWork: "In logit documentation, quote odds ratios as odds ratios, and produce stress sensitivities by re-scoring the book under the scenario."
  },
  {
    id: "reg-041",
    topic: "reg",
    tier: 3,
    format: "mcq",
    card: "reg-inference",
    q: "A developer adds quarter fixed effects to a 30-bank panel to 'soak up everything common to the cycle'. The unemployment and HPI coefficients then show as dropped or aberrant. The developer asks whether this is a bug. What do you tell them?",
    options: [
      {
        t: "Expected: quarter-only variables are collinear with the quarter dummies. Use bank FE plus macro drivers, clustering by quarter",
        ok: true,
        why: "Correct. Time fixed effects absorb all common variation, which is exactly the variation the stress model needs to measure. Use bank effects plus macro drivers, or keep time effects only to study cross-bank differences via interactions."
      },
      {
        t: "A software bug: time effects and macro variables are separate regressors and both should estimate with 30 banks per quarter",
        why: "A quarter dummy set spans every quarter-only variable, so the macro terms are linear combinations of the dummies."
      },
      {
        t: "Keep the time effects and use their estimates as the macro sensitivity, mapping the 40 quarterly intercepts to unemployment and HPI",
        why: "The time effects are 40 free intercepts. They describe what happened historically, not how losses respond to unemployment or HPI, so they cannot be projected under a scenario."
      },
      {
        t: "Drop one macro variable and the rest become identified, since only one needs to be absorbed by the dummies",
        why: "Dropping a variable doesn't help. Any combination of quarter-only variables is still in the span of the quarter dummies."
      }
    ],
    why: "Time effects capture the average common shock but say nothing about its drivers. For a stress model you want the effect of specific macro variables, so use macro drivers directly, and bank FE for heterogeneity, or interact macro variables with bank traits to explain cross-bank differences in sensitivity.",
    atWork: "If you want bank-specific sensitivity to the cycle, estimate interaction terms (macro × bank trait) with bank FE, and check the interactions for stability by sub-sample."
  },
  {
    id: "reg-042",
    topic: "reg",
    tier: 3,
    format: "mcq",
    card: "reg-omit",
    q: "An NCO model includes unemployment and HPI growth (historical correlation −0.88, VIF 8). The developer says 'collinearity is irrelevant because we only forecast'. The severely adverse scenario has HPI −25% with a milder unemployment rise than past recessions. What is the problem?",
    options: [
      {
        t: "Harmless only if the scenario keeps the historical correlation; this one breaks it, so quantify coefficient uncertainty",
        ok: true,
        why: "Correct. The stable quantity is the combined effect along the historical ridge. Off the ridge the forecast is dictated by the poorly identified individual slopes, so quantify the coefficient uncertainty and test alternative specifications."
      },
      {
        t: "Collinearity biases the coefficients, so the forecast is biased under any scenario and the model must be re-specified",
        why: "Collinearity doesn't bias OLS. Its effect is on precision, and on prediction away from the sample's correlation pattern."
      },
      {
        t: "The VIF of 8 is below the usual cutoff of 10, so there is no issue for estimation or scenario forecasting",
        why: "A threshold is a rule of thumb and says nothing about scenario relevance. The scenario's mix matters more than the VIF."
      },
      {
        t: "Drop HPI growth, the less significant variable, to remove the collinearity and the problem disappears with it",
        why: "That swaps imprecision for omitted-variable bias, so a −25% HPI path gets no effect at all, and the model is blind to the scenario's central shock."
      }
    ],
    why: "Prediction variance at a new point x₀ is x₀ᵀ(XᵀX)⁻¹x₀·σ². When x₀ lies along the principal direction of the data it is small; when it lies across the correlated pair it is large. A scenario with HPI falling by much more than unemployment predicts is far from that ridge.",
    atWork: "Compute stressed losses with simulated coefficient draws (from the estimated covariance). If the scenario's interval is much wider than historical fit suggests, flag the scenario as off-support."
  },
  {
    id: "reg-043",
    topic: "reg",
    tier: 3,
    format: "mcq",
    card: "reg-interact",
    q: "A card PD logit includes unemployment × FICO. The interaction coefficient is small and insignificant (p = 0.40). The analyst concludes that unemployment raises PD equally for all FICO bands. What is wrong with that?",
    options: [
      {
        t: "The PD effect β·p(1−p) varies with baseline PD even if the interaction is zero; compare marginal effects by FICO band",
        ok: true,
        why: "Correct. Subprime borrowers sit near the steep part of the logistic, so the same log-odds shock yields a bigger pp change. The coefficient on the product term is not the interaction effect on probability; compare average marginal effects by band."
      },
      {
        t: "Nothing: an insignificant interaction means no heterogeneity, so a single unemployment sensitivity applies to every band",
        why: "That holds on the log-odds scale. Heterogeneity in probability effects arises from the curve itself, even with a common log-odds slope."
      },
      {
        t: "The interaction should be tested one-sided, since the sign is known in advance, which would raise its significance",
        why: "One-sided tests don't address the issue, and they raise concerns about results-driven testing."
      },
      {
        t: "The p-value is for the wrong tail and the interaction is more significant than it looks once corrected",
        why: "The p-value is just the two-sided test of β₃ = 0 on the log-odds scale. That's not the problem."
      }
    ],
    why: "For p = Λ(xβ), ∂p/∂UR = (β_UR + β₃·FICO)·p(1−p), which varies with FICO through p even when β₃ = 0. Both the sign and the significance of the probability-scale interaction can differ from those of the product-term coefficient.",
    atWork: "Report PD responses by FICO band (stressed minus baseline PD in pp), not just the interaction coefficient, and state whether heterogeneity is in log-odds or in probability."
  },
  {
    id: "reg-044",
    topic: "reg",
    tier: 2,
    format: "chain",
    card: "reg-omit",
    q: "Model review for a card PD model. The developer added 'current delinquency status' as a control.",
    nodes: {
      start: {
        say: "With 30+ DPD status at t−1 added as a control, the unemployment coefficient falls from 0.18 to 0.05, pseudo-R² rises, and stress losses fall 40%. Why shouldn't I accept that?",
        options: [
          {
            t: "Delinquency is a mediator: conditioning on it blocks the unemployment channel, so 0.05 is only the direct effect.",
            score: 2,
            why: "Right. This is a bad control: unemployment causes delinquency and delinquency causes default, so adding it hides the effect you want. The scenario needs the total effect, so drop it or model transitions with macro drivers.",
            next: "trans"
          },
          {
            t: "More controls means less omitted-variable bias, so the controlled model is better and the 40% lower stress loss is a real gain.",
            score: 1,
            why: "Controls reduce bias only when they are not themselves outcomes of the driver. A post-treatment variable creates bias instead.",
            next: "proj"
          },
          {
            t: "The pseudo-R² rose and delinquency is highly significant, so by every standard fit criterion the controlled model should be preferred.",
            score: 0,
            why: "Fit improves because delinquency is nearly the outcome (it predicts default). Better fit is the wrong criterion here.",
            next: "proj"
          }
        ]
      },
      proj: {
        say: "Under severely adverse, unemployment rises to 10%. In your controlled model, what value does delinquency status take in the projection?",
        options: [
          {
            t: "Project it from the scenario (a transition model); holding it fixed freezes the main stress channel.",
            score: 2,
            why: "Correct. A mediator used as a driver must be forecast within the scenario, because it is itself an outcome of the shock."
          },
          {
            t: "Hold it at its latest actual value, which keeps the loan-level state and avoids a second model to validate.",
            score: 1,
            why: "That removes the very channel the scenario operates through, so stress losses are understated."
          },
          {
            t: "Set it to the portfolio average delinquency rate, which avoids loan-level noise and keeps the projection simple.",
            score: 0,
            why: "That ignores the loan-level state and the scenario entirely."
          }
        ]
      },
      trans: {
        say: "Fine. If you want the delinquency state in the model for early-warning purposes, how do you make it stress-consistent?",
        options: [
          {
            t: "Model roll rates (current → 30 → 60 → default) with macro drivers on each transition, so the scenario generates the delinquency mix.",
            score: 2,
            why: "Correct. Macro drivers act on transitions, and the mediator becomes an output of the scenario, not an input."
          },
          {
            t: "Keep the delinquency control for early warning in the PD model and add a 40% overlay to stressed losses to close the gap.",
            score: 1,
            why: "The overlay is arbitrary. A properly specified transition model yields the number from the data."
          },
          {
            t: "Hold delinquency status at its jump-off value for all quarters, which keeps the model stable and transparent to reviewers.",
            score: 0,
            why: "A static state ignores how the scenario moves loans through the buckets."
          }
        ]
      }
    },
    why: "Mediators (delinquency, utilization, behavior scores updated post-shock) soak up the macro effect when added as controls. For stress you need the total effect, from the macro driver through all channels, either with the mediators omitted or with the mediators projected from the scenario.",
    atWork: "Before adding a control, ask 'could unemployment move this variable?'. If yes, it is on the causal path and shouldn't be held fixed in a stress model."
  },
  {
    id: "reg-045",
    topic: "reg",
    tier: 1,
    format: "mcq",
    card: "reg-logit",
    q: "A challenger probit PD model has an unemployment coefficient of 0.19; the champion logit has 0.33. A reviewer writes: 'the challenger says unemployment matters 42% less than the champion'. What is the correct comment?",
    options: [
      {
        t: "The scales differ: logit coefficients are about 1.6–1.8× probit. Compare predicted PDs under the scenario",
        ok: true,
        why: "Correct. The logistic distribution has a larger variance than the standard normal, so the same relationship gives larger logit coefficients (0.33/0.19 = 1.7). Compare predicted PDs or marginal effects, not raw coefficients."
      },
      {
        t: "The reviewer is right: a smaller coefficient means a smaller effect, so the challenger understates unemployment sensitivity",
        why: "Coefficients are only comparable within the same link function and scale."
      },
      {
        t: "The probit is misspecified, because the same data and drivers should give the same unemployment coefficient",
        why: "Different links give different coefficients for the same data. Nothing is wrong."
      },
      {
        t: "Divide the logit coefficient by 1.7 to compare; the result must be exactly the probit coefficient",
        why: "The rescaling is only a rule of thumb (about 1.6–1.8). The two models differ in tail shape, and the coefficients will not be proportional exactly."
      }
    ],
    why: "Latent-variable models fix the error scale: σ = 1 for probit, π/√3 ≈ 1.81 for logit, so coefficients differ by about that factor. Compare predicted stressed PDs, which is where the models' tails differ.",
    atWork: "In champion–challenger comparisons, show stressed PD paths side by side rather than coefficient tables across link functions."
  },
  {
    id: "reg-046",
    topic: "reg",
    tier: 2,
    format: "flaw",
    card: "reg-inference",
    q: "From a segment-level loss-rate regression memo. Tap every line with a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Data: 180 segment-years of default rates (CRE, C&I, cards, auto); obligor counts range from 25 to 18,000.",
        "Breusch–Pagan rejects homoskedasticity (p < 0.001); residual variance falls with obligor count.",
        "Remedy: White robust standard errors, which 'restore the efficiency of the OLS estimates'.",
        "Segment-years with fewer than 100 obligors (31 of 180) were dropped after we inspected which cells had the largest residuals.",
        "Unemployment coefficient: unweighted 0.31 (SE 0.06); exposure-weighted 0.29 (SE 0.05); both are shown in the appendix.",
        "Segment fixed effects are included.",
        "Fitted default rates are floored at 0% for reporting.",
        "Stressed default rates under the two weightings agree within 0.1pp."
      ]
    },
    flaws: [
      {
        line: 2,
        why: "Robust SEs correct inference, not efficiency. OLS remains inefficient under heteroskedasticity; if you want efficiency, use WLS (weights ∝ obligor count) or a GLM with a binomial variance, with robust SEs on top."
      },
      {
        line: 3,
        why: "Dropping cells because of their residuals is results-driven trimming. A small-count rule (n < 100) is legitimate only if set before looking at residuals, and then it should be applied for noise reasons and disclosed with a sensitivity."
      }
    ],
    why: "The heteroskedasticity here is explained by cell size, so the weighting model is natural. Showing weighted and unweighted results, segment FE, flooring for reporting only, and agreement in stressed rates are all good practice.",
    atWork: "Before trimming small cells, write down the rule, apply it blind to residuals, and show the estimates with all cells."
  },
  {
    id: "reg-047",
    topic: "reg",
    tier: 2,
    format: "mcq",
    card: "reg-inference",
    q: "After seeing a poor 2020–2023 fit, a developer runs a Chow test for a structural break at 2020Q1 on a 2005–2023 auto model (16 post-break quarters). It rejects stability (p = 0.004). What is the right interpretation?",
    options: [
      {
        t: "The date was picked after seeing the data, so p is overstated; use sup-F (Quandt–Andrews) critical values",
        ok: true,
        why: "Correct. Chow assumes a known break date; a data-chosen date needs critical values that account for the search. Also check robustness with HAC SEs, and note that with 16 post-break quarters the power and the post-break estimates are weak."
      },
      {
        t: "The test confirms a structural break at 2020Q1, so estimate the model on 2020–2023 only, where the new regime applies",
        why: "Sixteen quarters are too few to re-estimate a multi-driver model, and the 2020–21 period is distorted by policy support."
      },
      {
        t: "A rejection is irrelevant: the Chow test requires normal errors and the quarterly NCO residuals are visibly fat-tailed",
        why: "Normality is not the central issue; the pre-specified break date and heteroskedasticity are."
      },
      {
        t: "The test is conclusive at p = 0.004: failing to reject would have proved stability, so rejecting proves a break",
        why: "Non-rejection is not proof of stability, especially with 16 post-break observations. And here the rejection is overstated because of the date search."
      }
    ],
    why: "A Chow test needs the break date to be exogenous. If you search over candidate dates, use the sup-F distribution. A break signal in 2020 may also reflect an outlier episode rather than a new regime, so compare with an event dummy specification.",
    atWork: "Define candidate break dates before testing, and report the sup-F or a dummy-based alternative together with rolling coefficient plots."
  },
  {
    id: "reg-048",
    topic: "reg",
    tier: 2,
    format: "chain",
    card: "reg-omit",
    q: "A CFO call about a rule-of-thumb sensitivity taken from the NCO model.",
    nodes: {
      start: {
        say: "Your note says each 1pp of unemployment raises NCOs by 12% (coefficient 0.12 in logs). Treasury's scenario has unemployment up 4pp, so I'll tell the board 48%. Right?",
        options: [
          {
            t: "Not quite: the effect is exp(0.12 × 4) − 1 = 61.6%, holding other drivers fixed.",
            score: 2,
            why: "Correct. You fix the log approximation and flag that the scenario moves other drivers as well, so a full driver attribution is needed.",
            next: "total"
          },
          {
            t: "About 48%, since 0.12 × 4 is the log effect, plus whatever the other drivers add in the scenario.",
            score: 1,
            why: "The 48% is the log-approximation error: 0.12 × 4 = 0.48 is in log points, so the actual rise is 61.6%.",
            next: "total"
          },
          {
            t: "Yes, 48%: 12% per pp times four pp is the unemployment effect, and the board only needs that single figure.",
            score: 0,
            why: "It treats log points as percentages and ignores the other drivers.",
            next: "total"
          }
        ]
      },
      total: {
        say: "Treasury's scenario also has GDP growth down 3pp. Your model has −0.05 on GDP growth (per pp), and historically unemployment and GDP move together. So what is the right number for the board, and what does 'the effect of unemployment' mean here?",
        options: [
          {
            t: "Use the full model: exp(0.12×4 + 0.05×3) − 1 = 88%. Each β is a partial effect; sum every driver that moves.",
            score: 2,
            why: "Correct. Partial vs total: the 12% is a partial effect holding GDP fixed. Sum the contributions of every driver that moves in the scenario, then exponentiate; no single coefficient is 'the effect of unemployment'."
          },
          {
            t: "Use 61.6%: GDP is already embedded in unemployment through their correlation, so adding it would double count.",
            score: 1,
            why: "The model holds GDP fixed when estimating the unemployment coefficient, so GDP's own contribution (+15 log points) is not in the 61.6%."
          },
          {
            t: "Add the coefficients: 0.12 + 0.05 = 0.17 per pp of unemployment, since GDP and unemployment move together.",
            score: 0,
            why: "That mixes units: the GDP coefficient applies to GDP growth, not unemployment. The pooled-slope idea only works if the two variables move one-for-one."
          }
        ]
      }
    },
    why: "Log points add, percentages don't: 0.48 + 0.15 = 0.63 log points, a rise of exp(0.63) − 1 = 87.7%. Each coefficient is a partial effect. When the scenario moves several correlated drivers, the projection is the sum of all β × move terms.",
    atWork: "Quote sensitivities as 'per driver, holding others fixed' and scenario impacts as the full decomposition in log points, converted at the end with exp()."
  },
  {
    id: "reg-049",
    topic: "reg",
    tier: 1,
    format: "mcq",
    card: "reg-inference",
    q: "A card account-level PD model is fit on 8 million account-months, and every variable has p < 0.0001, including a minor behavior flag. A validator asks how you decided which drivers matter. What is the best answer?",
    options: [
      {
        t: "By economic size and out-of-sample lift: at this n almost anything is significant",
        ok: true,
        why: "Correct. With millions of observations, tiny effects are significant. Rank drivers by the effect of a scenario-sized move on stressed PD, plus out-of-sample lift and stability."
      },
      {
        t: "By significance: p < 0.0001 shows every variable has a strong effect, including the behavior flag",
        why: "A p-value says the effect is distinguishable from zero, not that it's large. At large n it says very little."
      },
      {
        t: "Subsample to about 10,000 accounts until only the strongest drivers stay significant, then keep those",
        why: "That's selecting variables by manipulating n, a results-driven procedure with no statistical meaning."
      },
      {
        t: "Apply a Bonferroni correction across all tested drivers to restore meaningful p-values at this sample size",
        why: "Bonferroni guards against many tests, not against large n. At p < 0.0001, tiny effects would still survive."
      }
    ],
    why: "Standard errors shrink like 1/√n, so any nonzero effect becomes significant. Use effect size × scenario move, incremental lift in out-of-sample metrics, and stability across vintages to rank drivers.",
    atWork: "Show each driver's contribution to stressed PD alongside its coefficient, and drop terms that move the output by less than a materiality threshold set in advance."
  },
  {
    id: "reg-050",
    topic: "reg",
    tier: 3,
    format: "mcq",
    card: "reg-inference",
    q: "A regional panel: 8 regions × 60 quarters, with quarter fixed effects absorbing common macro shocks. The key regressor is region-specific HPI growth. Errors are serially correlated within region, so the developer clusters by region and reports tight CIs. A validator says they can't be trusted. Best reply?",
    options: [
      {
        t: "Region is the right level but 8 clusters is too few, so SEs are biased down; use a wild cluster bootstrap",
        ok: true,
        why: "Correct. Cluster-robust asymptotics need many clusters; rules of thumb put the comfort zone around 30–40, so 8 is well short. Use a wild cluster bootstrap or small-cluster corrections with t(G−1) critical values, and show the result isn't driven by one region."
      },
      {
        t: "Clustering by region is correct because that is where the serial correlation sits, so the intervals stand",
        why: "Tempting because the dimension is right. The problem is the count: with 8 clusters the variance estimator is noisy and biased downward."
      },
      {
        t: "Switch to clustering by quarter, which gives 60 clusters and so satisfies the many-clusters requirement",
        why: "More clusters is not the goal. Quarter effects already absorb the common shocks, and the dependence left is serial correlation within region, which quarter clustering does not capture."
      },
      {
        t: "Use conventional SEs, since 480 observations is plenty and clustering only matters with few observations",
        why: "Total observations don't matter here. Conventional SEs ignore the within-region serial correlation and would be even tighter."
      }
    ],
    why: "Cluster-robust inference is asymptotic in the number of clusters, not observations. 30–40 clusters is a common rule of thumb for 'enough', not a bright line, and 8 is well below it. With few clusters, use a wild cluster bootstrap or t(G−1) critical values and check leave-one-cluster-out stability.",
    atWork: "State the number of clusters next to every clustered-SE table. If a dimension has fewer than roughly 30–40 clusters (a rule of thumb), add a wild cluster bootstrap check."
  },
);
