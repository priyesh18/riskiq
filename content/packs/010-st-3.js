(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(...([
  {
    "id": "st-040",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-governance",
    "q": "Three weeks before submission, the chief risk officer (CRO) thinks the commercial real estate (CRE) model's severely adverse loss is too low. The CRO asks for a $350m overlay. Which package meets governance expectations?",
    "options": [
      {
        "t": "Add $350m as a management judgment line. The CRO owns the risk appetite, and executive sign-off is enough approval for a conservative adjustment.",
        "why": "Seniority is not evidence. Without a stated limit and a size, validators will call it a made-up number."
      },
      {
        "t": "Re-fit the CRE model's coefficients until the loss reaches about $350m higher, so the number comes out of the model rather than an overlay.",
        "why": "That is a results-driven model change. It hides the judgment inside the model and passes it off as a statistical result."
      },
      {
        "t": "Apply a $350m overlay as long as it raises loss. Conservative adjustments do not need separate support or a remediation date.",
        "why": "Overlays that are conservative still need justification. Unsupported conservatism distorts the stress capital buffer (SCB) and the capital plan. Examiners treat it as a finding."
      },
      {
        "t": "Name the limitation, size the overlay from independent evidence, get governance approval with an owner, disclose it, and set a remediation date.",
        "ok": true,
        "why": "Correct. An overlay is acceptable when it addresses an identified limitation, is quantified from evidence (benchmark, sensitivity, history), is approved, documented and temporary."
      }
    ],
    "simple": "An overlay needs a named limit, a size based on evidence, approval and an end date. Seniority alone is not enough. Whether it raises or lowers the result does not change the rule.",
    "why": "Overlays cover known model limits. They need evidence for size, approval, disclosure and an end date. Whether the overlay raises or lowers the result does not change the rule.",
    "atWork": "Keep an overlay register: cause, size, evidence, approver and expiry date. Review it every cycle, and aim for zero overlays."
  },
  {
    "id": "st-041",
    "topic": "st",
    "tier": 3,
    "format": "chain",
    "card": "st-governance",
    "q": "Model validation review of a $400m commercial real estate (CRE) overlay. That is 18% of the CRE loss.",
    "nodes": {
      "start": {
        "say": "Your overlay documentation says only 'expert judgment, office exposure.' How was $400m sized?",
        "options": [
          {
            "t": "It was not documented well. I will tie it to the price model's missing office sensitivity. I will size it from a benchmark and a range.",
            "score": 2,
            "why": "Right. You acknowledge the gap, name the limitation (the price model lacks office-specific sensitivity), size it from a benchmark office model and a sensitivity range, and attach the evidence and approval.",
            "next": "overlap"
          },
          {
            "t": "Our senior credit officers have thirty years of CRE experience. The overlay reflects their considered view of the office market.",
            "score": 0,
            "why": "Experience informs judgment but does not substitute for documented sizing.",
            "next": "overlap"
          },
          {
            "t": "It is roughly the gap to the peer median loss rate. That gives an outside anchor for how much office stress we may be missing.",
            "score": 1,
            "why": "Peer comparison is useful evidence, but peers have different portfolios and the number must be built from your exposures.",
            "next": "overlap"
          }
        ]
      },
      "overlap": {
        "say": "The model's CRE loss given default (LGD) already uses the Fed's CRE price index, which falls 40%. How do I know the office overlay does not count the same price fall twice?",
        "options": [
          {
            "t": "Map what the model already captures. Show the office-specific extra. Remove anything that overlaps.",
            "score": 2,
            "why": "Good. You define the incremental risk and remove overlap explicitly: the model covers the index-level fall and a property-type add-on, while the overlay adds office-specific excess decline, slower resolution and lower recovery capacity.",
            "next": "end"
          },
          {
            "t": "They are different. The overlay is for office exposure. The model's index shock is applied at the all-CRE level.",
            "score": 0,
            "why": "Office is a subset of CRE, so the model already applies the index shock to office. Without a decomposition you cannot show it is not double counting.",
            "next": "end"
          }
        ]
      },
      "end": {
        "say": "Last point: this is the third cycle running with an office overlay. What is the plan?",
        "options": [
          {
            "t": "Treat it as a model defect, with a dated fix. Escalate if it is not closed.",
            "score": 2,
            "why": "Correct. A recurring overlay is a symptom of a model weakness, and governance expects it to retire: remediate office-specific price and vacancy drivers and report overlay size each cycle."
          },
          {
            "t": "Keep it. It has been approved twice, and the office risk has not changed since the committee last reviewed it.",
            "score": 0,
            "why": "Repeated approval does not remove the underlying limitation, and recurring overlays signal an unremediated model issue."
          }
        ]
      }
    },
    "simple": "A sound overlay names its cause and size. It must not double count what the model already covers. It needs approval and a fix date. A repeat overlay needs a real fix.",
    "why": "A sound overlay has a cause, an evidence-based size, no overlap with what the model captures, approval and a remediation date. Repeating one without a fix is a finding.",
    "atWork": "For every overlay, write one sentence on what the model already captures. Write another on what it does not. If you cannot, it is not ready."
  },
  {
    "id": "st-042",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-governance",
    "q": "Segmentation design for a commercial and industrial (C&I) probability of default (PD) satellite model. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "C&I loans are split by industry (9), size band (3) and internal risk grade (pass, watch, substandard). That makes 81 cells.",
        "Cells with fewer than 20 defaults over 2008 to 2024 are pooled with the nearest industry.",
        "A loan's segment uses its risk grade at the end of the following quarter. This is for data availability.",
        "Energy was split into upstream, midstream and services in 2019. Pre-2019 history stays under the old definition.",
        "Each cell has its own unemployment and spread coefficients, estimated separately.",
        "Segments do not overlap, cover everything at jump-off, and reconcile to the general ledger total.",
        "Quarterly sample: 2008 Q1 to 2024 Q4.",
        "Industry mapping uses 3-digit NAICS codes from the FR Y-14Q regulatory report."
      ]
    },
    "flaws": [
      {
        "line": 2,
        "why": "Using the next quarter's grade looks ahead. The grade may already reflect the default being predicted. Measure membership at or before the observation date."
      },
      {
        "line": 3,
        "why": "Changing a segment definition without restating history breaks the data series. The 2019 change will look like a structural shift in energy defaults. It will also distort the economic coefficients."
      },
      {
        "line": 4,
        "why": "81 separate economic responses, fitted on few defaults, will overfit. Signs may flip from cell to cell. Use pooled economic coefficients with segment intercepts or shrinkage, and test stability."
      }
    ],
    "simple": "Three lines have problems. One uses next quarter's grade, which looks ahead. One changes segments without restating history. One fits 81 separate macro responses on few defaults.",
    "why": "Segmentation decides what data each coefficient sees. Look-ahead grades, unrestated changes and separate slopes per cell are classic reasons a model looks good in-sample but fails in stress.",
    "atWork": "For each segment, report defaults per cell, and the standard error of its economic coefficient. Pool or shrink any cell that cannot support its own coefficient."
  },
  {
    "id": "st-043",
    "topic": "st",
    "tier": 3,
    "format": "mcq",
    "card": "st-governance",
    "q": "About 40% of your mortgage book is in California coastal metropolitan statistical areas (MSAs). The Fed's scenario gives a national house price path. You expand it to MSAs with a linear regression of MSA price growth on national growth, estimated 2005 to 2023. What is the main risk?",
    "options": [
      {
        "t": "The beta mostly reflects one or two boom and bust periods. It may be uneven or unstable. So the regional fall could be wrong.",
        "ok": true,
        "why": "Correct. Regional betas are identified from very few cycles and bubble regions behave differently on the way down than on the way up. Test stability across sub-samples and for nonlinearity."
      },
      {
        "t": "A national scenario cannot be expanded to regions without the Fed's own regional paths. So concentrated books must be modelled at national level only.",
        "why": "Regional expansion is standard and necessary for concentrated books. The question is how well it is validated."
      },
      {
        "t": "The Fed provides the national path, so regional errors cancel out when added up. The expansion adds little risk, even with 40% in one region.",
        "why": "Errors cancel only if the portfolio is spread like the nation. Concentration, here 40% in one region, means they do not."
      },
      {
        "t": "Set the beta to 1.0 for all regions. That keeps the expansion consistent with the national scenario, and avoids unsupported estimates.",
        "why": "A beta of 1 is consistent with the national average but ignores regional differences, which is the entire reason to expand."
      }
    ],
    "simple": "The regional link is estimated from very few boom and bust periods. It may not hold in a crash. Test it on past episodes before you trust the regional fall.",
    "why": "Regional expansion adds model risk where concentration is highest. Test the beta for stability and asymmetry, and its fit in 2007 to 2012. Check that the regional paths add up to the national scenario.",
    "atWork": "Show the regional peak-to-trough path next to 2007 to 2012 actuals for the same MSAs. If the model's fall is much shallower, discuss it before the validator does."
  },
  {
    "id": "st-044",
    "topic": "st",
    "tier": 2,
    "format": "coef",
    "card": "st-governance",
    "q": "The national house price index (HPI) falls 25% from peak to trough in the scenario. Using the state regression, what is the implied Florida HPI fall over the same period? Ignore the intercept.",
    "exhibit": {
      "type": "table",
      "head": [
        "Term (outcome: cumulative change in log Florida HPI)",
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
          "Change in log national HPI",
          "1.45",
          "0.20"
        ],
        [
          "R² (fit, quarterly, 2005 to 2023)",
          "0.78",
          ""
        ]
      ]
    },
    "options": [
      {
        "t": "About −36%",
        "why": "This multiplies the percent change by the beta: 1.45 × 25%. But the model works in logs. So the beta applies to the log change, not the percent change."
      },
      {
        "t": "About −42%",
        "why": "This reads the log change, −0.417, as a percentage. The exponent step is needed to get back to a price change."
      },
      {
        "t": "About −25%",
        "why": "This ignores the beta. A coefficient of 1.45 says Florida moves 45% more than the nation, in log terms."
      },
      {
        "t": "About −34%",
        "ok": true,
        "why": "Correct. National log change = ln(0.75) = −0.2877. × 1.45 = −0.4171. exp(−0.4171) = 0.659, a 34.1% fall."
      }
    ],
    "simple": "Convert the 25% fall to a log change first. Multiply by the 1.45 beta. Then convert back with exp. The Florida fall is about 34%.",
    "why": "In a log-log model, the percent change is exp(β × ln(1 + national change)) − 1. Here that is 0.75^1.45 − 1 = −34.1%. Simple scaling gives −36.3%. That 2 percentage point error in collateral value grows larger in LTV and LGD.",
    "atWork": "Build one helper that converts index changes correctly. Then analysts do not rescale percentages by hand."
  },
  {
    "id": "st-045",
    "topic": "st",
    "tier": 2,
    "format": "chain",
    "card": "st-governance",
    "q": "Chief risk officer (CRO) review of whether the models agree with each other, before sign-off.",
    "nodes": {
      "start": {
        "say": "The loss models use the Fed's unemployment path, which peaks at 10%. But the fee model's inputs came from last year's internal run, which peaks at 8.5%. Does it matter?",
        "options": [
          {
            "t": "Yes. One scenario must drive every model. So I would rerun the fee model on the current path, measure the gap, and add a version check.",
            "score": 2,
            "why": "Right. Deposit, fee and loss assumptions need the same unemployment path. Inconsistent scenario inputs make the combined result internally incoherent.",
            "next": "sizing"
          },
          {
            "t": "Probably small. Fees depend mostly on card spending and markets, not on the unemployment path that the loss team uses.",
            "score": 1,
            "why": "It may be small, but you must measure it. Assuming it is small is exactly what a reviewer will challenge.",
            "next": "sizing"
          },
          {
            "t": "The two sit in different models, so they are independent. Each model can use the scenario that was current when it was built.",
            "score": 0,
            "why": "They share the same macro environment. Independent models do not mean independent scenarios.",
            "next": "sizing"
          }
        ]
      },
      "sizing": {
        "say": "The rerun on the right path lowers PPNR by $210m. In the other direction, deposits grow 6% in the severely adverse run, while unemployment peaks. The loss team has not seen that. What is your view?",
        "options": [
          {
            "t": "Check what drives it. Deposit growth in stress can be real. But it must be an explicit assumption, tested against 2008 and 2020.",
            "score": 2,
            "why": "Good. You evaluate the behaviour on its evidence (the flight-to-quality channel), and tie it to cross-model consistency: loss and liquidity teams must read the same scenario the same way."
          },
          {
            "t": "Deposits are a funding matter. So they need not match the credit path. The treasury team owns the deposit assumption and its source.",
            "score": 0,
            "why": "Deposit inflows change NII and the balance sheet that credit and RWA depend on. The scenarios must be coherent."
          }
        ]
      }
    },
    "simple": "All models must use the same scenario, or the total result does not hang together. Check old inputs against the current path. Then test any surprising behaviour against history.",
    "why": "A stress result is only as coherent as its weakest scenario link. Check that every model uses the same scenario version. Check that deposits, fees and credit tell one story.",
    "atWork": "Add a scenario version tag (a hash) to each model's output. Stop the combining step if the tags differ."
  },
  {
    "id": "st-046",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-governance",
    "q": "Severely adverse 9-quarter credit losses rose $1.4bn year on year. The chief financial officer (CFO) wants the drivers on one page. What is the right approach?",
    "options": [
      {
        "t": "Compare headline loss rates by segment. Describe the biggest movers. That shows where the extra $1.4bn sits, without a re-run.",
        "why": "Segment movements mix portfolio, scenario and model effects. Without isolating, you cannot say which drove the change."
      },
      {
        "t": "A step-by-step waterfall. Re-run with the portfolio change, then the scenario, then the model change. Note that the order affects the split.",
        "ok": true,
        "why": "Correct. Holding everything else fixed, you isolate portfolio, scenario, model and method effects, and disclose that interactions make the attribution order-dependent."
      },
      {
        "t": "Attribute all of the increase to the scenario. The Fed changed it this year, and the portfolio and models were not materially updated.",
        "why": "The scenario is one driver among several. Portfolio growth and model changes can be as large, and the assumption would not survive a reviewer's request for numbers."
      },
      {
        "t": "Attribute the change to model updates by default. Total balances are stable, and models are the only part management controls.",
        "why": "Stable total balances can hide changes in mix and quality. The waterfall shows what actually moved."
      }
    ],
    "simple": "To find what drove the change, rerun the model one input at a time. Add the steps in order. Each driver's share then shows up. The order of steps matters.",
    "why": "A loss waterfall separates portfolio, scenario and model effects. It reruns the model with one input changed at a time. Interactions go in their own bar, and the order is disclosed.",
    "atWork": "Automate the waterfall. Keep earlier models, scenarios and portfolios runnable, so attribution takes hours, not days."
  },
  {
    "id": "st-047",
    "topic": "st",
    "tier": 3,
    "format": "num",
    "card": "st-governance",
    "q": "Losses went from $4.0bn to $5.2bn. Re-running isolates three effects. The portfolio change raises loss 10%, as a multiplier. The scenario change raises it 15%, also as a multiplier. The model change adds a flat $140m. Compute the scenario's contribution under portfolio-first order, minus its contribution under scenario-first order, in $m.",
    "answer": 60,
    "tol": 1,
    "unit": "$m",
    "simple": "Order matters when effects multiply. Scenario first adds $600m. Portfolio first makes the scenario add $660m. The $60m gap is the overlap between the two.",
    "why": "Check: 4,000 × 1.10 × 1.15 + 140 = 5,060 + 140 = 5,200. Scenario-first: scenario adds 4,000 × 0.15 = $600m. Portfolio-first: portfolio makes it 4,400, then scenario adds 4,400 × 0.15 = $660m. Difference = $60m, the interaction term that the order gives to the later step.",
    "atWork": "Put the ordering rule in the footnote of any waterfall. Show the overlap separately if it is more than a few percent of the change."
  },
  {
    "id": "st-048",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-governance",
    "q": "The board asks for a reverse stress test of the capital plan. A reverse stress test starts from failure and works back. Which design is right?",
    "options": [
      {
        "t": "Multiply the severely adverse shocks by a factor until CET1 is breached. Report that factor as the multiple of stress the bank can absorb.",
        "why": "Scaling a given scenario finds only one direction and uses the same transmission paths. It can be one component, but on its own it does not search for different failure mechanisms."
      },
      {
        "t": "Run the baseline scenario with management actions removed. See where capital ends. That shows how much capital depends on actions.",
        "why": "That is a sensitivity of the baseline, not a search for failure."
      },
      {
        "t": "Use the most severe historical quarter for each risk factor. Assume they all happen together, as the worst plausible combination.",
        "why": "Taking the worst of each ignores correlation and plausibility, and you learn nothing about which combination is the real risk."
      },
      {
        "t": "Define the failure first, such as common equity tier 1 (CET1) at the requirement. Then work back to the events that could cause it.",
        "ok": true,
        "why": "Correct. A reverse stress starts from the outcome and asks what could produce it, and how plausible each path is. That surfaces risks not in the supervisory scenario."
      }
    ],
    "simple": "A reverse stress test starts with the failure you want to avoid. It then asks what could cause it. Scaling one scenario up is only one part of that search.",
    "why": "A reverse stress test flips the question. Given a failure, what chain of events leads to it? The result is a set of weak points and triggers, not one number.",
    "atWork": "Take your top three reverse-stress paths. Ask whether any appear in the current scenario set. If none do, you have found a gap in scenario coverage."
  },
  {
    "id": "st-049",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-governance",
    "q": "Bank-specific (idiosyncratic) scenario design memo, run on top of the Fed's severely adverse scenario. A bank-specific scenario is built around this bank's own weak spots. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Scenario: the five largest corporate depositors, 22% of deposits, withdraw in quarter 2.",
        "Replacement funding comes from Federal Home Loan Bank (FHLB) advances, at the standard rate, with no collateral limit.",
        "The 22% severity is capped at 14%, because no peer exceeded 14% in 2008.",
        "A reputation spillover adds a 2 percentage point outflow of retail deposits.",
        "The run uses the same 9-quarter horizon and jump-off as the Fed scenario.",
        "Capital impact is not carried through. The exercise reports liquidity only.",
        "Management actions are limited to those in the tested contingency funding plan.",
        "The Risk Committee approved the scenario before results were run."
      ]
    },
    "flaws": [
      {
        "line": 1,
        "why": "FHLB borrowing is limited by pledged collateral and haircuts. In stress, borrowing terms tighten. Assuming unlimited funding at standard rates removes the constraint the test is meant to check."
      },
      {
        "line": 2,
        "why": "Capping severity at the worst peer result from another era looks back, not forward. Large, uninsured depositors can leave much faster than 2008 history shows. The test exists to explore the severe case."
      },
      {
        "line": 5,
        "why": "Forced asset sales to fund outflows realise AFS losses and raise funding costs. Both hit capital. Reporting liquidity only misses this capital effect of the same event."
      }
    ],
    "simple": "Three lines have problems. Funding is assumed unlimited. Severity is capped by old peer data. Capital effects are left out of a run that should show them.",
    "why": "A bank-specific scenario should test the bank's own concentrations. It needs funding limits, severity not tied to history, and a link to capital. Same horizon, tested actions and pre-approval are good practice.",
    "atWork": "Choose bank-specific scenarios from your own top concentrations, such as depositors, counterparties or sectors. Trace each one to both liquidity and capital."
  },
  {
    "id": "st-050",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-governance",
    "q": "Data section of a commercial and industrial (C&I) probability of default (PD) model document. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Loan-level C&I data from the FR Y-14Q regulatory report, 2012 Q1 to 2024 Q4.",
        "The sample contains one recession, in 2020. The scenario's unemployment peak of 10% is within the range seen in the data.",
        "Observations from 2020 Q2 to 2021 Q4 are kept unadjusted. Unemployment reached 13% in that window, while the default rate fell. This reflects the Paycheck Protection Program (PPP), loan forbearance and government support.",
        "Missing financial ratios, 9% of observations, are filled with the median. A missing-value flag is also included in the model.",
        "Y-14 balance totals are reconciled to the Y-9C report each quarter. Differences above 0.5% are investigated.",
        "The charge-off timing policy changed in 2016. Records before the change were not adjusted.",
        "Default and charge-off definitions follow the Y-14 reporting instructions.",
        "No outside default benchmarks are used, because internal data cover the full portfolio."
      ]
    },
    "flaws": [
      {
        "line": 2,
        "why": "Unadjusted COVID quarters pair the highest unemployment with falling defaults. The model learns a weak or negative link. Handle it openly. Exclude the quarters with a reason, or add a support-program variable. Show sensitivity."
      },
      {
        "line": 5,
        "why": "A change in charge-off timing in 2016 breaks the data series. Restate pre-2016 records, or add a break indicator. Otherwise the loss timing in the model is inconsistent."
      },
      {
        "line": 7,
        "why": "Internal data cover your own portfolio. But they say nothing about whether your defaults are typical. Outside benchmarks, such as FDIC data, rating agency data or public filings, are standard for short samples."
      }
    ],
    "simple": "Three lines have problems. The 2020 years are left unadjusted. The charge-off rule changed in 2016 without a fix. No outside benchmark checks the internal data.",
    "why": "Y-14-era data are short and cover few cycles. COVID, definition breaks and no benchmarks are common validation findings. A scenario peak inside the sample, a missing-value flag, and balance checks are good practice.",
    "atWork": "Before modelling, write a data-quality page. Cover sample length, number of cycles, breaks and reconciliation results. Put it at the front of the model document."
  },
  {
    "id": "st-051",
    "topic": "st",
    "tier": 2,
    "format": "coef",
    "card": "st-governance",
    "q": "The same model, for the log of the net charge-off (NCO) rate, is estimated on two samples. Unemployment rises 5 percentage points in the severely adverse scenario. Everything else stays equal. How much higher is the projected NCO rate under the ex-COVID estimate?",
    "exhibit": {
      "type": "table",
      "head": [
        "Sample",
        "Unemployment coefficient (outcome: log of NCO rate)",
        "Std err"
      ],
      "rows": [
        [
          "Full sample, 2008 Q1 to 2024 Q4",
          "0.12",
          "0.04"
        ],
        [
          "Excluding 2020 Q2 to 2021 Q4",
          "0.19",
          "0.03"
        ]
      ]
    },
    "options": [
      {
        "t": "About 42% higher",
        "ok": true,
        "why": "Correct. exp(0.19 × 5) = exp(0.95) = 2.586, and exp(0.12 × 5) = exp(0.60) = 1.822. The ratio is 1.419, so 42% higher."
      },
      {
        "t": "About 58% higher",
        "why": "This is the ratio of the coefficients, 0.19 ÷ 0.12 − 1. But in a log model, the difference compounds through the exponent."
      },
      {
        "t": "About 35 percentage points higher",
        "why": "This takes (0.19 − 0.12) × 5 = 0.35 and reads it as points on the NCO rate. But it is a difference in log terms, which becomes a ratio."
      },
      {
        "t": "No meaningful difference, because the confidence intervals overlap",
        "why": "Overlap does not make the effect small. The point estimates give a 42% higher stressed loss. And the COVID quarters have a known reason to pull the full-sample coefficient down."
      }
    ],
    "simple": "Convert the coefficients into a ratio, not a simple difference. The ex-COVID slope is bigger. At 5 points, that gives about 42% more loss.",
    "why": "The COVID window pairs high unemployment with low losses, because of support programs. So it flattens the full-sample slope. The effect compounds through exp(β × 5). A gap of 0.07 per point gives a 42% difference at +5 points.",
    "atWork": "Show the sensitivity to the COVID treatment in the results pack. If the choice moves stressed loss by 40%, it is a major modelling decision. It needs governance sign-off."
  },
  {
    "id": "st-052",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-loss-chain",
    "q": "Defaults ($m) by quarter, for quarters 1 to 9: 100, 140, 200, 260, 300, 280, 220, 160, 120. A charge-off happens two quarters after default. Loss given default (LGD) is 40%. What loss is charged off inside the 9-quarter horizon, in $m?",
    "answer": 600,
    "tol": 2,
    "unit": "$m",
    "simple": "Only defaults in quarters 1 to 7 are charged off inside the horizon. Their total is $1,500m. At 40% LGD, that is $600m.",
    "why": "Defaults in quarters 8 and 9 are charged off in quarters 10 and 11, outside the horizon. Defaults in quarters 1 to 7 add up to 1,500. × 40% = $600m. All nine quarters would give 1,780 × 0.4 = $712m. So $112m of loss falls beyond the horizon.",
    "atWork": "Report charged-off loss and loss on defaults inside the horizon separately. The $112m gap is covered by the ACL under CECL. So it still reduces capital through provisions."
  },
  {
    "id": "st-053",
    "topic": "st",
    "tier": 3,
    "format": "num",
    "card": "st-governance",
    "q": "Reverse stress test. Credit losses are modelled as L = $1.0bn × exp(0.14 × Δu). Here Δu is the rise in unemployment, in percentage points (pp), over the horizon. The bank can absorb $4.2bn of credit losses before common equity tier 1 (CET1) hits its requirement. What Δu breaks the bank, in pp?",
    "answer": 10.25,
    "tol": 0.15,
    "unit": "pp",
    "simple": "Set the loss equal to the $4.2bn buffer, then solve for the unemployment rise. The answer is about 10.25 points, a rise far beyond the sample.",
    "why": "Solve 1.0 × exp(0.14 × Δu) = 4.2. So Δu = ln(4.2) ÷ 0.14 = 1.4351 ÷ 0.14 = 10.25 points. From a 4% start, that is a peak above 14%. The coefficient is estimated on rises well below 10 points. So this extrapolation is itself a limitation.",
    "atWork": "Show the breakeven next to the largest rise seen in the data. A breakeven outside the sample needs a caveat and a benchmark, not just the number."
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
        "Net charge-offs (NCO) = gross charge-offs − recoveries. Both are projected quarterly for 9 quarters.",
        "Card gross charge-offs follow the default projection, with a 2-quarter lag (a 180-day policy).",
        "Recoveries are projected as a fixed 12% of the same quarter's gross charge-offs.",
        "The mortgage lag from default to liquidation is 6 quarters, held constant in every scenario.",
        "Defaults in quarters 8 and 9 are charged off after the horizon. Their expected loss is captured through the ACL at quarter 9.",
        "Auto charge-offs occur at 120 days past due.",
        "Second-lien recoveries are assumed to be zero once the first-lien loss exceeds collateral value.",
        "Horizon loss = sum of provisions over quarters 1 to 9, where provision = NCO + change in ACL."
      ]
    },
    "flaws": [
      {
        "line": 2,
        "why": "Recoveries arrive months or years after a charge-off. So they relate to earlier charge-offs, not the current quarter's. A same-quarter ratio puts recoveries in the wrong quarters. Recovery rates also fall in stress."
      },
      {
        "line": 3,
        "why": "Foreclosure timelines get longer in stress. Causes include court backlogs, payment moratoria and limited servicer capacity. A fixed lag gets the timing of losses and recoveries wrong. It also gets wrong how much loss falls inside the horizon."
      }
    ],
    "simple": "Two lines have problems. Recoveries are matched to the same quarter's charge-offs, but they come later. The mortgage lag is fixed, but foreclosure times grow in stress.",
    "why": "Timing matters, because the 9-quarter horizon cuts off the tail. Recoveries should lag charge-offs. Resolution times should respond to the scenario. Charge-off lags set by policy, ACL cover for late defaults, and provision-based horizon loss are correct.",
    "atWork": "Build recoveries as a collection curve, by vintage, on earlier charge-offs. Check the recovery lag against actual collection curves from 2009 to 2012."
  }
]));
