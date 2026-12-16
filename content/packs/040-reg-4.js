(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
  {
    id: "reg-039",
    topic: "reg",
    tier: 2,
    format: "mcq",
    card: "reg-logs",
    q: "A log model of CRE loss severity has residual variance 0.25 in benign quarters and 0.64 in recession quarters. Residual variance is how spread out the errors are. The team applies one pooled correction, exp(σ²/2), with σ² = 0.36. It converts the model back to mean losses in every scenario. A colleague says the correction cancels in scenario-to-baseline ratios. What is the issue?",
    options: [
      {
        t: "It cancels only if spread is constant. Under stress the spread is larger, so the pooled factor understates losses by about 13%",
        ok: true,
        why: "Correct. With unequal spread, the correction depends on the scenario. The pooled factor is 1.20. The stress-regime factor is exp(0.32) = 1.38. So the pooled factor understates the stressed mean by about 13%. Model the spread as a function of the drivers, or use regime-specific corrections."
      },
      {
        t: "Nothing. Ratios of scenario to baseline are unaffected by any correction factor, so the pooled exp(σ²/2) is harmless",
        why: "That is true only if the factor is the same in both. Here the baseline needs 1.13 and stress needs 1.38. So the true stress multiple carries an extra factor of about 1.22 that a pooled correction drops."
      },
      {
        t: "Drop the correction altogether. OLS in logs is unbiased, so exp(fitted) is already the mean",
        why: "OLS is unbiased for the average of ln y, not for the average of y. By Jensen's inequality, exp of the average of ln y understates the average of y."
      },
      {
        t: "Use the median forecast, exp(fitted), in stress. It does not depend on σ², so it is robust to changes in variance",
        why: "The median ignores the fatter right tail. That tail drives expected losses, and stress tests are meant to capture it."
      }
    ],
    simple: "The correction depends on how spread out the errors are. Stress has a wider spread than the baseline. So one pooled factor is too small for stress.",
    why: "Pooled: exp(0.18) = 1.197. Stress-regime: exp(0.32) = 1.377. 1.197 / 1.377 = 0.87, so the stressed mean is about 13% low. Baseline factor exp(0.125) = 1.133, so the pooled approach also overstates the baseline by about 6%. That shrinks the apparent stress multiple.",
    atWork: "Test whether residual variance depends on the drivers (a Breusch–Pagan test, or a check by regime). If it does, convert back with a variance function, or with regime-specific smearing."
  },
  {
    id: "reg-040",
    topic: "reg",
    tier: 2,
    format: "flaw",
    card: "reg-logit",
    q: "From an auto PD logit model document. Tap every line that has a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Model: 12-month default logit on 2.1 million loan-years. Drivers: debt-to-income (DTI), FICO score, loan-to-value (LTV) and state unemployment (lag 1 quarter).",
        "DTI coefficient = 0.04 per point, read as 'a 10-point higher DTI raises default probability by 40%'.",
        "Portfolio sensitivity to unemployment is the marginal effect at the average inputs, multiplied by the scenario change of +5 points.",
        "Odds ratio for FICO per 10 points = 0.91 (95% confidence interval 0.89–0.93).",
        "Calibration by PD decile (10 groups sorted by PD) on a 2022–23 holdout: predicted within 10% of observed in 9 of 10 deciles.",
        "State unemployment enters with a one-quarter lag to reflect reporting delay.",
        "The logit is kept over the earlier probit. Coefficients are not comparable across the two without rescaling.",
        "Standard errors are clustered two ways: by state and by quarter."
      ]
    },
    flaws: [
      {
        line: 1,
        why: "0.04 × 10 = 0.40 is a change in log-odds. Odds rise by exp(0.40) − 1 = 49%. The PD rise depends on the starting PD. At 2% it is about 48%. At a 30% starting PD it is only about 30%. 'PD rises by 40%' is wrong at realistic auto-loan starting points."
      },
      {
        line: 2,
        why: "A marginal effect at the average inputs is a local slope, for a borrower who is not in the book. Applied to a large 5-point shock, it misses the curve. Shift unemployment by 5 points for every loan, and recompute each PD."
      }
    ],
    simple: "A logit gives odds, not direct probabilities. Its effects depend on each loan's starting PD. Test scenarios by moving every loan and recomputing its PD.",
    why: "The classic logit mistakes are treating log-odds as probabilities, and using one marginal effect for a curved, varied book. The FICO odds ratio (exp(−0.09) = 0.91), decile calibration, lagged state variable, scale caveat and two-way clustering are all fine.",
    atWork: "In logit documents, quote odds ratios as odds ratios. Produce stress sensitivities by re-scoring the whole book under the scenario."
  },
  {
    id: "reg-041",
    topic: "reg",
    tier: 3,
    format: "mcq",
    card: "reg-inference",
    q: "A developer adds quarter fixed effects (one dummy per quarter) to a 30-bank panel. The aim is to 'absorb everything common to the cycle'. The unemployment and HPI coefficients then show as dropped or odd. The developer asks whether this is a bug. What do you tell them?",
    options: [
      {
        t: "Expected. Quarter-only variables are collinear with the quarter dummies. Use bank effects plus macro drivers, with quarter clustering",
        ok: true,
        why: "Correct. Time fixed effects absorb all common variation. That is exactly the variation the stress model must measure. Use bank effects plus macro drivers. Or keep time effects only to study differences between banks, through interactions."
      },
      {
        t: "A software bug. Time effects and macro variables are separate regressors, and both should estimate with 30 banks per quarter",
        why: "A full set of quarter dummies spans every quarter-only variable. So the macro terms are exact combinations of the dummies."
      },
      {
        t: "Keep the time effects. Use their estimates as the macro sensitivity, mapping the 40 quarterly intercepts to unemployment and HPI",
        why: "The time effects are 40 free intercepts. They describe what happened historically, not how losses respond to unemployment or HPI. So they cannot be projected under a scenario."
      },
      {
        t: "Drop one macro variable, and the rest become identified. Only one needs to be absorbed by the dummies",
        why: "Dropping a variable does not help. Any combination of quarter-only variables still lies within the span of the quarter dummies."
      }
    ],
    simple: "Quarter dummies absorb anything that is the same for all banks in a quarter. Macro drivers are the same for all banks, so they get absorbed too. That is not a bug.",
    why: "Time effects capture the average common shock, but say nothing about its drivers. For a stress model you need the effect of specific macro variables. So use macro drivers directly. Use bank effects for differences between banks. Or interact macro variables with bank traits to explain differences in sensitivity.",
    atWork: "To estimate bank-specific sensitivity to the cycle, use interaction terms (macro × bank trait) with bank effects. Check the interactions for stability across sub-samples."
  },
  {
    id: "reg-042",
    topic: "reg",
    tier: 3,
    format: "mcq",
    card: "reg-omit",
    q: "An NCO model includes unemployment and HPI growth. Their historical correlation is −0.88. The variance inflation factor (VIF) is 8. The developer says: 'collinearity is irrelevant because we only forecast.' The severely adverse scenario has HPI down 25%, with a milder unemployment rise than past recessions. What is the problem?",
    options: [
      {
        t: "Harmless only if the scenario keeps the past correlation. This one breaks it, so measure the coefficient uncertainty",
        ok: true,
        why: "Correct. The stable quantity is the combined effect along the historical pattern. Off that pattern, the forecast depends on the poorly identified single slopes. So measure the coefficient uncertainty, and test other specifications."
      },
      {
        t: "Collinearity biases the coefficients. So the forecast is biased under any scenario, and the model must be rebuilt",
        why: "Collinearity does not bias OLS. It hurts precision, and it hurts prediction when the scenario's pattern differs from the sample's."
      },
      {
        t: "The VIF of 8 is below the usual cutoff of 10. So there is no issue for estimation or scenario forecasting",
        why: "A cutoff is a common guideline. It says nothing about whether a scenario is relevant. The scenario's mix matters more than the VIF."
      },
      {
        t: "Drop HPI growth, the less significant variable. The collinearity then disappears, and so does the problem",
        why: "That trades imprecision for omitted-variable bias. A −25% HPI path would then have no effect at all, so the model is blind to the scenario's main shock."
      }
    ],
    simple: "Two drivers that move together make single effects hard to measure. A scenario that breaks that link can give wrong results. Measure the uncertainty first.",
    why: "Prediction variance at a new point x₀ is x₀ᵀ(XᵀX)⁻¹x₀ × σ². When x₀ lies along the main direction of the data, it is small. When it lies across the correlated pair, it is large. A scenario where HPI falls far more than unemployment is far from that pattern.",
    atWork: "Compute stressed losses with simulated coefficient draws, from the estimated covariance. If the scenario's interval is much wider than the fit suggests, flag the scenario as outside the data."
  },
  {
    id: "reg-043",
    topic: "reg",
    tier: 3,
    format: "mcq",
    card: "reg-interact",
    q: "A card PD logit includes unemployment × FICO score. The interaction coefficient is small and not significant (p = 0.40). The analyst concludes that unemployment raises PD equally for all FICO bands. What is wrong with that?",
    options: [
      {
        t: "The PD effect (β × p × (1 − p)) depends on starting PD, even when the interaction is zero. Compare effects by FICO band",
        ok: true,
        why: "Correct. Subprime borrowers sit on the steep part of the curve, so the same log-odds shock gives a bigger point change. The coefficient on the product term is not the interaction effect on probability. Compare average marginal effects by band."
      },
      {
        t: "Nothing. An insignificant interaction means no difference between bands. So one unemployment sensitivity applies to every band",
        why: "That holds on the log-odds scale only. Differences in probability effects come from the curve itself. They appear even with a common log-odds slope."
      },
      {
        t: "Test the interaction one-sided, since the sign is known in advance. That would raise its significance",
        why: "One-sided tests do not address the issue. They also raise concerns about results-driven testing."
      },
      {
        t: "The p-value uses the wrong tail. Once corrected, the interaction is more significant than it looks",
        why: "The p-value is the usual two-sided test of β₃ = 0 on the log-odds scale. Tail choice is not the problem."
      }
    ],
    simple: "A logit's probability effect depends on where each borrower starts on the curve. So a zero interaction in log-odds can still give different PD effects by band.",
    why: "For p = Λ(xβ), ∂p/∂UR = (β_UR + β₃·FICO) × p(1−p). It varies with FICO through p, even when β₃ = 0. So the sign and significance on the probability scale can differ from those of the product-term coefficient.",
    atWork: "Report PD responses by FICO band (stressed minus baseline PD, in points), not only the interaction coefficient. State whether differences are in log-odds or in probability."
  },
  {
    id: "reg-044",
    topic: "reg",
    tier: 2,
    format: "chain",
    card: "reg-omit",
    q: "Model review for a card PD model. The developer added 'current delinquency status' as a control. Delinquency means the account is behind on payments.",
    nodes: {
      start: {
        say: "With 30 or more days past due (30+ DPD) status at t−1 added as a control, the unemployment coefficient falls from 0.18 to 0.05. Pseudo R-squared rises, and stress losses fall 40%. Why should I not accept that?",
        options: [
          {
            t: "Delinquency is a mediator. Adding it blocks the unemployment channel, so 0.05 is only the direct effect.",
            score: 2,
            why: "Right. This is a bad control. Unemployment causes delinquency, and delinquency causes default. Adding it hides the effect you need. The scenario needs the total effect. So drop it, or model its changes using macro drivers.",
            next: "trans"
          },
          {
            t: "More controls mean less omitted-variable bias. So the controlled model is better, and the 40% lower stress loss is a real gain.",
            score: 1,
            why: "Controls reduce bias only when they are not outcomes of the driver. A variable that the shock itself changes creates bias instead.",
            next: "proj"
          },
          {
            t: "Pseudo R-squared rose and delinquency is highly significant. So by every fit measure, the controlled model should win.",
            score: 0,
            why: "Fit improves because delinquency is almost the outcome itself. It predicts default closely. Better fit is the wrong test here.",
            next: "proj"
          }
        ]
      },
      proj: {
        say: "Under severely adverse, unemployment rises to 10%. In your controlled model, what value does delinquency status take in the projection?",
        options: [
          {
            t: "Project it from the scenario, using a transition model. Holding it fixed freezes the main stress channel.",
            score: 2,
            why: "Correct. A mediator used as a driver must be forecast within the scenario, because the shock itself changes it."
          },
          {
            t: "Hold it at its latest actual value. That keeps the loan-level state and avoids a second model to validate.",
            score: 1,
            why: "That removes the very channel the scenario works through. So stress losses are understated."
          },
          {
            t: "Set it to the portfolio average delinquency rate. That avoids loan-level noise and keeps the projection simple.",
            score: 0,
            why: "That ignores each loan's state and the scenario entirely."
          }
        ]
      },
      trans: {
        say: "Fine. If you want the delinquency state in the model for early warning, how do you make it stress-consistent?",
        options: [
          {
            t: "Model roll rates (current to 30 to 60 to default), with macro drivers on each move. The scenario then sets the mix.",
            score: 2,
            why: "Correct. Macro drivers act on each move between buckets. The delinquency state becomes an output of the scenario, not an input."
          },
          {
            t: "Keep the delinquency control for early warning in the PD model. Add a 40% overlay to stressed losses to close the gap.",
            score: 1,
            why: "The overlay is arbitrary. A properly specified transition model gives the number from the data."
          },
          {
            t: "Hold delinquency status at its starting value for all quarters. That keeps the model stable and clear to reviewers.",
            score: 0,
            why: "A fixed state ignores how the scenario moves loans between buckets."
          }
        ]
      }
    },
    simple: "Delinquency is partly caused by unemployment. Adding it as a control hides that effect. For stress, let the scenario drive delinquency instead.",
    why: "Mediators (delinquency, card utilization, behavior scores that update after a shock) absorb the macro effect when added as controls. For stress you need the total effect, from the macro driver through all channels. Either leave the mediators out, or project them from the scenario.",
    atWork: "Before adding a control, ask: could unemployment move this variable? If yes, it is on the causal path. Do not hold it fixed in a stress model."
  },
  {
    id: "reg-045",
    topic: "reg",
    tier: 1,
    format: "mcq",
    card: "reg-logit",
    q: "A challenger probit PD model has an unemployment coefficient of 0.19. The champion logit has 0.33. A reviewer writes: 'the challenger says unemployment matters 42% less than the champion.' Probit and logit are two curve shapes for the same kind of model. What is the correct comment?",
    options: [
      {
        t: "The scales differ. Logit coefficients are about 1.6 to 1.8 times probit ones. Compare predicted PDs under the scenario",
        ok: true,
        why: "Correct. The logistic curve has a wider spread than the normal curve. So the same relationship gives larger logit coefficients (0.33 / 0.19 = 1.7). Compare predicted PDs or marginal effects, not raw coefficients."
      },
      {
        t: "The reviewer is right. A smaller coefficient means a smaller effect, so the challenger understates unemployment",
        why: "Coefficients are only comparable within the same link function and scale."
      },
      {
        t: "The probit is misspecified. The same data and drivers should give the same unemployment coefficient",
        why: "Different link functions give different coefficients for the same data. Nothing is wrong with the probit."
      },
      {
        t: "Divide the logit coefficient by 1.7 to compare. The result must match the probit coefficient exactly",
        why: "That rescaling is only a common guideline (about 1.6 to 1.8). The two curves differ in tail shape, so the coefficients will not match exactly."
      }
    ],
    simple: "Logit and probit coefficients live on different scales. So you cannot compare them directly. Compare the PDs each model predicts under the same scenario.",
    why: "Latent-variable models fix the error scale: σ = 1 for probit, and π/√3 ≈ 1.81 for logit. So coefficients differ by about that factor. Compare predicted stressed PDs, which is where the two models' tails differ.",
    atWork: "In champion–challenger comparisons, show stressed PD paths side by side. Do not compare coefficient tables across link functions."
  },
  {
    id: "reg-046",
    topic: "reg",
    tier: 2,
    format: "flaw",
    card: "reg-inference",
    q: "From a segment-level loss-rate regression memo. Tap every line that has a real problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Data: 180 segment-years of default rates (CRE, C&I, cards, auto). Obligor counts (borrowers) range from 25 to 18,000.",
        "A Breusch–Pagan test rejects equal error spread (p < 0.001). Residual variance falls as obligor count rises.",
        "Remedy: White robust standard errors, which 'restore the efficiency of the OLS estimates'.",
        "Segment-years with fewer than 100 obligors (31 of 180) were dropped after we inspected which cells had the largest residuals.",
        "Unemployment coefficient: unweighted 0.31 (SE 0.06); exposure-weighted 0.29 (SE 0.05). Both are shown in the appendix.",
        "Segment fixed effects are included.",
        "Fitted default rates are set to at least 0% for reporting.",
        "Stressed default rates under the two weightings agree within 0.1 points."
      ]
    },
    flaws: [
      {
        line: 2,
        why: "Robust SEs fix inference, not efficiency. OLS stays inefficient under unequal spread. For efficiency, use weighted least squares (weights proportional to obligor count), or a GLM with a binomial variance. Then add robust SEs on top."
      },
      {
        line: 3,
        why: "Dropping cells because of their residuals is results-driven trimming. A small-count rule (fewer than 100) is fine only if it was set before looking at residuals. Then apply it for noise reasons, and disclose it with a sensitivity test."
      }
    ],
    simple: "Robust errors fix the test results, not the estimate's precision. Dropping cells after seeing their residuals picks the results you want. Set rules first.",
    why: "Here the unequal spread is explained by cell size, so a weighting model is natural. Showing weighted and unweighted results, segment fixed effects, floors used only for reporting, and agreement in stressed rates are good practice.",
    atWork: "Before trimming small cells, write down the rule. Apply it without looking at residuals, and show the estimates with all cells."
  },
  {
    id: "reg-047",
    topic: "reg",
    tier: 2,
    format: "mcq",
    card: "reg-inference",
    q: "After seeing a poor 2020–2023 fit, a developer runs a Chow test for a structural break at 2020Q1. The model is a 2005–2023 auto model with 16 post-break quarters. A Chow test checks whether the coefficients change at a set date. The test rejects stability (p = 0.004). What is the right interpretation?",
    options: [
      {
        t: "The date was picked after seeing the data, so the evidence is overstated. Use sup-F (Quandt–Andrews) critical values",
        ok: true,
        why: "Correct. A Chow test assumes a break date known in advance. A date chosen from the data needs critical values that allow for the search. Also check with HAC standard errors. With 16 post-break quarters, the power and the new estimates are weak."
      },
      {
        t: "The test confirms a break at 2020Q1. So estimate the model on 2020–2023 only, where the new regime applies",
        why: "Sixteen quarters are too few to re-estimate a model with many drivers. And the 2020–21 period was distorted by policy support."
      },
      {
        t: "A rejection is irrelevant. The Chow test needs normal errors, and the NCO residuals have fat tails",
        why: "Normality is not the central issue. The pre-set break date and unequal error spread are."
      },
      {
        t: "The test is conclusive at p = 0.004. Failing to reject would have proved stability, so rejecting proves a break",
        why: "Not rejecting is not proof of stability, especially with 16 post-break quarters. Here the rejection is overstated because of the date search."
      }
    ],
    simple: "A test that picks its break date after seeing the data is biased toward finding a break. Use critical values that allow for that search.",
    why: "A Chow test needs the break date to be set in advance. If you search over candidate dates, use the sup-F distribution. A break signal in 2020 may also reflect an outlier episode, not a new regime. So compare it with an event dummy specification.",
    atWork: "Define candidate break dates before testing. Report the sup-F result or a dummy-based alternative, together with rolling coefficient plots."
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
            t: "Not quite. The effect is exp(0.12 × 4) − 1 = 61.6%, holding other drivers fixed.",
            score: 2,
            why: "Correct. You fix the log approximation. You also flag that the scenario moves other drivers, so a full driver attribution is needed.",
            next: "total"
          },
          {
            t: "About 48%. The log effect is 0.12 × 4, plus whatever the other drivers add in the scenario.",
            score: 1,
            why: "The 48% is a log-approximation error. 0.12 × 4 = 0.48 is in log points. So the actual rise is 61.6%.",
            next: "total"
          },
          {
            t: "Yes, 48%. 12% per point times four points is the unemployment effect. The board only needs that one figure.",
            score: 0,
            why: "It treats log points as percentages, and it ignores the other drivers.",
            next: "total"
          }
        ]
      },
      total: {
        say: "Treasury's scenario also has GDP growth down 3pp. Your model has −0.05 on GDP growth (per pp). Historically, unemployment and GDP move together. So what is the right number for the board? And what does 'the effect of unemployment' mean here?",
        options: [
          {
            t: "Use the full model: exp(0.12 × 4 + 0.05 × 3) − 1 = 88%. Each coefficient is a partial effect. Add up every driver that moves.",
            score: 2,
            why: "Correct. The 12% is a partial effect, holding GDP fixed. Add the contributions of every driver that moves in the scenario, then convert with exp. No single coefficient is 'the effect of unemployment'."
          },
          {
            t: "Use 61.6%. GDP is already embedded in unemployment through their correlation, so adding it would double count.",
            score: 1,
            why: "The model holds GDP fixed when it estimates the unemployment coefficient. So GDP's own contribution (+15 log points) is not in the 61.6%."
          },
          {
            t: "Add the coefficients: 0.12 + 0.05 = 0.17 per point of unemployment, since GDP and unemployment move together.",
            score: 0,
            why: "That mixes units. The GDP coefficient applies to GDP growth, not unemployment. Pooling slopes only works if the two variables move one for one."
          }
        ]
      }
    },
    simple: "The 12% is a partial effect. It assumes GDP stays fixed. Add up every driver that moves in the scenario, then convert the total to a percent.",
    why: "Log points add up, but percentages do not. 0.48 + 0.15 = 0.63 log points, a rise of exp(0.63) − 1 = 87.7%. Each coefficient is a partial effect. When the scenario moves several correlated drivers, the projection is the sum of all β × move terms.",
    atWork: "Quote sensitivities as 'per driver, holding others fixed'. Show scenario impacts as a full breakdown in log points, converted at the end with exp()."
  },
  {
    id: "reg-049",
    topic: "reg",
    tier: 1,
    format: "mcq",
    card: "reg-inference",
    q: "A card account-level PD model is fit on 8 million account-months. Every variable has p < 0.0001, including a minor behavior flag. A validator asks how you decided which drivers matter. What is the best answer?",
    options: [
      {
        t: "By economic size and out-of-sample lift. At this sample size, almost anything is significant",
        ok: true,
        why: "Correct. With millions of observations, tiny effects are significant. So rank drivers by the effect of a scenario-sized move on stressed PD. Add out-of-sample lift and stability across loan groups by start date (vintages)."
      },
      {
        t: "By significance. p < 0.0001 shows that every variable has a strong effect, including the behavior flag",
        why: "A p-value says the effect is different from zero. It does not say the effect is large. At this sample size it says very little."
      },
      {
        t: "Subsample to about 10,000 accounts, until only the strongest drivers stay significant. Keep those",
        why: "That selects variables by changing the sample size. It is a results-driven choice with no real statistical meaning."
      },
      {
        t: "Apply a Bonferroni correction across all tested drivers. That restores meaningful p-values at this sample size",
        why: "Bonferroni guards against many tests, not against large samples. At p < 0.0001, tiny effects would still pass."
      }
    ],
    simple: "With millions of rows, almost any effect is statistically significant. Pick drivers by how much they move stressed PD, and by how well they predict new data.",
    why: "Standard errors shrink with the square root of n, so any nonzero effect becomes significant. Rank drivers by effect size times the scenario move. Also use incremental lift in out-of-sample results, and stability across vintages.",
    atWork: "Show each driver's contribution to stressed PD next to its coefficient. Drop terms that move the output by less than a materiality threshold set in advance."
  },
  {
    id: "reg-050",
    topic: "reg",
    tier: 3,
    format: "mcq",
    card: "reg-inference",
    q: "A regional panel has 8 regions and 60 quarters. Quarter fixed effects absorb common macro shocks. The key input is region-specific HPI growth. Errors are serially correlated within each region. The developer clusters by region and reports tight confidence intervals (CIs). A validator says they cannot be trusted. What is the best reply?",
    options: [
      {
        t: "Region is the right level, but 8 clusters is too few, so SEs are biased down. Use a wild cluster bootstrap",
        ok: true,
        why: "Correct. Cluster-robust methods need many clusters. Rules of thumb put the comfort zone around 30 to 40, so 8 is well short. Use a wild cluster bootstrap, or small-cluster corrections with t(G−1) critical values, where G is the cluster count. Show the result is not driven by one region."
      },
      {
        t: "Clustering by region is correct, because that is where the serial correlation sits. So the intervals stand",
        why: "The dimension is right, which makes it tempting. But the count is the problem. With 8 clusters, the variance estimate is noisy and biased downward."
      },
      {
        t: "Switch to clustering by quarter. That gives 60 clusters, which meets the many-clusters requirement",
        why: "More clusters is not the goal. Quarter effects already absorb the common shocks. The dependence left is serial correlation within each region, which quarter clustering does not capture."
      },
      {
        t: "Use conventional SEs. With 480 observations, that is plenty, and clustering matters only in small samples",
        why: "Total observations do not matter here. Conventional SEs ignore the serial correlation within regions, so they would be even tighter."
      }
    ],
    simple: "Clustered standard errors need many clusters to be reliable. Eight regions is too few. Use a method built for small numbers of clusters.",
    why: "Cluster-robust inference is asymptotic in the number of clusters, not observations. 30 to 40 clusters is a common common guideline, not a hard line. Eight is well below it. With few clusters, use a wild cluster bootstrap or t(G−1) critical values. Check leave-one-cluster-out stability.",
    atWork: "State the number of clusters next to every clustered-SE table. If a dimension has fewer than about 30 to 40 clusters, add a wild cluster bootstrap check."
  },
);
