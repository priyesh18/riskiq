(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(...([
  {
    "id": "st-055",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-capital",
    "q": "At jump-off, your allowance for credit losses (ACL) is $3.0bn. The severely adverse run needs an ACL of $7.0bn at its peak. Ignore charge-offs before then. A colleague says the capital hit is therefore $4.0bn, because the existing ACL has already absorbed $3.0bn. What is right?",
    "options": [
      {
        "t": "The $3.0bn is already charged to earnings and sits in CET1. So the extra hit is $4.0bn, and the colleague is right.",
        "ok": true,
        "why": "Correct. CET1 is net of past provisions. The stress needs provisions of (stressed ACL − jump-off ACL) plus any NCOs charged against it, so on these numbers the incremental hit is about $4.0bn."
      },
      {
        "t": "The full $7.0bn hits capital. The stress losses are all new. The jump-off ACL is used up by the existing book's expected losses.",
        "why": "This ignores that $3.0bn has already been expensed. Counting it again double counts the loss."
      },
      {
        "t": "The ACL counts as part of CET1. So the existing $3.0bn absorbs the first $3.0bn of stress losses, with no capital impact.",
        "why": "The ACL is not CET1. A limited amount may count in Tier 2, but CET1 is already reduced by the provisions that built it."
      },
      {
        "t": "Only net charge-offs (NCOs) inside the 9 quarters matter. So the ACL can be ignored. The capital hit is whatever is charged off in the horizon.",
        "why": "That is the incurred-loss view. Under CECL the ACL rises with expected lifetime loss, so reserve builds hit capital before the charge-offs."
      }
    ],
    "simple": "The existing reserve was already charged against earnings, so capital already reflects it. The extra $4.0bn build is the new hit. The colleague's number is right.",
    "why": "Capital impact of a stress, before tax, = rise in the ACL plus NCOs charged against it. The starting ACL is already reflected in CET1. Charge-offs that use up the ACL must be re-provided.",
    "atWork": "Show the ACL roll-forward each quarter: opening ACL, plus provisions, minus NCOs, plus recoveries, equals closing ACL. It makes the capital link visible."
  },
  {
    "id": "st-056",
    "topic": "st",
    "tier": 3,
    "format": "mcq",
    "card": "st-capital",
    "q": "In the stress run, pre-tax losses reach $6.5bn over 9 quarters. A carryback uses a loss against past taxes. The bank has modest recent taxable income and limited carryback room. Your model books a full 21% tax benefit in each loss quarter. What is the right criticism?",
    "options": [
      {
        "t": "No criticism. Tax benefits on losses are standard. A bank with a history of profits will always use them against future income.",
        "why": "They are realised only if the firm can absorb the loss against taxable income, now or later. In stress, the future income needed is itself in doubt."
      },
      {
        "t": "The benefit should be larger. State taxes add to the 21% federal rate. So the model understates the shield in every loss quarter.",
        "why": "State taxes add a few points to the rate, but the issue is whether the benefit can be realised, not the rate."
      },
      {
        "t": "Ignore tax in stress tests. Capital is measured before tax. Tax timing only affects reported earnings, not CET1.",
        "why": "CET1 is after-tax. Ignoring tax changes the capital path materially."
      },
      {
        "t": "The benefit needs carrybacks or future taxable income. Unsupported amounts become DTAs, which need an allowance or a CET1 deduction.",
        "ok": true,
        "why": "Correct. A tax benefit on stressed losses needs supportable realisation. DTAs from net operating losses are deducted from CET1, so the benefit does not flow to capital automatically."
      }
    ],
    "simple": "A tax benefit counts only if the bank can use it. Use means carrying the loss back, or against future profits. Unsupported benefits do not reach capital.",
    "why": "Tax is a capital item with its own test: can the benefit be used? In deep stress, valuation allowances and CET1 deductions cut or remove the tax shield. So capital becomes more sensitive to pre-tax losses.",
    "atWork": "Run a sensitivity with the tax benefit capped at carryback capacity. If the CET1 low point moves by more than 50 basis points (bp), document the assumption and its support."
  },
  {
    "id": "st-057",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-capital",
    "q": "Allowance for credit losses (ACL) projection design inside a stress run. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "The jump-off ACL of $3.0bn comes from the Y-9C report, at the jump-off quarter-end.",
        "ACL at each quarter-end = lifetime expected loss on the scenario path from that date. This uses production CECL: a 2-year reasonable and supportable (R&S) forecast, then a 1-year reversion.",
        "The scenario ends at quarter 9. So for ACL purposes the forecast stops there. Loans are assumed to have no loss after quarter 9.",
        "Qualitative reserves of $420m are held at the jump-off amount in every quarter, without review. They sit on top of the scenario-based modelled reserve.",
        "Provision = NCO + change in ACL.",
        "The ACL ratio peaks in quarter 5, then releases through quarter 9 as the scenario recovers.",
        "The unfunded-commitment reserve is held at the jump-off dollar amount.",
        "The balance sheet is static, so ACL builds apply to constant balances."
      ]
    },
    "flaws": [
      {
        "line": 2,
        "why": "Reserves for quarters 6 to 9 need a forecast beyond quarter 9, to cover the remaining life. Assuming no loss after quarter 9 understates the late ACL and flatters capital. Extend the path, hold or revert it as production policy says, and document it."
      },
      {
        "line": 3,
        "why": "Q-factors cover risks outside the model. In a severe scenario, the model already captures part of the risk the Q-factor was set for. Holding it flat risks double counting, or leaving a new gap. Make an explicit decision to keep, rescale or release it, and say why."
      },
      {
        "line": 6,
        "why": "Reserves for unfunded commitments depend on expected funding and credit quality. In stress, draws and PDs rise, so this reserve should move. Holding it flat conflicts with the EAD and credit models."
      }
    ],
    "simple": "Three lines have problems. The forecast stops at quarter 9, so late losses are missed. The qualitative reserve is not reviewed. The unfunded reserve ignores stress draws.",
    "why": "A stress run should apply the same CECL logic as production. It needs a defined extension of the scenario, and no overlapping adjustments. The Y-9C starting ACL, the roll-forward, the release pattern and a static balance sheet are fine.",
    "atWork": "For each Q-factor, document whether the stress run keeps, rescales or releases it, and why. Examiners ask this first."
  },
  {
    "id": "st-058",
    "topic": "st",
    "tier": 2,
    "format": "chain",
    "card": "st-governance",
    "q": "Fed examiner on data lineage (where the numbers come from) in the commercial and industrial (C&I) submission.",
    "nodes": {
      "start": {
        "say": "Your FR Y-14Q C&I balances total $1.3bn less than the C&I line on the Y-9C, on the same date. That is a 2.1% gap. How did you handle it before building the model?",
        "options": [
          {
            "t": "We reconcile each quarter. We have an itemised bridge by cause. Any unexplained residual is sized for loss impact and disclosed.",
            "score": 2,
            "why": "Right. Reconciling Y-14 to the Y-9C each quarter with a categorised bridge (scope, timing, definitions, errors) is the standard, and unexplained pieces get an impact estimate.",
            "next": "residual"
          },
          {
            "t": "A 2% gap is within normal tolerance, so we went ahead. Reconciling to the dollar is not practical across the two reporting bases.",
            "score": 1,
            "why": "Tolerance without categorisation is weak. Examiners care why, since a missing segment could be systematically riskier.",
            "next": "residual"
          },
          {
            "t": "The model was fit on Y-14 data. So the Y-9C is not relevant to the projection, which runs on the loan-level tape.",
            "score": 0,
            "why": "Losses are projected on the jump-off balance sheet, which is the Y-9C-consistent book. If the data feeding the model are incomplete, so is the projection.",
            "next": "residual"
          }
        ]
      },
      "residual": {
        "say": "Your bridge leaves $400m unexplained, and it looks like it sits in leveraged loans originated through a separate system. What does that do to your result?",
        "options": [
          {
            "t": "Leveraged loans are riskier than average C&I. Leaving them out biases losses down. I would add them at a proxy rate and disclose it.",
            "score": 2,
            "why": "Good. You reason about the direction of bias and give a remediation: locate the data, add the exposure with a proxy loss rate in the interim, and quantify the gap in the submission's limitations."
          },
          {
            "t": "$400m is under 1% of the book. So it is immaterial and does not change the result. We would just note it in the data appendix.",
            "score": 0,
            "why": "Materiality depends on risk, not just size. A higher-risk subset can account for more than its share of losses."
          }
        ]
      }
    },
    "simple": "Totals must match the regulatory report, and gaps must be explained. An unexplained gap can hide risky loans. Check which way the gap biases results, and fix it.",
    "why": "Reconciling data to regulatory totals is the first control in a stress submission. Check which way an unexplained gap biases results, not just how big it is.",
    "atWork": "Put a Y-14 to Y-9C reconciliation table, by portfolio, at the start of every segment's results. Flag any unexplained differences."
  },
  {
    "id": "st-059",
    "topic": "st",
    "tier": 3,
    "format": "mcq",
    "card": "st-horizon",
    "q": "Your severely adverse common equity tier 1 (CET1) path reaches its minimum of 8.1% in quarter 9. It is still falling 25 basis points (bp) a quarter at the end of the horizon. The stress capital buffer (SCB) is computed from that minimum. What is the right view?",
    "options": [
      {
        "t": "The window ends before the low point, so the SCB is likely understated. Flag it as a limitation and run an extended-path test.",
        "ok": true,
        "why": "Correct. The buffer is meant to capture the worst point, and a path still falling at the end truncates it."
      },
      {
        "t": "That is conservative. The lowest ratio occurs last, so the buffer captures the full length of the stress period.",
        "why": "A path that is still falling at the end has more loss ahead. The minimum is not reached, so the figure is not conservative."
      },
      {
        "t": "The horizon is fixed by the rules. So nothing needs saying beyond the minimum and the SCB calculated from it.",
        "why": "The horizon is fixed for the exercise, but your analysis must say what it misses. Executives and examiners need to know the trend continued."
      },
      {
        "t": "Replace the quarter 9 ratio with the 9-quarter average. Then the buffer reflects typical stress, not one endpoint.",
        "why": "An average hides the trough and defeats the purpose of a peak-to-trough measure."
      }
    ],
    "simple": "The buffer uses the lowest ratio in the window. If the fall is still going at the end, the true low is missed. So the buffer is too small. Say so.",
    "why": "A fall still under way at quarter 9 means the test ends before the worst. The number is correct as defined. But it is a floor on the capital need, and you should say so.",
    "atWork": "Add the quarter 9 slope to every capital path summary. A falling slope at the end gets a limitation note and an extended-path sensitivity."
  },
  {
    "id": "st-060",
    "topic": "st",
    "tier": 2,
    "format": "coef",
    "card": "st-ppnr",
    "q": "The policy rate falls 2.5 percentage points over the horizon. Interest-bearing deposits are $30bn. A beta shows how much deposit rates move with the policy rate. Using the asymmetric beta model below, which has separate betas for rises and cuts, what is the annual reduction in deposit interest expense?",
    "exhibit": {
      "type": "table",
      "head": [
        "Term (outcome: change in interest-bearing deposit rate, in percentage points)",
        "Coef"
      ],
      "rows": [
        [
          "Intercept",
          "0.00"
        ],
        [
          "Beta on policy-rate rises (change in fed funds rate if above 0)",
          "0.42"
        ],
        [
          "Beta on policy-rate cuts (change in fed funds rate if below 0)",
          "0.18"
        ]
      ]
    },
    "options": [
      {
        "t": "About $315m",
        "why": "This uses the rise beta of 0.42, giving 1.05 points × $30bn. But the model has a separate, lower beta for cuts."
      },
      {
        "t": "About $225m",
        "why": "This averages the two betas, 0.30. But a two-slope model uses the direction of the move to pick the slope, not an average."
      },
      {
        "t": "About $13.5m",
        "why": "A units slip. 0.45 percentage points is 0.0045 of balances. So $30bn × 0.0045 = $135m, not $13.5m. Check points versus fractions before multiplying."
      },
      {
        "t": "About $135m",
        "ok": true,
        "why": "Correct. The deposit rate falls 0.18 × 2.5 = 0.45 points. 0.45% × $30bn = $135m."
      }
    ],
    "simple": "Use the cut beta, since rates are falling. Deposit rates fall 0.45 points. On $30bn, that is $135m a year less in interest.",
    "why": "Direction matters. A cut passes through at 0.18, so deposit cost falls 0.45 points, or $135m a year. The hike beta would give $315m. The $180m gap lands directly in PPNR.",
    "atWork": "Report PPNR under the cut beta, and under a band of ±50% around it. If NII changes by more than a few percent of PPNR, make the beta a headline assumption."
  },
  {
    "id": "st-061",
    "topic": "st",
    "tier": 2,
    "format": "num",
    "card": "st-capital",
    "q": "Start: common equity tier 1 (CET1) capital $20.0bn. Risk-weighted assets (RWA) $150bn. Over 9 quarters: pre-provision net revenue (PPNR) $9.0bn. Provisions $14.0bn. Trading and securities losses $1.5bn. Common dividends $2.0bn. Assume a 21% tax benefit on any pre-tax loss is fully usable. AOCI is excluded, and RWA stays flat. What is the ending CET1 ratio, in %?",
    "answer": 8.58,
    "tol": 0.05,
    "unit": "%",
    "simple": "Losses before tax are $6.5bn. The tax benefit cuts that to $5.135bn. After dividends, CET1 is $12.865bn. Divide by $150bn, giving 8.58%.",
    "why": "Pre-tax result = 9.0 − 14.0 − 1.5 = −6.5bn. Tax benefit = 0.21 × 6.5 = 1.365, so net income = −5.135. Ending CET1 = 20.0 − 5.135 − 2.0 = 12.865. Ratio = 12.865 ÷ 150 = 8.58%, down from 13.33% (a 4.76 point fall).",
    "atWork": "Build this arithmetic as a check cell beside the model: start, income, tax, payouts, ending. Differences from the model's number show a bug quickly."
  },
  {
    "id": "st-062",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-governance",
    "q": "Your company-run stress test credits two management actions: a $600m expense cut, and a 25% dividend cut in quarter 4. Which standard should you hold them to?",
    "options": [
      {
        "t": "Any action management says it would take is fine, if its size is conservative. The board already approves the capital plan.",
        "why": "Credit for an action reduces losses to capital. Conservatism in intent is not evidence of feasibility."
      },
      {
        "t": "Each action must be documented, doable under stress, and approved by governance. Show each one separately, with results with and without actions.",
        "ok": true,
        "why": "Correct. Actions are credible only if the firm can actually take them under stress, and the board should see their size."
      },
      {
        "t": "Actions are never allowed in a stress test. Crediting them hides the true exposure. A stress test should show loss with no mitigation.",
        "why": "Credible actions are standard in company-run tests, which exist to plan capital. The concern is unsupported or undisclosed actions."
      },
      {
        "t": "Include them in the headline result, with details in an appendix. Then the board sees the plan management would actually run.",
        "why": "Headline results should show the pre-action position so the board sees the underlying exposure. Actions go beside it."
      }
    ],
    "simple": "A management action counts only if it is real and can happen under stress. Show results before and after the action. The board must see the underlying risk first.",
    "why": "Management actions turn a stress test into a plan. They must be real, timely and visible. Show the pre-action view first. Unsupported actions are among the most common examiner objections.",
    "atWork": "For each action, record who owns it, when it would trigger, and how long it takes. If you cannot answer those, leave it out."
  },
  {
    "id": "st-063",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-capital",
    "q": "Securities losses section of a stress memo. The scenario has Treasury yields up 250 basis points (bp) and BBB spreads (extra yield on BBB-rated bonds) up 300bp. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "AFS agency mortgage-backed securities (MBS), $24bn: fair-value change = −(modified duration 4.1) × yield change × market value. Duration is held at the jump-off value.",
        "Held-to-maturity (HTM) securities, $12bn, have no AOCI effect from rate moves. Credit loss on Treasuries and agencies is assumed zero.",
        "Non-agency commercial mortgage-backed securities (CMBS) and collateralised loan obligations (CLOs), $1.8bn, are repriced using the Treasury move only. The scenario's spread widening is not applied.",
        "No securities are sold during the horizon, in either scenario.",
        "AOCI counts in CET1, because the firm has not opted out.",
        "Prepayment speeds on agency MBS slow in the rate-up scenario.",
        "Fair-value hedges on $5bn of the AFS book offset the hedged risk, at 100% effectiveness.",
        "The tax effect on AOCI uses 21%."
      ]
    },
    "flaws": [
      {
        "line": 0,
        "why": "Agency MBS have negative convexity. When rates rise, prepayments slow, and duration extends well beyond 4.1. Line 5 says exactly this. A constant duration understates the loss in a +250bp shock. Use a price-yield model with scenario prepayments."
      },
      {
        "line": 2,
        "why": "Non-agency CMBS and CLOs are spread products. Their value depends mostly on spreads. The scenario gives BBB spread widening of 300bp, which dominates the loss. Repricing with Treasuries alone misses the larger driver."
      }
    ],
    "simple": "Two lines are wrong. MBS duration is held fixed, but it grows when rates rise. Credit bonds are repriced with Treasuries only, but their spreads widen a lot.",
    "why": "Securities stress needs both rates and spreads, plus convexity. A duration-only view of MBS, and Treasury-only repricing of credit bonds, understate AOCI losses in exactly the scenarios that matter.",
    "atWork": "Reprice the whole portfolio under the scenario at least once a cycle. Compare it with the duration shortcut. Use the gap as a model-risk estimate."
  },
  {
    "id": "st-064",
    "topic": "st",
    "tier": 2,
    "format": "chain",
    "card": "st-governance",
    "q": "Chief risk officer (CRO) needs a board-ready explanation of the stress capital buffer (SCB) estimate.",
    "nodes": {
      "start": {
        "say": "Our estimated SCB rose from 3.1% to 4.4% since last year. The board meets in three days. What do I tell them?",
        "options": [
          {
            "t": "I will bring a 130 basis point (bp) bridge by driver: credit, PPNR, trading, RWA and dividends. I will show what is within our control.",
            "score": 2,
            "why": "Right. The board gets a decomposition that supports decisions: each bar tied to portfolio, scenario or model change, plus what is within our control and what isn't.",
            "next": "mix"
          },
          {
            "t": "The scenario is more severe, so the buffer went up. The board can read the Fed's scenario in the published materials.",
            "score": 1,
            "why": "It may be part of it, but you have not measured it, and the board will ask how much.",
            "next": "mix"
          },
          {
            "t": "Credit models are being refreshed. I would rather wait until that is done, than give the board a number that might change.",
            "score": 0,
            "why": "Three days is the deadline. The board needs a view now, with stated uncertainty.",
            "next": "mix"
          }
        ]
      },
      "mix": {
        "say": "The bridge says 60bp is the scenario, 20bp is the model update to CRE loss given default (LGD), 30bp is RWA growth, and 20bp is dividends. The CRE LGD change is the one I cannot explain. What do you say?",
        "options": [
          {
            "t": "Ask whether validation reviewed and benchmarked the LGD change. Then present it as the most uncertain bar, with the old-model value alongside.",
            "score": 2,
            "why": "Good. You isolate the least certain piece and give the board a range: check its effect by segment and against 2009–2012, with sensitivity."
          },
          {
            "t": "Say it is conservative, and move on. A 20bp rise in the buffer errs on the side of safety, and the board prefers that.",
            "score": 0,
            "why": "A model change that raises capital need by 20bp needs evidence, not a label."
          },
          {
            "t": "Revert the model change to bring the SCB down. The board meets in three days. The change can come back later, once it is explained.",
            "score": 0,
            "why": "Reverting because of the output is results-driven, and the change presumably fixed a defect."
          }
        ]
      }
    },
    "simple": "Explain the rise in parts: scenario, model, RWA and dividends. Give the board the least certain part, with its range. Do not hide it or reverse it to hit a number.",
    "why": "A board-level SCB explanation is an attribution, ranked by uncertainty. The least-supported piece gets challenge, not defence or reversal.",
    "atWork": "Keep a one-page SCB bridge template current all year. Then a three-day deadline is a refresh, not a new build."
  },
  {
    "id": "st-065",
    "topic": "st",
    "tier": 3,
    "format": "mcq",
    "card": "st-loss-chain",
    "q": "A commercial real estate (CRE) book has 30% of balances reaching balloon maturity inside the 9-quarter horizon. A balloon loan needs one large final payment. Your probability of default (PD) model is estimated on payment-default history. It treats maturity as a normal run-off event. What is the main flaw under the severely adverse scenario?",
    "options": [
      {
        "t": "None. A loan that is performing at maturity can be refinanced in the market. So treating maturity as normal run-off is sound.",
        "why": "That is the benign-scenario assumption. In stress, refinancing depends on collateral value and lender appetite."
      },
      {
        "t": "Maturity matters only for LGD, not PD. The collateral value at maturity sets the loss once the loan fails to refinance.",
        "why": "Maturity default raises PD at a specific date. LGD then reflects the collateral value at resolution."
      },
      {
        "t": "In stress, refinancing markets close and values fall. So balloon loans default or extend. Payment history misses this channel.",
        "ok": true,
        "why": "Correct. Balloon loans face refinance risk. It depends on loan-to-value (LTV), debt service coverage (DSCR) at current rates, and credit availability. Models of payment behaviour miss this."
      },
      {
        "t": "Drop maturing loans from the projection, since they leave the book. Then add refinanced balances back as new loans.",
        "why": "Ignoring them removes the highest-risk event from the horizon."
      }
    ],
    "simple": "A large final payment is a refinancing test. In stress, the loan may not refinance. A model that uses payment history alone misses this risk.",
    "why": "Large maturities turn a payment risk into a refinancing risk. Add a maturity-default or extension channel. Test LTV and DSCR at the maturity date. Show the share of the book that extends.",
    "atWork": "List CRE balances by maturity quarter, against stressed LTV and DSCR. The loans maturing in the weakest quarters need a separate overlay or channel in the PD model."
  },
  {
    "id": "st-066",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-governance",
    "q": "The credit model defaults $2bn of loans in quarter 3. The net interest income (NII) model keeps accruing interest on those balances at the contract rate, until charge-off two quarters later. What is wrong?",
    "options": [
      {
        "t": "Nothing. Contract interest accrues until charge-off two quarters later. The credit model's default date does not change income recognition.",
        "why": "Non-accrual status usually starts well before charge-off, and the status change stops income recognition."
      },
      {
        "t": "Defaulted loans go on non-accrual. So interest income stops, and accrued interest is reversed. Continuing accrual overstates NII.",
        "ok": true,
        "why": "Correct. Continuing accrual overstates NII and double-benefits from loans the credit model has already defaulted. PPNR and credit models must share the same default and non-accrual timeline."
      },
      {
        "t": "The credit model should wait until charge-off to default the loans. Then both models share a timeline, and income counts until then.",
        "why": "Default timing is a credit-risk matter. The fix is to align NII with it."
      },
      {
        "t": "The loss is understated, not NII overstated. Accrued interest is not part of the credit loss. So the NII model is right.",
        "why": "The loss is correct on its own terms, but income is overstated. Both sit in the same net income."
      }
    ],
    "simple": "Once a loan defaults, it should stop earning interest. Keeping accrual counts income that will not come. The two models must use the same default timeline.",
    "why": "Models must agree on loan status. When credit defaults a loan, NII should stop counting its interest. Otherwise the same loan counts as both a loss and an earner.",
    "atWork": "Add a balance-sheet roll between models: performing, non-accrual, charged-off. Both the credit and NII models should read from it."
  },
  {
    "id": "st-067",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-loss-chain",
    "q": "A card net charge-off (NCO) satellite model uses a 4-quarter lag on unemployment. So projected losses barely respond to the scenario until quarter 5. The examiner asks whether the lag is a weakness. What is the best position?",
    "options": [
      {
        "t": "It is legitimate if it matches the path from late payment to charge-off. Test it against roll rates and 2008 to 2010, and show sensitivity.",
        "ok": true,
        "why": "Correct. A lag is legitimate when it reflects a known pipeline. Check that quarters 1 to 4 are driven mainly by existing late payments. Show sensitivity to shorter lags. It is a weakness if it is a data-mined artefact that delays the stress response beyond history."
      },
      {
        "t": "Lags always make a model less conservative. So shorten it to zero, and let losses respond to the scenario in the same quarter. That removes the weakness the examiner points to.",
        "why": "A zero lag ignores the real delay from job loss to charge-off. The right lag comes from the pipeline."
      },
      {
        "t": "The lag is fine. It came from the best-fitting regression, and fit on the available history is the standard way to choose lags.",
        "why": "Best fit on a short history can pick a lag that is a statistical accident. It must also make economic sense."
      },
      {
        "t": "It does not matter. The first year's losses are set by the jump-off book. The scenario only drives later years.",
        "why": "That is partly true and is exactly why the lag matters: it means year-1 losses are not driven by the scenario, which the examiner will test against history."
      }
    ],
    "simple": "A lag is fine if it matches how late payments become losses. It is a problem if the data simply picked it. Test it against past downturns.",
    "why": "A lag is acceptable if it reflects how delinquency becomes charge-off. The checks are roll-rate evidence, a stress-quarter backtest, and sensitivity to the lag.",
    "atWork": "Plot the model's response to a 1 percentage point unemployment step, against history and the roll-rate curve. A timing mismatch shows up at once."
  },
  {
    "id": "st-068",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-loss-chain",
    "q": "A probability of default (PD) model uses a logit, a formula that turns a score into a probability. Its coefficient is 0.35 per percentage point of unemployment rise. The base PD is 2.0%. Unemployment rises 4 percentage points, with other drivers fixed. What is the stressed PD, in %?",
    "answer": 7.64,
    "tol": 0.1,
    "unit": "%",
    "simple": "Work on the odds scale, not the PD scale. Add 0.35 × 4 = 1.40 to the logit of 2.0%. Convert back. The stressed PD is about 7.64%.",
    "why": "logit(0.02) = ln(0.02 ÷ 0.98) = −3.892. Add 0.35 × 4 = 1.40, giving −2.492. PD = 1 ÷ (1 + e^2.492) = 1 ÷ (1 + 12.08) = 7.64%. The shortcut 2% × e^1.4 = 8.1% overstates the PD. A logit multiplies the odds, not the PD.",
    "atWork": "When you explain a logit sensitivity, quote the odds multiplier (e^1.4 = 4.06 times) and the resulting PD. Do not quote the coefficient alone."
  },
  {
    "id": "st-069",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-horizon",
    "q": "Jump-off and balance sheet assumptions in a card and mortgage stress memo. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "The jump-off is the quarter 3 balance sheet, as filed on the Y-9C. The 9-quarter horizon starts in quarter 4.",
        "A $3.2bn card portfolio acquisition, about 5% of card balances, is signed and closes in quarter 4. It is left out, because it is not on the jump-off balance sheet. No pro forma view or sensitivity is given.",
        "The balance sheet is static. Maturing loans are replaced by new loans. These are given the seasoned loss curve of the existing book.",
        "RWA is held at the jump-off level, consistent with a static balance sheet. The exception is revolver draws.",
        "Quarter 4 actuals are known by submission. But they are not used to update the starting point. The instructions fix the jump-off.",
        "Delinquency data at jump-off come from servicing systems. Charge-off data come from the general ledger. A 40bp difference in card delinquency is unexplained.",
        "Scenario variables are used as published by the Fed, with no firm adjustment.",
        "The starting CET1 ratio is 11.8%, from the Y-9C."
      ]
    },
    "flaws": [
      {
        "line": 1,
        "why": "A 5% portfolio acquisition closing in the horizon matters for card losses and capital. Leaving it out needs a written reason, an estimate of its stressed loss and RWA, and a pro forma sensitivity. Silence is a gap."
      },
      {
        "line": 2,
        "why": "New loans have no track record yet. The seasoned curve of the existing book understates early defaults. It also ignores vintage effects, meaning differences between loan groups by origination year."
      },
      {
        "line": 5,
        "why": "An unreconciled 40bp delinquency gap makes the loss model's starting point uncertain. Delinquency drives early charge-offs. Reconcile the sources, or measure the sensitivity."
      }
    ],
    "simple": "Three lines have problems. A closing portfolio purchase is left out with no estimate. New loans get an old loss curve. A 40bp data gap is not reconciled.",
    "why": "Jump-off questions ask three things: what is in the starting balance sheet, how it gets replaced, and whether the data agree. A fixed horizon, a filed Y-9C start, published scenario variables, and constant RWA are acceptable.",
    "atWork": "At jump-off, list known pending changes, such as acquisitions, sales and policy changes. Record the decision and sensitivity for each."
  }
]));
