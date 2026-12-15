(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.cards.push(...([
  {
    "id": "st-scb",
    "topic": "st",
    "title": "DFAST, CCAR and the SCB",
    "slides": [
      {
        "h": "Same scenario, two engines",
        "b": "The Fed runs the **supervisory** stress test on its own models and your submitted data (DFAST-style). Firms also run **company-run** tests on their own models to plan capital. The scenario is shared; the models are not, so the two answers rarely match."
      },
      {
        "h": "How the SCB is built",
        "b": "The **stress capital buffer** is the peak-to-trough fall in the CET1 ratio under severely adverse (starting ratio minus the *minimum* over the 9 quarters), plus a dividend add-on of four quarters of *planned* common dividends (as a % of RWA), with a 2.5% floor. Requirement = 4.5% minimum + SCB + any GSIB surcharge."
      },
      {
        "h": "What drives it",
        "b": "Every term moves the SCB: credit losses, PPNR, trading losses, RWA growth, AOCI (where it counts in capital), and the starting ratio. The *minimum* matters, not the ending ratio, so a trough at Q5 that partly recovers by Q9 still sets the buffer."
      },
      {
        "h": "Where it bites",
        "b": "Fed results set the buffer, so your own models only help you *anticipate* it. Gaps between your results and the Fed's are a planning risk. Breach the buffer and automatic limits on distributions and bonuses apply."
      }
    ]
  },
  {
    "id": "st-horizon",
    "topic": "st",
    "title": "Jump-off and balance sheet",
    "slides": [
      {
        "h": "Nine quarters from a fixed start",
        "b": "Projections run **9 quarters** from the **jump-off** quarter-end. Q0 balances, delinquencies, ACL and capital are facts. The model must start from them, and a bad hand-off shows up as a Q1 discontinuity."
      },
      {
        "h": "Fit versus actual at jump-off",
        "b": "A satellite model rarely fits the last observation exactly. Starting from the *fitted* value ignores real information. Adding the jump-off residual forever overstates persistence. Most shops carry it forward and **decay** it, then document why."
      },
      {
        "h": "Static versus dynamic",
        "b": "A **static** balance sheet holds balances and mix constant: runoff is replaced by new loans. A **dynamic** one lets loans, deposits and RWA respond to the scenario. Either way, the *replacement* loans need their own stressed PD and LGD, not the jump-off book's seasoned performance."
      },
      {
        "h": "What the horizon hides",
        "b": "Nine quarters truncates lifetime losses on long assets, and a CET1 trough at Q9 means the path is unfinished. State that as a limitation; do not call it conservative."
      }
    ]
  },
  {
    "id": "st-loss-chain",
    "topic": "st",
    "title": "Scenario to PD, LGD, EAD",
    "slides": [
      {
        "h": "The translation problem",
        "b": "The scenario gives about 30 macro and market paths. Losses need PD, LGD and EAD by segment and quarter. **Satellite models** link segment loss or default rates to scenario variables. **Loan-level** models use obligor data too, but have few defaults to learn macro sensitivity from."
      },
      {
        "h": "LGD is collateral",
        "b": "Secured LGD is mostly **collateral value at resolution** minus costs and delay. HPI, CRE price and used-car indices drive it, and the *lag* between default and sale matters. Downturn LGD is not a stress add-on; it is the same mechanism under lower values."
      },
      {
        "h": "EAD moves too",
        "b": "Revolvers draw as obligors weaken. **LEQ/CCF** is higher in stress and falls with rating. Modelling draws only at default misses the pre-default build in drawn balances, and the RWA that goes with it."
      },
      {
        "h": "Prepay and extension",
        "b": "Stress slows prepayment: negative equity and tight credit block refinancing, and balloon loans extend or default at maturity. Models built on rate incentive alone shrink balances too fast."
      }
    ]
  },
  {
    "id": "st-ppnr",
    "topic": "st",
    "title": "PPNR in stress",
    "slides": [
      {
        "h": "NII is a repricing story",
        "b": "NII = asset yields minus funding cost over a rate path. The key inputs are **deposit betas** (how much of a policy-rate move reaches deposit rates), **mix shift** between non-interest and interest-bearing deposits, and floors on both sides."
      },
      {
        "h": "Betas are not symmetric",
        "b": "Betas estimated on a hiking cycle say little about cuts: deposit rates stick near floors, so falling rates *compress* NII for asset-sensitive books. Test by cycle and by deposit type."
      },
      {
        "h": "Fees and expenses",
        "b": "Fees follow volumes and markets: interchange tracks spend, mortgage banking tracks originations *and* MSR values, wealth fees track asset levels. Expenses are part fixed; credit-linked costs (collections, OREO, legal) *rise* in stress."
      },
      {
        "h": "Not all losses are credit",
        "b": "Trading and counterparty losses come from the **global market shock** (instantaneous, at jump-off), and operational losses from frequency-severity or scenario work. They hit capital without touching the loan model."
      }
    ]
  },
  {
    "id": "st-capital",
    "topic": "st",
    "title": "From losses to CET1",
    "slides": [
      {
        "h": "The numerator",
        "b": "CET1 = starting CET1 + net income − distributions ± AOCI (if it flows into capital) − deductions. Net income = PPNR − provisions − other losses, then tax. Provisions are **NCOs plus the change in ACL**, not NCOs alone."
      },
      {
        "h": "CECL changes the shape",
        "b": "Under CECL the ACL must cover lifetime stressed loss at each quarter-end, so provisions *front-load*: the ACL builds early, then releases as the scenario recovers. NCOs lag. Reserve builds also hit capital before charge-offs do."
      },
      {
        "h": "The denominator",
        "b": "RWA changes with balance growth, drawdowns, risk-weight migration and defaulted exposures, plus market-risk RWA after the shock. Holding RWA flat is a modelling choice with a capital effect; show it."
      },
      {
        "h": "Tax and AOCI",
        "b": "A pre-tax loss produces a tax benefit only if it can be realised through carrybacks or future taxable income. DTAs from net operating loss carryforwards are deducted from CET1. Rate-driven AFS losses go through AOCI, and only for firms where AOCI counts in regulatory capital."
      }
    ]
  },
  {
    "id": "st-governance",
    "topic": "st",
    "title": "Overlays and defending the number",
    "slides": [
      {
        "h": "Overlays are a last resort",
        "b": "An **overlay** adjusts model output for a known limitation. It needs a stated cause, a quantified size, an owner, approval from governance, and a **remediation date**. Without these, validators call it a judgment plug."
      },
      {
        "h": "Avoid double counts",
        "b": "If the scenario already pushes HPI down 30%, an overlay for 'weak collateral' counts it twice. State what risk the overlay covers that the model does *not*."
      },
      {
        "h": "Consistency and attribution",
        "b": "One scenario must drive all models: the unemployment path in credit, deposits and fees must match. When results change year on year, attribute through a **waterfall** (portfolio, scenario, model, method), and note the order dependence."
      },
      {
        "h": "Sensitivity and reverse tests",
        "b": "Sensitivity shows how much a result depends on a driver. **Reverse stress** starts from the failure outcome and works back to what causes it, including bank-specific shocks the supervisory scenario never contains."
      }
    ]
  }
]));
self.RISKIQ.items.push(...([
  {
    "id": "st-010",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-scb",
    "q": "Excerpt from the capital-planning team's SCB estimate for the board pack. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "SCB estimate = starting CET1 ratio minus the minimum projected CET1 ratio over the 9 quarters, plus four quarters of planned common dividends as a % of RWA.",
        "Starting CET1 ratio (jump-off): 11.8%. Projected path: minimum 8.9% in Q6; Q9 ending ratio 9.6%.",
        "We therefore measure the decline using the Q9 ending ratio: 11.8% − 9.6% = 2.2 points.",
        "Common dividends: $1.2bn a year on RWA of $240bn = 0.5% of RWA.",
        "The dividend add-on is added to the decline and the sum is compared with the 2.5% floor; a sum above the floor needs no adjustment.",
        "Share repurchases are excluded from the dividend add-on; only common dividends count.",
        "Because our company-run models produced these projections, they set our SCB; Fed supervisory results will be reconciled afterwards.",
        "Total CET1 requirement = 4.5% minimum + SCB + any GSIB surcharge."
      ]
    },
    "flaws": [
      {
        "line": 2,
        "why": "The buffer uses the peak-to-trough decline, so the minimum (8.9% in Q6) applies. 11.8 − 8.9 = 2.9, not 2.2. A recovery by Q9 does not shorten the drawdown the buffer must cover."
      },
      {
        "line": 6,
        "why": "The Fed sets the SCB from its own supervisory-model projections. Company-run results are a planning tool, and the gap between them and the Fed's is a risk to manage. They never set the requirement."
      }
    ],
    "why": "Corrected: SCB = (11.8 − 8.9) + 0.5 = 3.4%. Using the Q9 ratio gives 2.2 + 0.5 = 2.7%, which understates the buffer by 70bp. Excluding buybacks from the add-on and stacking the buffer on the 4.5% minimum are both right.",
    "atWork": "Print the whole 9-quarter CET1 path next to the SCB number. Anyone reading only the ending ratio will understate the buffer."
  },
  {
    "id": "st-011",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-scb",
    "q": "Year over year, your projected severely adverse credit losses fall 10% on the Fed's scenario, yet the SCB estimate rises 60bp. The CFO says the model must be wrong. Which explanation is most defensible?",
    "options": [
      {
        "t": "Lower PPNR, higher stressed RWA, an earlier or deeper trough, or higher planned dividends can outweigh the lower credit losses.",
        "ok": true,
        "why": "Correct. The SCB is a peak-to-trough CET1 decline plus a dividend add-on, and credit loss is only one term. Attribution needs to cover PPNR, RWA, trading and AOCI, starting ratio and dividends."
      },
      {
        "t": "It is impossible: the SCB is driven by cumulative credit losses, so if those fall 10% the buffer must fall too and the model has a bug.",
        "why": "This treats the SCB as a loss measure. It is a capital-ratio drawdown, and the ratio's numerator and denominator both depend on non-credit items."
      },
      {
        "t": "The 2.5% floor is reset each year, so a 60bp rise is mostly the floor being recalibrated to the new scenario.",
        "why": "The floor only matters when the calculated decline plus dividends is below 2.5%. It does not move year to year, and a 60bp rise has to come from the components."
      },
      {
        "t": "The SCB uses the Q9 ending ratio, so late-horizon NII movements dominate the result and credit losses barely matter in the calculation.",
        "why": "The buffer uses the minimum, not the ending ratio. And credit losses are usually the biggest single piece of the drawdown."
      }
    ],
    "why": "SCB = start − min(path) + dividend add-on. Each piece can offset the others, so a falling loss line says little about the buffer. The answer is a waterfall of the SCB, not a loss recheck.",
    "atWork": "Add an SCB bridge to every quarterly review: starting ratio, credit, PPNR, trading/other, AOCI, RWA, dividends. Do it before the CFO asks."
  },
  {
    "id": "st-012",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-scb",
    "q": "Starting CET1 ratio is 10.6%. The projected minimum over the 9 quarters is 7.9% (Q5), and the Q9 ratio is 8.4%. Four quarters of planned common dividends total $0.72bn on RWA of $180bn. What is the SCB estimate, in %?",
    "answer": 3.1,
    "tol": 0.05,
    "unit": "%",
    "why": "Decline = 10.6 − 7.9 = 2.7 points (use the minimum, not the Q9 ratio). Dividend add-on = 0.72 ÷ 180 = 0.4%. SCB = 2.7 + 0.4 = 3.1%, above the 2.5% floor. Using Q9 would give 2.2 + 0.4 = 2.6%.",
    "atWork": "Report the SCB estimate with the trough quarter flagged; shifts in trough timing change the answer more than shifts in the Q9 number."
  },
  {
    "id": "st-013",
    "topic": "st",
    "tier": 3,
    "format": "chain",
    "card": "st-horizon",
    "q": "Fed horizontal review. The examiner is looking at your card portfolio.",
    "nodes": {
      "start": {
        "say": "Your card NCO rate was 3.1% in the jump-off quarter. Your first projected quarter is 4.6%, and the scenario moves unemployment by only 0.3 points in Q1. Where does the extra 1.5 points come from?",
        "options": [
          {
            "t": "Compare the fitted jump-off value with the 3.1% actual. A fit near 4.4% means the jump is start-point model error, not scenario response.",
            "score": 2,
            "why": "Right. You separate model error from scenario response. A Q1 break that scenario movement cannot explain is almost always a jump-off problem.",
            "next": "fit"
          },
          {
            "t": "Card losses react quickly to stress, so the jump is the severely adverse scenario starting to bite and a 4.6% first quarter is what the model says.",
            "score": 1,
            "why": "Plausible but untested. Unemployment barely moves in Q1, so scenario bite is unlikely to explain 1.5 points.",
            "next": "fit"
          },
          {
            "t": "The model is calibrated on 2008–2012, so it is conservative by design, and a higher first-quarter rate is what a stress-period model should show.",
            "score": 0,
            "why": "Conservative is not a justification for an unexplained discontinuity. It also does not cover quarter one, where the data is known.",
            "next": "fit"
          }
        ]
      },
      "fit": {
        "say": "Assume the fit is 4.4% against 3.1% actual. You say you will add the 1.3-point residual to every projected quarter. Why is that a problem?",
        "options": [
          {
            "t": "A permanent add-on assumes the miss never reverts. Carry the residual forward and decay it at a rate the model's own error persistence supports.",
            "score": 2,
            "why": "Correct. The residual contains information, but persistence is an empirical question: the decay assumption should be documented and sensitivity-tested."
          },
          {
            "t": "It is conservative, so I would leave the 1.3 points in every quarter; losses above the model's fit are the safer error for a stress test.",
            "score": 1,
            "why": "A constant add-on of 1.3 points on a 3% rate is a 40%+ overlay that the model gives no evidence for. Validators treat unexplained conservatism as a finding.",
            "next": "push"
          },
          {
            "t": "Drop the residual and start at the fitted value; the model is the model, and adjusting it by hand would introduce judgment into a statistical projection.",
            "score": 0,
            "why": "That throws away a known fact. The fitted value is 1.3 points off the actual, and the projection should not begin from a number you know is wrong.",
            "next": "push"
          }
        ]
      },
      "push": {
        "say": "So how big is the residual's half-life in your backtest, and did you check that the same-sign misses occurred at past jump-offs?",
        "options": [
          {
            "t": "I'll estimate residual autocorrelation from the fit, backtest the decayed adjustment over past jump-offs, and report Q1–Q4 loss with and without it.",
            "score": 2,
            "why": "Good. Persistence is estimated, not assumed, and the effect of the adjustment is shown."
          },
          {
            "t": "We haven't measured it. We'd pick a half-life that gives a reasonable Q1–Q4 loss rate and document it as an expert-judgment parameter for governance.",
            "score": 0,
            "why": "Picking the parameter to hit a target is results-driven."
          }
        ]
      }
    },
    "why": "A projection must start from the actual jump-off. The fit-versus-actual gap is a model-error term whose persistence should be estimated, decayed, documented and shown in sensitivity. Neither ignoring it nor adding it forever is defensible.",
    "atWork": "Run a Q0 fit-versus-actual table for every segment each cycle. Anything off by more than your tolerance gets a documented jump-off treatment before results go up."
  },
  {
    "id": "st-014",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-horizon",
    "q": "Your CRE model assumes a static balance sheet: the $10bn book has a 3-year average life, and maturing loans are replaced by new loans so the balance stays at $10bn. Which treatment of the replacement loans is right for severely adverse?",
    "options": [
      {
        "t": "A static balance sheet means there are no new loans: balances run off, so only the existing loans can default and the replacement question never arises.",
        "why": "That is a run-off assumption. Static means balances and mix are held, which requires new originations."
      },
      {
        "t": "They are unseasoned originations; their PD and LGD must reflect stressed underwriting and collateral, not the jump-off book's performance.",
        "ok": true,
        "why": "Correct. Over 9 quarters most of a 3-year book rolls over, so the stressed performance of replacements drives much of the loss."
      },
      {
        "t": "They inherit the jump-off book's segment loss rate, since the segment, product and underwriting policy are unchanged from the book that is rolling off.",
        "why": "This mixes up average and marginal loans. Replacement loans originate into a stressed market at lower collateral values and are not the seasoned survivors in today's book."
      },
      {
        "t": "They carry little loss until they season, so replacements add almost nothing to the 9-quarter loss and run-off is a fair proxy for the static case.",
        "why": "Replacements are not loss-free while they season. Under stressed underwriting and collateral values, early defaults are a real risk inside a 9-quarter horizon."
      }
    ],
    "why": "Static is a balance-sheet assumption, not a credit assumption. The replacement-loan loss rate under stressed underwriting is usually the most material and least validated part of the projection.",
    "atWork": "Split the CRE loss into jump-off book and replacement book in your attribution. If replacements are over a third of loss, they need their own validation evidence."
  },
  {
    "id": "st-015",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-horizon",
    "q": "A $10bn loan book loses 2.5% of average balance per year (illustrative, both years). Static case: balance held at $10bn for two years. Run-off case: balance falls linearly by $2bn a year (10 → 8 → 6). How much more cumulative two-year loss does the static case show, in $m?",
    "answer": 100,
    "tol": 1,
    "unit": "$m",
    "why": "Static: 2 × 10,000 × 2.5% = $500m. Run-off: year 1 average balance 9,000 → $225m; year 2 average 7,000 → $175m; total $400m. Difference = $100m. The gap is purely the balance assumption; the loss rate is the same in both.",
    "atWork": "When someone says the model is conservative, check whether the balance assumption, not the loss rate, creates it. Show the loss under both."
  },
  {
    "id": "st-016",
    "topic": "st",
    "tier": 2,
    "format": "coef",
    "card": "st-loss-chain",
    "q": "A C&I revolver has a $50m limit, 40% drawn, and is downgraded 3 notches in the scenario. Using the model, what is the drawn balance after 4 quarters?",
    "exhibit": {
      "type": "table",
      "head": [
        "Term (dep. var: change in utilization over 4Q, pp of limit)",
        "Coef"
      ],
      "rows": [
        [
          "Intercept",
          "6.0"
        ],
        [
          "Starting utilization (pp of limit)",
          "−0.30"
        ],
        [
          "Notches downgraded",
          "4.0"
        ]
      ]
    },
    "options": [
      {
        "t": "$29.0m",
        "why": "This drops the starting-utilization term: 6 + 12 = 18 pp, giving 58%. The negative coefficient says high initial draws leave less room to draw, so a 40% start damps the move."
      },
      {
        "t": "$21.2m",
        "why": "This reads the 6pp as a 6% relative increase on the $20m already drawn. The dependent variable is in percentage points of limit, not growth in the balance."
      },
      {
        "t": "$20.0m",
        "why": "This is the starting balance. The downgrade and intercept both add to it, and the net effect is +6 points."
      },
      {
        "t": "$23.0m",
        "ok": true,
        "why": "Correct. Δutil = 6.0 − 0.30×40 + 4.0×3 = 6.0 pp, so utilization is 46% of $50m = $23.0m."
      }
    ],
    "why": "Mind the units: pp of limit, not % growth. Net change = 6.0 − 12.0 + 12.0 = +6.0 pp → 46% × $50m = $23.0m. The negative level coefficient is the mean reversion in utilization that a naive CCF misses.",
    "atWork": "Check that stressed utilization stays within 0–100% of the limit across all facilities. If many pin to the cap, your linear form is breaking."
  },
  {
    "id": "st-017",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-loss-chain",
    "q": "Your residential mortgage model drives prepayment from rate incentive alone. Severely adverse has the 10Y yield falling 150bp, so the model projects fast prepayment, shrinking balances and lower dollar losses. What is the main objection?",
    "options": [
      {
        "t": "Lower rates would speed prepayment as modelled, but the real omission is the discount-rate effect, since lower rates raise the PV of future losses.",
        "why": "Discounting is a secondary effect. The first-order problem is eligibility, not valuation."
      },
      {
        "t": "Prepayment is irrelevant to credit loss, since defaulted loans leave the pool regardless of when the performing loans pay off.",
        "why": "Prepayment shapes the exposure that remains to default and the mix of survivors. Run-off removes the good borrowers first, so the remaining pool gets worse."
      },
      {
        "t": "Falling HPI and tight credit cut refinance eligibility, so prepayment slows for the high-LTV borrowers who default and run-off is overstated.",
        "ok": true,
        "why": "Correct. Refinancing requires equity and credit. In stress the borrowers with the rate incentive often cannot use it, and the stuck ones carry the losses, so a rate-only model understates exposure."
      },
      {
        "t": "The model should instead hold prepayment constant at its historical average in stress, so run-off is neither rate-driven nor scenario-driven.",
        "why": "A constant ignores the rate effect and the eligibility effect alike. The fix is to add LTV, credit and HPI to the prepayment drivers."
      }
    ],
    "why": "Prepayment in stress is blocked by negative equity and underwriting, so run-off slows even when rates fall. That keeps balances, and exposure to default, higher than a rate-only model shows.",
    "atWork": "Back-test the prepayment model on 2009–2011 specifically. If it overpredicts runoff there, the stress projection has the same bias."
  },
  {
    "id": "st-018",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-loss-chain",
    "q": "Excerpt from a card PD model's documentation. Tap every line that is a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Segment: prime revolving card, about 14m account-months a quarter, 2008Q1–2024Q4.",
        "12-month PD estimated at account level by logit. Drivers: 4Q change in unemployment, HPI growth, FICO band, utilization.",
        "Scenario PDs are produced by feeding the scenario unemployment rate (level, %) into the 4Q-change term.",
        "Account-level PDs are averaged with equal weight across accounts to get the segment PD used in dollar-loss projections.",
        "Quarterly PD = 1 − (1 − PD₁₂ₘ)^(1/4). the standard conversion for a constant hazard.",
        "Unemployment is the Fed-provided national rate; no further adjustment is made.",
        "Performance: AUC 0.81 on a 2023 holdout (model fit on 2008–2022).",
        "No backtest against 2008–2010; those quarters are in the estimation sample."
      ]
    },
    "flaws": [
      {
        "line": 2,
        "why": "The driver is a 4-quarter change, but the scenario level is fed in. A 9% level is treated as a 9-point rise. Compute the scenario change relative to the trailing path before applying the coefficient."
      },
      {
        "line": 3,
        "why": "Dollar losses need exposure-weighted PDs. Equal weights let many small accounts dominate, and PD often varies with balance. The segment PD must be balance-weighted (EAD-weighted) or loss will be mis-stated."
      },
      {
        "line": 7,
        "why": "Being in sample is not a backtest of stressed behaviour. A 2023 AUC says nothing about stressed calibration. Show predicted versus actual default rates through 2008–2010 (and ideally on a development window that excludes them)."
      }
    ],
    "why": "Level-versus-change mismatches, wrong aggregation weights, and a lack of stress-period calibration are three of the most common reasons segment PD models fail validation. The quarterly conversion and use of the Fed's national variable are standard.",
    "atWork": "In the scoring code, assert that each driver's unit (level, change, lag) matches the estimation sheet before any scenario is run."
  },
  {
    "id": "st-019",
    "topic": "st",
    "tier": 3,
    "format": "chain",
    "card": "st-loss-chain",
    "q": "Model risk committee. You are proposing to replace the segment-level CRE satellite model with a loan-level PD/LGD model.",
    "nodes": {
      "start": {
        "say": "On the same severely adverse scenario, the loan-level model gives 9-quarter CRE losses of $620m versus $950m from the satellite model. Why should I accept the lower number?",
        "options": [
          {
            "t": "Not yet. Run both on the jump-off book, bridge the gap by driver, and see which one reproduces 2009–2012 realised losses.",
            "score": 2,
            "why": "Right. A 35% drop needs a bridge and a stress-period test before it is evidence of better precision.",
            "next": "bridge"
          },
          {
            "t": "The loan-level model uses more information per loan, so it is more accurate, and a lower number reflects that better risk discrimination.",
            "score": 1,
            "why": "More inputs means more precision in the cross-section, not necessarily accuracy in the time-series stress response.",
            "next": "bridge"
          },
          {
            "t": "The satellite model is the one overstating, since segment-level models always run high and loan-level data corrects for that smoothing.",
            "score": 0,
            "why": "That is an assertion with no evidence behind it.",
            "next": "bridge"
          }
        ]
      },
      "bridge": {
        "say": "The bridge shows that the loan-level model's macro sensitivity is almost entirely learned from the 2009–2012 defaults of about 140 loans. The satellite model has the same period. What is your concern?",
        "options": [
          {
            "t": "Few defaults mean the macro sensitivity is weakly identified. Compare its implied elasticity with the satellite model's and test out-of-time.",
            "score": 2,
            "why": "Exactly. Loan characteristics can absorb the macro signal, so the model can look good in cross-section while the unemployment and price sensitivity is weakly identified. Keep the satellite model as benchmark or challenger."
          },
          {
            "t": "None, because the loan-level model is estimated on 20,000 loans, which gives far more statistical power than the satellite's quarterly aggregates.",
            "score": 0,
            "why": "Loan count is not default count. Macro identification is in the time dimension, which has very few independent cycles.",
            "next": "bench"
          },
          {
            "t": "Add more years of data to the loan-level model so the macro response is estimated on a longer sample with more defaults and more cycles.",
            "score": 1,
            "why": "Helpful in principle, but you cannot add a recession that has not happened. The question is what you do with the evidence you have.",
            "next": "bench"
          }
        ]
      },
      "bench": {
        "say": "You have two models that disagree by $330m. Which one goes into the submission, and what happens to the other?",
        "options": [
          {
            "t": "Pick on documented performance and conceptual soundness, keep the other as a benchmark, and show the $330m gap as model uncertainty.",
            "score": 2,
            "why": "Good: a rule decided on evidence, uncertainty disclosed, governed fallback. If it cannot be resolved before submission, the more conservative output plus a documented overlay is the fallback."
          },
          {
            "t": "Average the two to split the difference, which gives a central estimate and avoids having to argue that either model is better.",
            "score": 0,
            "why": "An average has no basis in performance evidence, and it hides the disagreement."
          }
        ]
      }
    },
    "why": "A loan-level model changes cross-sectional discrimination but not the number of independent recessions in your data. Expect to defend macro sensitivity with benchmarking, sensitivity and a stress-period backtest.",
    "atWork": "Whenever you switch model granularity, run the old and new models in parallel for at least one full cycle and publish a bridge by segment."
  },
  {
    "id": "st-020",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-loss-chain",
    "q": "A defaulted CRE loan has EAD $20m. Collateral was appraised at $26m. In the scenario, CRE prices fall 35% by resolution, and disposal costs are 10% of sale price. Ignoring discounting, what is the LGD, in %?",
    "answer": 23.95,
    "tol": 0.3,
    "unit": "%",
    "why": "Stressed value = 26 × (1 − 0.35) = 16.9. Net proceeds = 16.9 × (1 − 0.10) = 15.21. Loss = 20 − 15.21 = 4.79. LGD = 4.79 ÷ 20 = 23.95%. The loan was 77% LTV at default and is 118% LTV after the price shock.",
    "atWork": "Don't model LGD from the original appraisal: always roll collateral forward with the stressed index to the *resolution* date."
  },
  {
    "id": "st-021",
    "topic": "st",
    "tier": 2,
    "format": "coef",
    "card": "st-loss-chain",
    "q": "A first-lien mortgage was originated at 75% LTV. The scenario cuts HPI by 40% peak to trough, with a 24-month foreclosure timeline. Ignoring amortization, what LGD does the model give?",
    "exhibit": {
      "type": "table",
      "head": [
        "Term (dep. var: LGD, %)",
        "Coef"
      ],
      "rows": [
        [
          "Intercept",
          "−8.0"
        ],
        [
          "Current LTV at default (%)",
          "0.45"
        ],
        [
          "Foreclosure timeline (months)",
          "0.30"
        ]
      ]
    },
    "options": [
      {
        "t": "About 46.5%",
        "why": "This computes CLTV as 75 × 1.40 = 105%. A 40% price fall raises LTV by dividing by 0.60, not multiplying by 1.40."
      },
      {
        "t": "About 51.0%",
        "why": "This adds 40 points to LTV (115%). HPI falls act on the value, which sits in the denominator, so the effect on LTV is nonlinear."
      },
      {
        "t": "About 55.5%",
        "ok": true,
        "why": "Correct. CLTV = 75 ÷ (1 − 0.40) = 125%. LGD = −8 + 0.45×125 + 0.30×24 = −8 + 56.25 + 7.2 = 55.45%."
      },
      {
        "t": "About 33.0%",
        "why": "This ignores the HPI shock and uses the origination LTV of 75%, which is exactly the omission of collateral-dependence that stress LGD exists to capture."
      }
    ],
    "why": "Falling prices scale LTV by 1 ÷ (1 − decline): a 40% fall takes 75% LTV to 125%, not 105%. The nonlinearity means severe scenarios move LGD more than linear intuition suggests.",
    "atWork": "Sanity-check any LTV transformation with a quick table: 10%, 20%, 30%, 40% price falls against start LTV. The convexity is easy to miss."
  },
  {
    "id": "st-022",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-loss-chain",
    "q": "CRE LGD model documentation. The portfolio is 40% Manhattan office. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "LGD = f(CRE price index decline from peak, property type, loan age); 1,900 defaulted loans.",
        "Sample includes only workouts fully resolved by 2023Q4; open workouts are excluded.",
        "Cash flows are discounted at the loan's contractual rate.",
        "Each default's LGD uses the price index at its default quarter; median time to resolution is 7 quarters.",
        "Office and retail carry a 6pp add-on versus multifamily.",
        "Disposal costs of 8% of appraised value are held constant across scenarios (sensitivity ±3pp in Appendix C).",
        "Stress prices use the Fed's national CRE index; no regional or property-type adjustment is applied to LGD.",
        "A floor equal to the long-run average LGD is applied in each quarter."
      ]
    },
    "flaws": [
      {
        "line": 1,
        "why": "Resolution bias. Hard, long workouts are still open and are dropped, so surviving cases skew toward quick, low-loss resolutions. Include open workouts at their estimated LGD or adjust for censoring."
      },
      {
        "line": 3,
        "why": "Recovery depends on collateral value at resolution, about 7 quarters after default, not at default. A default in Q8 resolves after the horizon, and the price path should be rolled forward to the resolution date."
      },
      {
        "line": 6,
        "why": "A national index applied to 40% Manhattan office understates concentrated downside: office values can fall far more than the national average in a downturn. Segment-specific or regional price paths are needed."
      }
    ],
    "why": "Three recognised LGD failure modes: censoring, valuation at the wrong date, and index mismatch with the portfolio. Discounting at the contractual rate, property-type add-ons, a held cost haircut with sensitivity and an LGD floor are all standard.",
    "atWork": "Ask the data team how many workouts are open and how much exposure they hold. If it is more than a few percent of defaults, the LGD sample is censored."
  },
  {
    "id": "st-023",
    "topic": "st",
    "tier": 2,
    "format": "chain",
    "card": "st-loss-chain",
    "q": "CRO review of the auto portfolio loss projection.",
    "nodes": {
      "start": {
        "say": "In severely adverse, the used-vehicle price index falls 25%, but your auto LGD rises only 4 points, from 48% to 52%. Does that look right to you?",
        "options": [
          {
            "t": "No. A 25% collateral fall on a near-100% LTV loan should move LGD by much more; I'd check the implied elasticity against past used-car episodes.",
            "score": 2,
            "why": "Right. Check the implied elasticity against the arithmetic of collateral, how the index enters the model, and the 2008–2009 and 2022 used-car moves.",
            "next": "elastic"
          },
          {
            "t": "Recoveries on auto are driven by auction timing and fees rather than the index, so a muted LGD response to used-vehicle prices is plausible.",
            "score": 1,
            "why": "Timing and fees matter, but collateral value is the bulk of recovery. That claim needs data.",
            "next": "elastic"
          },
          {
            "t": "That is what the model says, and it passed validation last year, so the output is consistent with an approved methodology.",
            "score": 0,
            "why": "A previous pass is not an argument about this output. Stressed behaviour must make economic sense each time.",
            "next": "elastic"
          }
        ]
      },
      "elastic": {
        "say": "The model's index coefficient was estimated on 2012–2019, when used-vehicle prices moved less than 10% a year. What is the risk?",
        "options": [
          {
            "t": "The narrow driver range weakly identifies the coefficient and a linear form may miss extremes; extend the sample and test nonlinearity.",
            "score": 2,
            "why": "Good. Extrapolating beyond the sample range is the problem. The response is evidence (longer sample, spline or threshold tests) plus a governed overlay if the elasticity can't be supported."
          },
          {
            "t": "None; the coefficient is statistically significant and the 2012–2019 sample is long enough to trust the estimated elasticity.",
            "score": 0,
            "why": "Significance within the range of the data says nothing about the shape of the response outside it."
          }
        ]
      }
    },
    "why": "Collateral-value shocks should show up in LGD close to one-for-one for high-LTV secured loans. A muted response is an elasticity problem to diagnose through arithmetic, history and sample range, not a feature to defend.",
    "atWork": "Calculate the implied elasticity of LGD to collateral index for every secured segment and include it in the results pack."
  },
  {
    "id": "st-024",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-loss-chain",
    "q": "C&I revolver exposure-at-default model documentation. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "EAD = drawn balance + LEQ × undrawn commitment, both measured 12 months before default.",
        "LEQ = (drawn at default − drawn 12 months earlier) ÷ undrawn 12 months earlier, estimated on 2008–2022 defaults.",
        "Defaults with zero undrawn amount 12 months earlier are excluded because LEQ is undefined.",
        "Draws by performing obligors are not modelled, since only defaulted exposure produces loss.",
        "A single pooled LEQ of 0.52 is applied to all obligors in every scenario, baseline and severely adverse.",
        "Facilities fully drawn at jump-off have EAD equal to the drawn balance.",
        "Undrawn commitments are taken from FR Y-14Q at the jump-off quarter-end.",
        "LEQ is capped at 100% of the undrawn amount."
      ]
    },
    "flaws": [
      {
        "line": 3,
        "why": "Draws by performing borrowers raise exposure for the later defaulters and also raise on-balance-sheet RWA and funding need in the stress. Drawn balances must be projected for all names, not only at the default date."
      },
      {
        "line": 4,
        "why": "LEQ depends on rating and is pro-cyclical, rising in stress as credit access shrinks. A single pooled average held fixed across scenarios means EAD does not respond to the scenario at all."
      }
    ],
    "why": "EAD is where scenario sensitivity gets lost most easily. A defensible approach conditions LEQ on rating and scenario and projects utilisation for the performing book. Excluding zero-undrawn defaults, the cap at 100% and Y-14Q commitment data are standard.",
    "atWork": "Compare modelled drawn balances in severely adverse with the March 2020 utilisation spike. If your model draws less, EAD is understated."
  }
]));
