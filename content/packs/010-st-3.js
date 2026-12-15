(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(...([
  {
    "id": "st-040",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-governance",
    "q": "Three weeks before submission, the CRO thinks the CRE model's severely adverse loss is too low and asks for a $350m overlay. Which package meets governance expectations?",
    "options": [
      {
        "t": "Add $350m as a management judgment line; the CRO owns the risk appetite, and executive sign-off is sufficient approval for a conservative adjustment.",
        "why": "Seniority is not evidence. Without a stated limitation and quantification, validators will call it a plug."
      },
      {
        "t": "Re-fit the CRE model's coefficients until the loss reaches about $350m higher, so the number comes out of the model rather than an overlay.",
        "why": "That is a results-driven model change. It hides the judgment inside the model and passes it off as a statistical result."
      },
      {
        "t": "Apply a $350m overlay as long as it raises loss, since conservative adjustments do not need separate support or a remediation date.",
        "why": "Overlays that are conservative still need justification. Unsupported conservatism distorts the SCB and the capital plan, and examiners treat it as a finding."
      },
      {
        "t": "Name the limitation, size the overlay from independent evidence, get governance approval with an owner, disclose it, and set a remediation date.",
        "ok": true,
        "why": "Correct. An overlay is acceptable when it addresses an identified limitation, is quantified from evidence (benchmark, sensitivity, history), is approved, documented and temporary."
      }
    ],
    "why": "Overlays exist to cover known model limitations, with evidence for size, approval, disclosure and an end date. Direction (up or down) doesn't change the standard.",
    "atWork": "Keep an overlay register: cause, size, evidence, approver, expiry. Review it every cycle and drive the count to zero."
  },
  {
    "id": "st-041",
    "topic": "st",
    "tier": 3,
    "format": "chain",
    "card": "st-governance",
    "q": "Model validation review of a $400m CRE overlay, 18% of the CRE loss.",
    "nodes": {
      "start": {
        "say": "Your overlay documentation says 'expert judgment, office exposure.' That's all. How was $400m sized?",
        "options": [
          {
            "t": "It wasn't documented well. I'll tie it to the price model's missing office sensitivity and size it from a benchmark and a range.",
            "score": 2,
            "why": "Right. You acknowledge the gap, name the limitation (the price model lacks office-specific sensitivity), size it from a benchmark office model and a sensitivity range, and attach the evidence and approval.",
            "next": "overlap"
          },
          {
            "t": "Our senior credit officers have thirty years of CRE experience, and the overlay reflects their considered view of office-market conditions.",
            "score": 0,
            "why": "Experience informs judgment but does not substitute for documented sizing.",
            "next": "overlap"
          },
          {
            "t": "It's roughly the gap to the peer median loss rate, which gives an external anchor for how much office stress we may be missing.",
            "score": 1,
            "why": "Peer comparison is useful evidence, but peers have different portfolios and the number must be built from your exposures.",
            "next": "overlap"
          }
        ]
      },
      "overlap": {
        "say": "The model's CRE LGD already uses the Fed's CRE price index, which falls 40%. How do I know the office overlay isn't counting the same price decline twice?",
        "options": [
          {
            "t": "Map what the model already captures, show the office-specific increment, and strip anything that overlaps.",
            "score": 2,
            "why": "Good. You define the incremental risk and remove overlap explicitly: the model covers the index-level fall and a property-type add-on, while the overlay adds office-specific excess decline, slower resolution and lower recovery capacity.",
            "next": "end"
          },
          {
            "t": "They're different, because the overlay is for office exposure and the model's index shock is applied at the all-CRE level.",
            "score": 0,
            "why": "Office is a subset of CRE, so the model already applies the index shock to office. Without a decomposition you cannot show it isn't double counting.",
            "next": "end"
          }
        ]
      },
      "end": {
        "say": "Last point: it's the third cycle running with an office overlay. What is the plan?",
        "options": [
          {
            "t": "Treat it as a model defect with a dated remediation item, and escalate if it isn't closed.",
            "score": 2,
            "why": "Correct. A recurring overlay is a symptom of a model weakness, and governance expects it to retire: remediate office-specific price and vacancy drivers and report overlay size each cycle."
          },
          {
            "t": "Keep it; it's been approved twice, and the underlying office risk has not changed since the committee last reviewed it.",
            "score": 0,
            "why": "Repeated approval does not remove the underlying limitation, and recurring overlays signal an unremediated model issue."
          }
        ]
      }
    },
    "why": "A defensible overlay has a cause, evidence-based sizing, no overlap with model-captured risk, approval and a remediation date. Repeating one without a fix is a finding in itself.",
    "atWork": "For every overlay, write one sentence on what the model already captures and one on what it does not. If you can't, it's not ready."
  },
  {
    "id": "st-042",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-governance",
    "q": "Segmentation design for a C&I PD satellite model. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "C&I segmented by industry (9), size band (3) and internal risk grade (pass, watch, substandard): 81 cells.",
        "Cells with fewer than 20 defaults over 2008–2024 are pooled with the nearest industry.",
        "Segment membership uses the risk grade at the end of the following quarter, for data availability.",
        "Energy was split into upstream, midstream and services in 2019; pre-2019 history stays under the old definition.",
        "Each cell has its own unemployment and spread coefficients, estimated separately.",
        "Segments are mutually exclusive and exhaustive at jump-off and reconcile to the general ledger total.",
        "Quarterly sample 2008Q1–2024Q4.",
        "Industry mapping uses 3-digit NAICS codes from FR Y-14Q."
      ]
    },
    "flaws": [
      {
        "line": 2,
        "why": "Using next-quarter grade is look-ahead: the grade can already reflect the default or deterioration being predicted. Membership must be measured at or before the observation date."
      },
      {
        "line": 3,
        "why": "Changing the segment definition without restating history breaks the series. The 2019 break will appear as a structural shift in energy default rates and corrupt the macro coefficients."
      },
      {
        "line": 4,
        "why": "Eighty-one separate macro responses estimated from sparse default counts will overfit and give inconsistent signs across cells. Use pooled macro coefficients with segment-level intercepts or shrinkage, and test stability."
      }
    ],
    "why": "Segmentation decides what data each coefficient sees. Look-ahead grades, unrestated redefinitions and per-cell macro slopes are classic reasons a satellite model looks good in-sample and behaves badly in stress.",
    "atWork": "For each segment, report defaults per cell and the standard error of its macro coefficient. Pool or shrink anything that can't support its own coefficient."
  },
  {
    "id": "st-043",
    "topic": "st",
    "tier": 3,
    "format": "mcq",
    "card": "st-governance",
    "q": "About 40% of your mortgage book is in California coastal MSAs. The Fed's scenario gives a national HPI path, and you expand it to MSAs using a linear regression of MSA price growth on national growth, estimated 2005–2023. What is the main risk?",
    "options": [
      {
        "t": "The beta mostly reflects one or two boom-bust episodes and may be asymmetric or unstable, so the regional fall could be mis-stated.",
        "ok": true,
        "why": "Correct. Regional betas are identified from very few cycles and bubble regions behave differently on the way down than on the way up. Test stability across sub-samples and for nonlinearity."
      },
      {
        "t": "A national scenario cannot be expanded to regions without the Fed's own regional paths, so concentrated books must be modelled at national level only.",
        "why": "Regional expansion is standard and necessary for concentrated books. The question is how well it is validated."
      },
      {
        "t": "Because the Fed provides the national path, regional errors cancel on aggregation, so the expansion adds little risk even with 40% in one region.",
        "why": "Errors cancel only if the portfolio is spread like the nation. Concentration, here 40% in one region, means they do not."
      },
      {
        "t": "The beta should be set to 1.0 for all regions to keep the expansion consistent with the national scenario and avoid unsupported estimates.",
        "why": "A beta of 1 is consistent with the national average but ignores regional differences, which is the entire reason to expand."
      }
    ],
    "why": "Regional expansion adds model risk where concentration is highest. Test beta stability, asymmetry and fit in 2007–2012, and consider whether the sum of regional paths reconciles with the national scenario.",
    "atWork": "Show the regional peak-to-trough path next to 2007–2012 actuals for the same MSAs. If the model's fall is much shallower, discuss it before the validator does."
  },
  {
    "id": "st-044",
    "topic": "st",
    "tier": 2,
    "format": "coef",
    "card": "st-governance",
    "q": "National HPI falls 25% peak to trough in the scenario. Using the state-expansion regression, what is the implied Florida HPI fall over the same period? Ignore the intercept.",
    "exhibit": {
      "type": "table",
      "head": [
        "Term (dep. var: Δln HPI, Florida, cumulative)",
        "Coef",
        "Std err"
      ],
      "rows": [
        [
          "Intercept",
          "0.00",
          "0.01"
        ],
        [
          "Δln HPI, national",
          "1.45",
          "0.20"
        ],
        [
          "R² (quarterly, 2005–2023)",
          "0.78",
          ""
        ]
      ]
    },
    "options": [
      {
        "t": "About −36%",
        "why": "This multiplies the percentage change by the beta: 1.45 × 25%. The model is in logs, so the beta applies to the log change, not the percent change."
      },
      {
        "t": "About −42%",
        "why": "This reads the log change (−0.417) as a percentage. The exponent step is needed to get back to a price change."
      },
      {
        "t": "About −25%",
        "why": "This ignores the beta. A coefficient of 1.45 says Florida moves 45% more than the nation in log terms."
      },
      {
        "t": "About −34%",
        "ok": true,
        "why": "Correct. National Δln = ln(0.75) = −0.2877. × 1.45 = −0.4171. exp(−0.4171) = 0.659, a 34.1% fall."
      }
    ],
    "why": "In log-log form the percent change is exp(β × ln(1 + national change)) − 1 = 0.75^1.45 − 1 = −34.1%. Naive scaling gives −36.3%, a 2pp error in collateral value that becomes more than that in LTV and LGD.",
    "atWork": "Standardise a helper that converts index changes with the right transform, so analysts do not rescale percentages by hand."
  },
  {
    "id": "st-045",
    "topic": "st",
    "tier": 2,
    "format": "chain",
    "card": "st-governance",
    "q": "CRO review of cross-model consistency before sign-off.",
    "nodes": {
      "start": {
        "say": "I've just seen that the loss models use the Fed unemployment path, which peaks at 10%. But the fee model's inputs came from last year's internal run, peaking at 8.5%. Does it matter?",
        "options": [
          {
            "t": "Yes. One scenario must drive every model, so I'd rerun the fee model on the current path, quantify the gap, and add a scenario-vintage check.",
            "score": 2,
            "why": "Right. Deposit, fee and loss assumptions need the same unemployment path. Inconsistent scenario inputs make the combined result internally incoherent.",
            "next": "sizing"
          },
          {
            "t": "Probably small, since fees are driven mostly by card spend and markets rather than by the unemployment path the loss team uses.",
            "score": 1,
            "why": "It may be small, but you must measure it. Assuming it is small is exactly what a reviewer will challenge.",
            "next": "sizing"
          },
          {
            "t": "The two are in different models, so they are independent, and each model can use the scenario vintage that was current when it was built.",
            "score": 0,
            "why": "They share the same macro environment. Independent models do not mean independent scenarios.",
            "next": "sizing"
          }
        ]
      },
      "sizing": {
        "say": "The rerun on the right path lowers PPNR by $210m. In the other direction, deposits in the severely adverse run grow 6% while unemployment is at its peak, which the loss team has not seen. What's your view?",
        "options": [
          {
            "t": "Check what drives it: deposit growth in stress can be real, but it must be an explicit assumption tested against 2008 and 2020.",
            "score": 2,
            "why": "Good. You evaluate the behaviour on its evidence (the flight-to-quality channel), and tie it to cross-model consistency: loss and liquidity teams must read the same scenario the same way."
          },
          {
            "t": "Deposits are a funding matter, so they needn't align with the credit path; the treasury team owns the deposit assumption and its source.",
            "score": 0,
            "why": "Deposit inflows change NII and the balance sheet that credit and RWA depend on. The scenarios must be coherent."
          }
        ]
      }
    },
    "why": "A stress result is only as coherent as its weakest scenario link. Check that every model reads the same scenario vintage and that cross-model behaviours (deposits, fees, credit) tell one story.",
    "atWork": "Add a scenario-vintage hash to each model run's output, and fail the aggregation step if the hashes differ."
  },
  {
    "id": "st-046",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-governance",
    "q": "Severely adverse 9-quarter credit losses rose $1.4bn year over year. The CFO wants the drivers on one page. What is the right approach?",
    "options": [
      {
        "t": "Compare headline loss rates by segment and describe the biggest movers; that shows where the extra $1.4bn sits without needing a re-run.",
        "why": "Segment movements mix portfolio, scenario and model effects. Without isolating, you cannot say which drove the change."
      },
      {
        "t": "A sequential waterfall: re-run with the portfolio, then the scenario, then the model changes, and note that the order affects the split.",
        "ok": true,
        "why": "Correct. Holding everything else fixed, you isolate portfolio, scenario, model and method effects, and disclose that interactions make the attribution order-dependent."
      },
      {
        "t": "Attribute all of the increase to the scenario since the Fed changed it this year and the portfolio and models were not materially updated.",
        "why": "The scenario is one driver among several. Portfolio growth and model changes can be as large, and the assumption would not survive a reviewer's request for numbers."
      },
      {
        "t": "Attribute the change to model updates by default, since total balances are stable and the models are the only part management controls.",
        "why": "Stable total balances can hide changes in mix and quality. The waterfall shows what actually moved."
      }
    ],
    "why": "A loss waterfall isolates portfolio, scenario and model effects by re-running with one input changed at a time. The residual interaction goes in its own bar, and the order is disclosed.",
    "atWork": "Automate the waterfall: keep prior-cycle models, scenarios and portfolios runnable so the attribution takes hours, not days."
  },
  {
    "id": "st-047",
    "topic": "st",
    "tier": 3,
    "format": "num",
    "card": "st-governance",
    "q": "Losses went from $4.0bn to $5.2bn. Re-running isolates three effects: portfolio change raises loss 10% (multiplicative); scenario change raises it 15% (multiplicative); model change adds a flat $140m. Compute the scenario's contribution under portfolio-first order minus its contribution under scenario-first order, in $m.",
    "answer": 60,
    "tol": 1,
    "unit": "$m",
    "why": "Check: 4,000 × 1.10 × 1.15 + 140 = 5,060 + 140 = 5,200. Scenario-first: scenario adds 4,000 × 0.15 = $600m. Portfolio-first: portfolio makes it 4,400, then scenario adds 4,400 × 0.15 = $660m. Difference = $60m, the interaction term that the order allocates to the later step.",
    "atWork": "State the ordering convention in the footnote of any waterfall, and report the interaction separately if it exceeds a few percent of the change."
  },
  {
    "id": "st-048",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-governance",
    "q": "The board asks for a reverse stress test of the capital plan. Which design is right?",
    "options": [
      {
        "t": "Multiply the severely adverse shocks by a factor until CET1 breaches, and report the factor as the multiple of stress the bank can absorb.",
        "why": "Scaling a given scenario finds only one direction and uses the same transmission paths. It can be one component, but on its own it does not search for different failure mechanisms."
      },
      {
        "t": "Run the baseline scenario with management actions removed and see where capital ends, which shows how much capital depends on actions.",
        "why": "That is a sensitivity of the baseline, not a search for failure."
      },
      {
        "t": "Use the most severe historical quarter in each risk factor and assume they all happen together, since that is the worst plausible combination.",
        "why": "Taking the worst of each ignores correlation and plausibility, and you learn nothing about which combination is the real risk."
      },
      {
        "t": "Define the failure outcome first (for example CET1 at the requirement), then work back to the macro and bank-specific events that could cause it.",
        "ok": true,
        "why": "Correct. A reverse stress starts from the outcome and asks what could produce it, and how plausible each path is. That surfaces risks not in the supervisory scenario."
      }
    ],
    "why": "Reverse stress tests invert the question: given a failure, what chain of events gets there? The result is a set of vulnerabilities and triggers, not a single number.",
    "atWork": "Take your top three reverse-stress paths and ask whether any appear in the current scenario set. If none do, you've found a gap in scenario coverage."
  },
  {
    "id": "st-049",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-governance",
    "q": "Bank-specific (idiosyncratic) scenario design memo, run on top of the supervisory severely adverse scenario. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Scenario: the five largest corporate depositors (22% of deposits) withdraw in Q2.",
        "Replacement funding is FHLB advances at the standard rate with no collateral limit.",
        "Severity of 22% is capped at 14% because no peer exceeded 14% in 2008.",
        "Reputational spillover adds a 2pp outflow of retail deposits.",
        "Run uses the same 9-quarter horizon and jump-off as the supervisory scenario.",
        "Capital impact is not carried through; the exercise reports liquidity only.",
        "Management actions are limited to those in the tested contingency funding plan.",
        "The scenario was approved by the Risk Committee before results were run."
      ]
    },
    "flaws": [
      {
        "line": 1,
        "why": "FHLB capacity is limited by pledged collateral and haircuts, and in stress borrowing terms tighten. Assuming unlimited funding at standard rates removes the constraint the scenario is designed to test."
      },
      {
        "line": 2,
        "why": "Capping severity at the worst peer experience in a different era is results-driven and backward looking. Concentrated, uninsured depositors can leave far faster than 2008 history shows. The test exists to explore the severe case."
      },
      {
        "line": 5,
        "why": "Forced asset sales to fund outflows realise AFS losses and widen funding costs, which hit capital. Reporting liquidity only misses the capital transmission of the same event."
      }
    ],
    "why": "An idiosyncratic scenario should test the bank's own concentration, with funding constraints, severity not anchored to history, and transmission into capital. Same horizon, tested actions and pre-approval are good practice.",
    "atWork": "Choose bank-specific scenarios from your own top concentrations (depositors, counterparties, sector), then trace each to both liquidity and capital."
  },
  {
    "id": "st-050",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-governance",
    "q": "Data section of a C&I PD model document. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Loan-level C&I data from FR Y-14Q, 2012Q1–2024Q4.",
        "The sample contains one recession (2020); the scenario's unemployment peak of 10% is within the range observed in the data.",
        "2020Q2–2021Q4 observations are kept unadjusted. Unemployment reached 13% in that window while the default rate fell, reflecting PPP, forbearance and fiscal support.",
        "Missing financial-statement ratios (9% of observations) are filled with the median and a missing flag is included in the model.",
        "Y-14 balance totals are reconciled to the Y-9C quarterly; differences above 0.5% are investigated.",
        "Charge-off timing policy changed in 2016; records before the change were not adjusted.",
        "Default and charge-off definitions follow the Y-14 reporting instructions.",
        "No external default benchmarks are used because internal data cover the full portfolio."
      ]
    },
    "flaws": [
      {
        "line": 2,
        "why": "Unadjusted COVID quarters pair the highest unemployment with falling defaults. The model learns a weak or negative link. Handle it explicitly (exclude with justification, add a support-program variable) and show sensitivity."
      },
      {
        "line": 5,
        "why": "A change in charge-off timing in 2016 creates a break in the series. Pre-2016 records must be restated or modelled with a break indicator, or the loss timing in the model is inconsistent."
      },
      {
        "line": 7,
        "why": "Internal data cover your own portfolio, but they say nothing about whether your default experience is typical. External benchmarks (FDIC, rating-agency, public disclosures) are standard for assessing short or one-cycle samples."
      }
    ],
    "why": "Y-14-era data are short and cover few cycles. COVID, definition breaks and the lack of benchmarks are the usual validation findings. A scenario peak inside the sampled range, a missing-flag treatment and balance reconciliations are good practice.",
    "atWork": "Before modelling, produce a data-quality page with sample length, cycle count, breaks and reconciliation results, and put it at the front of the model document."
  },
  {
    "id": "st-051",
    "topic": "st",
    "tier": 2,
    "format": "coef",
    "card": "st-governance",
    "q": "The same log-NCO model, estimated on two samples. Unemployment rises 5pp in severely adverse, everything else equal. How much higher is the projected NCO rate under the ex-COVID estimate?",
    "exhibit": {
      "type": "table",
      "head": [
        "Sample",
        "Unemployment coef (dep. var: ln NCO rate)",
        "Std err"
      ],
      "rows": [
        [
          "Full, 2008Q1–2024Q4",
          "0.12",
          "0.04"
        ],
        [
          "Excluding 2020Q2–2021Q4",
          "0.19",
          "0.03"
        ]
      ]
    },
    "options": [
      {
        "t": "About 42% higher",
        "ok": true,
        "why": "Correct. exp(0.19×5) = exp(0.95) = 2.586 and exp(0.12×5) = exp(0.60) = 1.822. The ratio is 1.419, so 42% higher."
      },
      {
        "t": "About 58% higher",
        "why": "This is the ratio of coefficients (0.19 ÷ 0.12 − 1). In a log model the difference compounds through the exponent."
      },
      {
        "t": "About 35 percentage points higher",
        "why": "This takes (0.19 − 0.12) × 5 = 0.35 and reads it as points on the NCO rate. It is a difference in log terms, which translates to a ratio."
      },
      {
        "t": "No meaningful difference, because the confidence intervals overlap",
        "why": "Overlap does not make the effect small. The point estimates give a 42% higher stressed loss, and the COVID quarters have a known reason to bias the full-sample coefficient down."
      }
    ],
    "why": "The COVID window pairs high unemployment with low losses because of support programs, so it attenuates the full-sample slope. The effect compounds through exp(β × 5): a gap of 0.07 per point is a 42% difference at +5pp.",
    "atWork": "Show the sensitivity to the COVID treatment in the results pack. If the choice moves stressed loss by 40%, it is a first-order modelling decision and needs governance sign-off."
  },
  {
    "id": "st-052",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-loss-chain",
    "q": "Defaults ($m) by quarter Q1–Q9: 100, 140, 200, 260, 300, 280, 220, 160, 120. Charge-off occurs two quarters after default; LGD is 40%. What loss is charged off inside the 9-quarter horizon, in $m?",
    "answer": 600,
    "tol": 2,
    "unit": "$m",
    "why": "Defaults in Q8 and Q9 are charged off in Q10 and Q11, outside the horizon. Defaults in Q1–Q7: 100 + 140 + 200 + 260 + 300 + 280 + 220 = 1,500. × 40% = $600m. All nine quarters would give 1,780 × 0.4 = $712m, so $112m of default-driven loss falls beyond the horizon.",
    "atWork": "Report charged-off loss and loss on defaults in the horizon separately. The $112m gap is covered by the ACL under CECL, so it still reduces capital via provisions."
  },
  {
    "id": "st-053",
    "topic": "st",
    "tier": 3,
    "format": "num",
    "card": "st-governance",
    "q": "Reverse stress. Credit losses are modelled as L = $1.0bn × exp(0.14 × Δu), where Δu is the rise in unemployment (pp) over the horizon. The bank can absorb $4.2bn of credit losses before CET1 hits its requirement. What Δu breaks the bank, in pp?",
    "answer": 10.25,
    "tol": 0.15,
    "unit": "pp",
    "why": "Solve 1.0 × exp(0.14 Δu) = 4.2, so Δu = ln(4.2) ÷ 0.14 = 1.4351 ÷ 0.14 = 10.25pp. From a 4% start that is a peak above 14%. The answer is bounded by the sample: the coefficient is estimated on rises well below 10pp, so the extrapolation is itself a limitation.",
    "atWork": "Present the breakeven next to the largest observed rise in the data. A breakeven outside the sample range needs a caveat and a benchmark, not just the number."
  },
  {
    "id": "st-054",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-loss-chain",
    "q": "Loss timing and recovery assumptions in a stress projection memo. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "NCO = gross charge-offs − recoveries, both projected quarterly for 9 quarters.",
        "Card gross charge-offs follow the default projection with a 2-quarter lag (180-day policy).",
        "Recoveries are projected as a fixed 12% of the same quarter's gross charge-offs.",
        "Mortgage default-to-liquidation lag is 6 quarters, held constant in every scenario.",
        "Defaults in Q8–Q9 are charged off after the horizon; their expected loss is captured through the ACL at Q9.",
        "Auto charge-offs occur at 120 days past due.",
        "Second-lien recoveries are assumed zero once the first-lien loss exceeds collateral value.",
        "Horizon loss = Σ provision over Q1–Q9, where provision = NCO + ΔACL."
      ]
    },
    "flaws": [
      {
        "line": 2,
        "why": "Recoveries arrive months or years after charge-off, so they relate to prior charge-offs, not the current quarter's. A same-quarter ratio puts recoveries in the wrong quarters, and recovery rates also fall in stress."
      },
      {
        "line": 3,
        "why": "Foreclosure timelines lengthen in stress (court backlogs, moratoria, servicer capacity). A constant lag misstates when losses and recoveries land, and how much of the loss falls inside the horizon."
      }
    ],
    "why": "Timing matters because the 9-quarter horizon cuts off the tail. Recoveries should lag charge-offs, and resolution times should respond to the scenario. Charge-off lags by policy, ACL coverage of late defaults and provision-based horizon loss are correct.",
    "atWork": "Build recoveries as a vintage-based collection curve on prior charge-offs. Check the recovery lag against actual collection curves from 2009–2012."
  }
]));
