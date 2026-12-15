(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(...([
  {
    "id": "st-055",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-capital",
    "q": "At jump-off your ACL is $3.0bn. The severely adverse run needs an ACL of $7.0bn at its peak (ignore charge-offs before then). A colleague says the capital hit is therefore $4.0bn, because the existing ACL has already absorbed $3.0bn. What is right?",
    "options": [
      {
        "t": "The $3.0bn is already charged to earnings and in CET1, so the incremental hit is $4.0bn and the colleague is right.",
        "ok": true,
        "why": "Correct. CET1 is net of past provisions. The stress needs provisions of (stressed ACL − jump-off ACL) plus any NCOs charged against it, so on these numbers the incremental hit is about $4.0bn."
      },
      {
        "t": "The full $7.0bn hits capital, because the stress losses are all new and the jump-off ACL is consumed by the existing book's expected losses.",
        "why": "This ignores that $3.0bn has already been expensed. Counting it again double counts the loss."
      },
      {
        "t": "The ACL counts as part of CET1, so the existing $3.0bn absorbs the first $3.0bn of stress losses without any capital impact.",
        "why": "The ACL is not CET1. A limited amount may count in Tier 2, but CET1 is already reduced by the provisions that built it."
      },
      {
        "t": "Only NCOs inside the 9 quarters matter, so the ACL can be ignored and the capital hit is whatever is charged off in the horizon.",
        "why": "That is the incurred-loss view. Under CECL the ACL rises with expected lifetime loss, so reserve builds hit capital before the charge-offs."
      }
    ],
    "why": "Capital impact of a stress (pre-tax) = increase in the ACL plus NCOs charged against it. The starting ACL is a sunk cost already reflected in CET1, so it offsets lifetime loss. Charge-offs that run the ACL down must be re-provided.",
    "atWork": "Show the ACL roll-forward: opening ACL + provisions − NCOs + recoveries = closing ACL, each quarter. It makes the capital link visible."
  },
  {
    "id": "st-056",
    "topic": "st",
    "tier": 3,
    "format": "mcq",
    "card": "st-capital",
    "q": "In the stress run, pre-tax losses reach $6.5bn over 9 quarters. The bank recorded modest taxable income recently and has limited carryback capacity. Your model books a full 21% tax benefit in each loss quarter. What is the right criticism?",
    "options": [
      {
        "t": "No criticism: tax benefits on losses are standard, and a bank with a history of profits will always realise them against future income.",
        "why": "They are realised only if the firm can absorb the loss against taxable income, now or later. In stress, the future income needed is itself in doubt."
      },
      {
        "t": "The benefit should be larger, since state taxes add to the 21% federal rate and the model understates the shield on every loss quarter.",
        "why": "State taxes add a few points to the rate, but the issue is whether the benefit can be realised, not the rate."
      },
      {
        "t": "Tax should be ignored in stress tests, because capital is measured pre-tax and tax timing only affects reported earnings, not CET1.",
        "why": "CET1 is after-tax. Ignoring tax changes the capital path materially."
      },
      {
        "t": "The benefit needs carrybacks or future taxable income; unsupported amounts become DTAs, subject to allowance or CET1 deduction.",
        "ok": true,
        "why": "Correct. A tax benefit on stressed losses needs supportable realisation. DTAs from net operating losses are deducted from CET1, so the benefit does not flow to capital automatically."
      }
    ],
    "why": "Tax is a capital item with its own realisation test. In deep stress, valuation allowances and CET1 deductions for NOL-related DTAs reduce or eliminate the shield, which makes capital more sensitive to pre-tax losses.",
    "atWork": "Run a sensitivity with the tax benefit capped at carryback capacity. If the CET1 trough moves by more than 50bp, document the assumption and its support."
  },
  {
    "id": "st-057",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-capital",
    "q": "ACL projection design inside a stress run. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Jump-off ACL of $3.0bn is taken from the Y-9C at the jump-off quarter-end.",
        "ACL at each quarter-end = lifetime expected loss on the scenario path from that date, using production CECL (2-year R&S forecast, 1-year reversion).",
        "The scenario ends at Q9, so for ACL purposes the forecast stops there and loans are assumed to have no loss after Q9.",
        "Qualitative reserves of $420m are held at the jump-off amount in every quarter without review, on top of the scenario-based modelled reserve.",
        "Provision = NCO + change in ACL.",
        "The ACL ratio peaks in Q5 and releases through Q9 as the scenario recovers.",
        "Unfunded-commitment reserve is held at the jump-off dollar amount.",
        "Balance sheet is static, so ACL builds apply to constant balances."
      ]
    },
    "flaws": [
      {
        "line": 2,
        "why": "Reserves at Q6–Q9 need a forecast beyond Q9 to cover the remaining life. Assuming no loss after Q9 understates late-horizon ACL and flatters capital. Extend the path (hold or revert per production policy) and document it."
      },
      {
        "line": 3,
        "why": "Q-factors cover risks outside the model. In a severe scenario the model already captures part of the macro risk the Q-factor was set for, so holding it flat risks double counting (or leaving a new gap). Make an explicit keep, rescale or release decision and say why."
      },
      {
        "line": 6,
        "why": "Reserves for unfunded commitments depend on expected funding and credit quality. In stress, draws and PDs rise, so the reserve should move. Holding it flat is inconsistent with the EAD and credit models."
      }
    ],
    "why": "A stress run should apply the same CECL logic as production, with a defined extension of the scenario and no overlapping adjustments. The Y-9C starting ACL, the roll-forward identity, the release pattern and a static balance sheet are fine.",
    "atWork": "Document, for each Q-factor, whether the stress run keeps, rescales or releases it, and why. Examiners ask this first."
  },
  {
    "id": "st-058",
    "topic": "st",
    "tier": 2,
    "format": "chain",
    "card": "st-governance",
    "q": "Fed examiner on data lineage in the C&I submission.",
    "nodes": {
      "start": {
        "say": "Your Y-14Q C&I balances total $1.3bn less than the C&I line on the Y-9C at the same date, a 2.1% gap. How did you handle it before building the model?",
        "options": [
          {
            "t": "We reconcile each quarter and have an itemised bridge by cause; any unexplained residual is sized for loss impact and disclosed.",
            "score": 2,
            "why": "Right. Reconciling Y-14 to the Y-9C each quarter with a categorised bridge (scope, timing, definitions, errors) is the standard, and unexplained pieces get an impact estimate.",
            "next": "residual"
          },
          {
            "t": "A 2% gap is within normal tolerance, so we proceeded; reconciling to the dollar isn't practical across the two reporting bases.",
            "score": 1,
            "why": "Tolerance without categorisation is weak. Examiners care why, since a missing segment could be systematically riskier.",
            "next": "residual"
          },
          {
            "t": "The model was fit on the Y-14 data, so the Y-9C isn't relevant to the projection, which runs on the loan-level tape.",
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
            "t": "Leveraged loans are riskier than average C&I, so omitting them biases losses down. I'd add them at a proxy rate and disclose it.",
            "score": 2,
            "why": "Good. You reason about the direction of bias and give a remediation: locate the data, add the exposure with a proxy loss rate in the interim, and quantify the gap in the submission's limitations."
          },
          {
            "t": "$400m is under 1% of the book, so it's immaterial and doesn't change the result; we'd just note it in the data appendix.",
            "score": 0,
            "why": "Materiality depends on risk, not just size. A higher-risk subset can account for more than its share of losses."
          }
        ]
      }
    },
    "why": "Data reconciliation to regulatory totals is the first control in a stress submission. Unexplained gaps must be assessed for the direction of bias, not just their size.",
    "atWork": "Put a Y-14 to Y-9C reconciliation table by portfolio at the start of every segment's results, with unexplained differences flagged."
  },
  {
    "id": "st-059",
    "topic": "st",
    "tier": 3,
    "format": "mcq",
    "card": "st-horizon",
    "q": "Your severely adverse CET1 path reaches its minimum of 8.1% in Q9, still falling by 25bp a quarter at the end of the horizon. The SCB is computed from that minimum. What is the right view?",
    "options": [
      {
        "t": "The window cuts the path before the trough, so the SCB is likely understated; flag it as a limitation and run an extended-path sensitivity.",
        "ok": true,
        "why": "Correct. The buffer is meant to capture the worst point, and a path still falling at the end truncates it."
      },
      {
        "t": "That is conservative, because the lowest ratio occurs last and the buffer therefore captures the full length of the stress period.",
        "why": "A path that is still falling at the end has more loss ahead. The minimum is not reached, so the figure is not conservative."
      },
      {
        "t": "The horizon is fixed by the rules, so nothing needs to be said beyond reporting the minimum and the SCB calculated from it.",
        "why": "The horizon is fixed for the exercise, but your analysis must say what it misses. Executives and examiners need to know the trend continued."
      },
      {
        "t": "Replace the Q9 ratio with the average over the 9 quarters, so the buffer reflects the typical stress level rather than a single endpoint value.",
        "why": "An average hides the trough and defeats the purpose of a peak-to-trough measure."
      }
    ],
    "why": "A drawdown still going at Q9 means the exercise ends before the worst. The number is correct as defined, but it is a floor on the capital need, and you should state that.",
    "atWork": "Add a Q9 slope to every capital path summary. A negative slope at the end gets a limitation note and an extended-path sensitivity."
  },
  {
    "id": "st-060",
    "topic": "st",
    "tier": 2,
    "format": "coef",
    "card": "st-ppnr",
    "q": "Policy rate falls 2.5pp over the horizon, and interest-bearing deposits are $30bn. Using the asymmetric beta model below, what is the annual reduction in deposit interest expense?",
    "exhibit": {
      "type": "table",
      "head": [
        "Term (dep. var: Δ interest-bearing deposit rate, pp)",
        "Coef"
      ],
      "rows": [
        [
          "Intercept",
          "0.00"
        ],
        [
          "Beta on policy-rate increases (ΔFF if >0)",
          "0.42"
        ],
        [
          "Beta on policy-rate decreases (ΔFF if <0)",
          "0.18"
        ]
      ]
    },
    "options": [
      {
        "t": "About $315m",
        "why": "This uses the hike beta of 0.42 (1.05pp × $30bn). The model gives a separate and lower beta for cuts."
      },
      {
        "t": "About $225m",
        "why": "This takes an average of the two betas (0.30). A two-slope model says the direction picks the slope, not the average."
      },
      {
        "t": "About $13.5m",
        "why": "A units slip: 0.45 percentage points is 0.0045 of balances, so $30bn × 0.0045 = $135m, not $13.5m. Check pp versus fractions before multiplying."
      },
      {
        "t": "About $135m",
        "ok": true,
        "why": "Correct. Deposit rate falls 0.18 × 2.5 = 0.45pp. 0.45% × $30bn = $135m."
      }
    ],
    "why": "Direction-specific slopes matter: a cut passes through at 0.18, so deposit cost falls 0.45pp, or $135m a year, versus $315m if the hiking beta were used. The $180m gap lands directly in PPNR.",
    "atWork": "Report PPNR under the cut beta and under a ±50% beta band. If NII changes by more than a few percent of PPNR, make the beta a headline assumption."
  },
  {
    "id": "st-061",
    "topic": "st",
    "tier": 2,
    "format": "num",
    "card": "st-capital",
    "q": "Start: CET1 $20.0bn, RWA $150bn. Over 9 quarters: PPNR $9.0bn, provisions $14.0bn, trading and securities losses $1.5bn, common dividends $2.0bn. Assume a 21% tax benefit on any pre-tax loss is fully realisable, AOCI is excluded, and RWA stays flat. What is the ending CET1 ratio, in %?",
    "answer": 8.58,
    "tol": 0.05,
    "unit": "%",
    "why": "Pre-tax = 9.0 − 14.0 − 1.5 = −6.5bn. Tax benefit = 0.21 × 6.5 = 1.365, so net income = −5.135. Ending CET1 = 20.0 − 5.135 − 2.0 = 12.865. Ratio = 12.865 ÷ 150 = 8.58%, down from 13.33% (4.76 points).",
    "atWork": "Build this arithmetic as a check cell beside the model: start, income, tax, distributions, ending. Differences from the model's number show a bug quickly."
  },
  {
    "id": "st-062",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-governance",
    "q": "Your company-run stress test credits a $600m expense reduction and a 25% dividend cut in Q4 as management actions. Which standard should you hold them to?",
    "options": [
      {
        "t": "Any action management says it would take is acceptable if its size is conservative, since the board already approves the capital plan.",
        "why": "Credit for an action reduces losses to capital. Conservatism in intent is not evidence of feasibility."
      },
      {
        "t": "Each must be documented, executable under stress and governance-approved, and shown separately with results both with and without actions.",
        "ok": true,
        "why": "Correct. Actions are credible only if the firm can actually take them under stress, and the board should see their size."
      },
      {
        "t": "Actions are never allowed in a stress test, because crediting them hides the true exposure and a stress test should show unmitigated loss.",
        "why": "Credible actions are standard in company-run tests, which exist to plan capital. The concern is unsupported or undisclosed actions."
      },
      {
        "t": "Include them in the headline result with details in an appendix, so the board sees the capital plan management would actually run.",
        "why": "Headline results should show the pre-action position so the board sees the underlying exposure. Actions go beside it."
      }
    ],
    "why": "Management actions turn a stress test into a plan. They must be real, timely and visible, with a pre-action view first. Unsupported actions are among the most common examiner objections.",
    "atWork": "For each action, record who owns it, when it would trigger, and how long it takes. If you can't answer, don't include it."
  },
  {
    "id": "st-063",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-capital",
    "q": "Securities losses section of a stress memo. The scenario has Treasury yields up 250bp and BBB spreads up 300bp. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "AFS agency MBS ($24bn): fair-value change = −(modified duration 4.1) × Δyield × market value, with duration held at the jump-off value.",
        "HTM securities ($12bn) have no AOCI effect from rate moves; credit loss on Treasuries and agencies is assumed zero.",
        "Non-agency CMBS and CLO holdings ($1.8bn) are repriced using the Treasury move only; the scenario's spread widening is not applied.",
        "No securities are sold during the horizon in either scenario.",
        "AOCI counts in CET1 because the firm has not opted out.",
        "Prepayment speeds on agency MBS slow in the rate-up scenario.",
        "Fair-value hedges on $5bn of the AFS book offset the hedged-risk change at 100% effectiveness.",
        "The tax effect on AOCI uses 21%."
      ]
    },
    "flaws": [
      {
        "line": 0,
        "why": "Agency MBS have negative convexity: when rates rise, prepayments slow and duration extends well beyond 4.1 (line 5 says exactly this). Constant duration understates the loss in a +250bp shock. Use a price-yield model with scenario prepayments."
      },
      {
        "line": 2,
        "why": "Non-agency CMBS and CLOs are spread products. The scenario gives BBB spread widening of 300bp, which dominates the loss. Repricing by Treasuries alone omits the larger driver."
      }
    ],
    "why": "Securities stress means rate and spread, with convexity. A duration-only approach on MBS and Treasury-only repricing on credit securities understate AOCI losses in exactly the scenarios that matter.",
    "atWork": "Reprice the portfolio fully under the scenario at least once a cycle, and compare it with the duration shortcut. Use the gap as a model-risk estimate."
  },
  {
    "id": "st-064",
    "topic": "st",
    "tier": 2,
    "format": "chain",
    "card": "st-governance",
    "q": "CRO needs a board-ready explanation of the SCB estimate.",
    "nodes": {
      "start": {
        "say": "Our estimated SCB rose from 3.1% to 4.4% since last year. The board meets in three days. What do I tell them?",
        "options": [
          {
            "t": "I'll bring a 130bp bridge by driver (credit, PPNR, trading, RWA, dividends) and show what is within our control.",
            "score": 2,
            "why": "Right. The board gets a decomposition that supports decisions: each bar tied to portfolio, scenario or model change, plus what is within our control and what isn't.",
            "next": "mix"
          },
          {
            "t": "The scenario is more severe, so it went up, and the board can see the Fed's scenario for themselves in the published materials.",
            "score": 1,
            "why": "It may be part of it, but you haven't measured it, and the board will ask how much.",
            "next": "mix"
          },
          {
            "t": "Credit models are being refreshed, so I'd rather wait until that is finished than give the board a number that might change.",
            "score": 0,
            "why": "Three days is the deadline. The board needs a view now, with stated uncertainty.",
            "next": "mix"
          }
        ]
      },
      "mix": {
        "say": "Bridge says 60bp is the scenario, 20bp is the model update to CRE LGD, 30bp is RWA growth, and 20bp is dividends. The CRE LGD change is the one I can't explain. What do you say?",
        "options": [
          {
            "t": "Ask whether validation reviewed and benchmarked the LGD change, then present it as the most uncertain bar, with the old-model value alongside.",
            "score": 2,
            "why": "Good. You isolate the least certain piece and give the board a range: check its effect by segment and against 2009–2012, with sensitivity."
          },
          {
            "t": "Say it is conservative and move on, since a 20bp rise in the buffer errs on the side of safety and the board prefers that.",
            "score": 0,
            "why": "A model change that raises capital need by 20bp needs evidence, not a label."
          },
          {
            "t": "Revert the model change to bring the SCB down, since the board meets in three days and the change can be re-introduced later once it is explained.",
            "score": 0,
            "why": "Reverting because of the output is results-driven, and the change presumably fixed a defect."
          }
        ]
      }
    },
    "why": "A board-level SCB explanation is an attribution with an uncertainty ranking. The least-supported piece gets challenge, not defence or reversal.",
    "atWork": "Keep a one-page SCB bridge template current all year so a three-day deadline is a refresh, not a build."
  },
  {
    "id": "st-065",
    "topic": "st",
    "tier": 3,
    "format": "mcq",
    "card": "st-loss-chain",
    "q": "A CRE book has 30% of balances reaching balloon maturity inside the 9-quarter horizon. Your PD model is estimated on payment-default history and treats maturity as a normal run-off event. What is the main flaw under severely adverse?",
    "options": [
      {
        "t": "None: a loan that is performing at maturity can be refinanced in the market, so treating maturity as normal run-off is sound.",
        "why": "That's the benign-scenario assumption. In stress, refinancing depends on collateral value and lender appetite."
      },
      {
        "t": "Maturity matters only for LGD, not PD, because the collateral value at the maturity date sets the loss once the loan fails to refinance.",
        "why": "Maturity default raises PD at a specific date. LGD then reflects the collateral value at resolution."
      },
      {
        "t": "In stress, refinancing markets close and values fall, so balloon loans default or extend at maturity: a channel payment-default history misses.",
        "ok": true,
        "why": "Correct. Balloon loans face refinance risk, driven by LTV, DSCR at current rates and credit availability. Models of payment behaviour miss this."
      },
      {
        "t": "The model should drop maturing loans from the projection since they leave the book, and then re-add refinanced balances as new originations.",
        "why": "Ignoring them removes the highest-risk event from the horizon."
      }
    ],
    "why": "Maturity walls turn a payment-risk problem into a refinance-risk problem. Add a maturity-default or extension channel with LTV and DSCR tests at the maturity date, and show the share of the book that extends.",
    "atWork": "List CRE balances by maturity quarter against stressed LTV and DSCR. The maturing cohort in the weakest quarters is where the PD model needs a separate overlay or channel."
  },
  {
    "id": "st-066",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-governance",
    "q": "The credit model defaults $2bn of loans in Q3, and the NII model keeps accruing interest on those balances at the contractual rate until charge-off two quarters later. What is wrong?",
    "options": [
      {
        "t": "Nothing: contractual interest accrues until charge-off two quarters later, and the credit model's default date doesn't change income recognition.",
        "why": "Non-accrual status usually starts well before charge-off, and the status change stops income recognition."
      },
      {
        "t": "Defaulted loans go on non-accrual, so interest income stops and accrued interest is reversed; continuing accrual overstates NII.",
        "ok": true,
        "why": "Correct. Continuing accrual overstates NII and double-benefits from loans the credit model has already defaulted. PPNR and credit models must share the same default and non-accrual timeline."
      },
      {
        "t": "The credit model should wait until charge-off to default the loans, so that both models share the same timeline and income is recognised until then.",
        "why": "Default timing is a credit-risk matter. The fix is to align NII with it."
      },
      {
        "t": "The loss is understated rather than NII overstated, because accrued interest isn't part of the credit loss and the NII model is right.",
        "why": "The loss is correct on its own terms, but income is overstated. Both sit in the same net income."
      }
    ],
    "why": "Consistency across models includes balance-sheet status: when credit defaults a loan, NII should lose its interest. Otherwise the same loan is both a loss and an earner.",
    "atWork": "Add a balance-sheet roll between models: performing, non-accrual, charged-off. Both the credit and the NII models should read from it."
  },
  {
    "id": "st-067",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-loss-chain",
    "q": "A card NCO satellite model uses a 4-quarter lag on unemployment, so projected losses barely respond to the scenario until Q5. The examiner asks whether the lag is a weakness. What is the best position?",
    "options": [
      {
        "t": "It is legitimate if it matches the delinquency-to-charge-off pipeline; test it against roll rates and 2008–2010 and show sensitivity.",
        "ok": true,
        "why": "Correct. A lag is legitimate when it reflects a known pipeline: check that Q1–Q4 are driven mainly by existing delinquencies, and show sensitivity to shorter lags. It is a weakness if it is a data-mined artefact that delays the stress response beyond history."
      },
      {
        "t": "Lags always make a model less conservative, so shorten it to zero and let losses respond to the scenario in the same quarter, removing the weakness the examiner is pointing to.",
        "why": "A zero lag ignores the real delay from job loss to charge-off. The right lag comes from the pipeline."
      },
      {
        "t": "The lag is fine because it came from the best-fitting regression, and fit on the available history is the standard for choosing lags.",
        "why": "Best fit on a short history can pick a lag that is a statistical accident. It must also make economic sense."
      },
      {
        "t": "It does not matter, since the first year's losses are set by the jump-off book and the scenario only drives later years.",
        "why": "That is partly true and is exactly why the lag matters: it means year-1 losses are not driven by the scenario, which the examiner will test against history."
      }
    ],
    "why": "A lag is acceptable if it reflects delinquency and charge-off mechanics. The check is the roll-rate evidence, the stressed-quarter backtest and sensitivity to the lag.",
    "atWork": "Plot the model's response function (impulse response to a 1pp unemployment step) against history and the roll-rate curve. A mismatch in timing is visible at once."
  },
  {
    "id": "st-068",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-loss-chain",
    "q": "A PD logit has coefficient 0.35 per percentage point of unemployment rise. The base PD is 2.0%. Unemployment rises 4pp, other drivers fixed. What is the stressed PD, in %?",
    "answer": 7.64,
    "tol": 0.1,
    "unit": "%",
    "why": "logit(0.02) = ln(0.02 ÷ 0.98) = −3.892. Add 0.35 × 4 = 1.40, giving −2.492. PD = 1 ÷ (1 + e^2.492) = 1 ÷ (1 + 12.08) = 7.64%. The shortcut 2% × e^1.4 = 8.1% overstates, because a logit is multiplicative in odds, not in PD.",
    "atWork": "When explaining a logit sensitivity, quote the odds multiplier (e^1.4 = 4.06×) and the resulting PD, not just the coefficient."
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
        "Jump-off is the Q3 balance sheet as filed on the Y-9C; the 9-quarter horizon starts in Q4.",
        "A $3.2bn card portfolio acquisition (about 5% of card balances) is signed and closes in Q4. It is excluded because it is not on the jump-off balance sheet; no pro forma view or sensitivity is given.",
        "Balance sheet is static: maturing loans are replaced by new loans, which are assigned the seasoned loss curve of the existing book.",
        "RWA is held constant at the jump-off level, consistent with a static balance sheet, except for revolver drawdowns.",
        "Q4 actuals are known by submission but are not used to update the starting point; the jump-off is fixed by the instructions.",
        "Delinquency data at jump-off come from servicing systems, while charge-off data come from the general ledger. A 40bp difference in card delinquency is unexplained.",
        "Scenario variables are used as published by the Fed, without firm adjustment.",
        "Starting CET1 ratio is 11.8% from the Y-9C."
      ]
    },
    "flaws": [
      {
        "line": 1,
        "why": "A closing 5% portfolio acquisition is material to card losses and capital. An exclusion needs a documented rationale, an estimate of its stressed loss and RWA, and a pro forma sensitivity. Silence on it is a gap."
      },
      {
        "line": 2,
        "why": "New loans are unseasoned and underwritten in the scenario. The seasoned curve of the existing book understates early-life default and ignores vintage effects."
      },
      {
        "line": 5,
        "why": "An unreconciled 40bp delinquency difference means the starting point of the loss model is uncertain, and delinquency drives early-quarter charge-offs. Reconcile the sources or quantify the sensitivity."
      }
    ],
    "why": "Jump-off questions are about what is in the starting balance sheet, how it is replaced, and whether the data agree. The fixed horizon, filed Y-9C start, scenario variables as published and a constant RWA are acceptable.",
    "atWork": "At jump-off, list known pending changes (acquisitions, sales, policy changes) and record the decision and sensitivity for each."
  }
]));
