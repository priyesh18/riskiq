(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.cards.push(...([
  {
    "id": "st-scb",
    "topic": "st",
    "title": "Stress tests and the stress capital buffer (SCB)",
    "slides": [
      {
        "h": "Same scenario, two engines",
        "b": "The Fed runs the **supervisory** stress test on its own models and your data. This is called DFAST. Banks also run **company-run** tests on their own models. The scenario is shared. The models are not, so the answers rarely match."
      },
      {
        "h": "How the SCB is built",
        "b": "The **stress capital buffer (SCB)** is a drop in capital. Take the starting common equity tier 1 (CET1) ratio. Subtract the lowest ratio over 9 quarters. Add four quarters of planned common dividends, as a % of risk-weighted assets (RWA). The buffer is never below 2.5%. The requirement is a 4.5% minimum, plus the SCB, plus any global systemically important bank (GSIB) surcharge."
      },
      {
        "h": "What drives it",
        "b": "Many items move the SCB. These include credit losses, pre-provision net revenue (PPNR), trading losses, RWA growth, accumulated other comprehensive income (AOCI), and the starting ratio. The lowest point counts, not the ending ratio. A low point in quarter 5 still sets the buffer, even if the ratio recovers by quarter 9."
      },
      {
        "h": "Where it bites",
        "b": "The Fed's results set the buffer. Your own models only help you predict it. Gaps between your results and the Fed's are a planning risk. If you fall below the buffer, automatic limits apply to payouts and bonuses."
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
        "b": "Projections run **9 quarters**. They start from the **jump-off** date, the last quarter-end with actual results. Balances, late payments, the allowance for credit losses (ACL) and capital on that date are facts. The model must start from them. A bad start shows up as a sudden jump in quarter 1."
      },
      {
        "h": "Fit versus actual at jump-off",
        "b": "A model rarely fits the last actual number exactly. Starting from the model's fitted value ignores real information. Keeping the gap forever overstates how long it lasts. Most teams carry the gap forward and let it fade. They then document why."
      },
      {
        "h": "Static versus dynamic",
        "b": "A **static** balance sheet keeps balances and mix constant. Repaid loans are replaced by new loans. A **dynamic** one lets loans, deposits and RWA change with the scenario. Either way, replacement loans need their own stressed probability of default (PD) and loss given default (LGD). Do not copy the old book's results."
      },
      {
        "h": "What the horizon hides",
        "b": "Nine quarters cuts off losses on long loans. A capital low in quarter 9 means the fall is not over. State this as a limitation. Do not call the result conservative."
      }
    ]
  },
  {
    "id": "st-loss-chain",
    "topic": "st",
    "title": "Scenario to PD, LGD and EAD",
    "slides": [
      {
        "h": "The translation problem",
        "b": "The scenario gives about 30 economic and market paths. Losses need PD, LGD and exposure at default (EAD) for each segment and quarter. **Satellite models** link loss or default rates to scenario variables. **Loan-level models** use borrower data too. But they have few defaults to learn from."
      },
      {
        "h": "LGD is collateral",
        "b": "Secured LGD mostly depends on the collateral value when it is sold. Subtract sale costs and delay. House prices, commercial property prices and used-car prices drive it. The time between default and sale matters too. A downturn LGD is not an extra add-on. It is the same mechanism at lower values."
      },
      {
        "h": "EAD moves too",
        "b": "Revolving credit lines get drawn as borrowers weaken. The **loan equivalent factor (LEQ)**, also called the credit conversion factor (CCF), is higher in stress. It falls as the rating improves. Modelling draws only at default misses the build-up before default, and the RWA that goes with it."
      },
      {
        "h": "Prepay and extension",
        "b": "In stress, borrowers repay loans more slowly. Negative equity and tight credit block refinancing. Balloon loans, which need a large final payment, extend or default at maturity. Models that use only interest rate gains shrink balances too fast."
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
        "b": "Net interest income (NII) is asset yields minus funding costs, over a rate path. Key inputs are **deposit betas**, which show how much of a policy rate move reaches deposit rates. Also **mix shift**, meaning money moving between non-interest and interest-bearing deposits. And floors on both sides."
      },
      {
        "h": "Betas are not symmetric",
        "b": "A beta from a period of rate rises says little about rate cuts. Deposit rates stick near their floors. So falling rates squeeze NII for banks whose assets reprice fastest. Test betas by cycle and by deposit type."
      },
      {
        "h": "Fees and expenses",
        "b": "Fees follow volumes and markets. Card fees track spending. Mortgage banking income tracks new loans and the value of mortgage servicing rights (MSR). Wealth fees track asset levels. Most expenses are fixed. But credit-linked costs, such as collections, other real estate owned (OREO) and legal fees, rise in stress."
      },
      {
        "h": "Not all losses are credit",
        "b": "Trading and counterparty losses come from the **global market shock**. It hits all at once, at the jump-off date. Operational losses come from frequency and severity models, or from scenario work. These hit capital, but they do not touch the loan model."
      }
    ]
  },
  {
    "id": "st-capital",
    "topic": "st",
    "title": "From losses to CET1 capital",
    "slides": [
      {
        "h": "The numerator",
        "b": "CET1 = starting CET1 + net income − payouts ± AOCI (if it counts) − deductions. Net income = PPNR − provisions − other losses, then tax. Provisions equal **net charge-offs (NCOs) plus the change in ACL**, not NCOs alone."
      },
      {
        "h": "CECL changes the shape",
        "b": "Under the current expected credit loss rule (CECL), the ACL must cover lifetime stressed loss at each quarter-end. So provisions come early. The ACL builds first, then releases as the scenario recovers. NCOs lag behind. Reserve builds also hit capital before charge-offs do."
      },
      {
        "h": "The denominator",
        "b": "RWA changes with loan growth, loan draws, risk-weight changes and defaulted loans. Market risk RWA also changes after the shock. Holding RWA flat is a modelling choice. It has a capital effect, so show it."
      },
      {
        "h": "Tax and AOCI",
        "b": "A pre-tax loss gives a tax benefit only if it can be used. That means carrying the loss back to past taxes, or against future taxable income. Deferred tax assets (DTAs) from net operating loss carryforwards (NOLs) are deducted from CET1. Rate-driven losses on available-for-sale (AFS) securities go through AOCI. This matters only for firms where AOCI counts in capital."
      }
    ]
  },
  {
    "id": "st-governance",
    "topic": "st",
    "title": "Overlays and defending the result",
    "slides": [
      {
        "h": "Overlays are a last resort",
        "b": "An **overlay** is a manual adjustment to model output. It fixes a known limit in the model. It needs a stated cause, a size, an owner, governance approval and a **remediation date**. Without these, validators call it a made-up number."
      },
      {
        "h": "Avoid double counts",
        "b": "Say the scenario already cuts house prices by 30%. An overlay for 'weak collateral' then counts the same fall twice. State what risk the overlay covers that the model does not."
      },
      {
        "h": "Consistency and attribution",
        "b": "One scenario must drive all models. The unemployment path in credit, deposits and fees must match. When results change year to year, split the change using a **waterfall**. The steps are portfolio, scenario, model and method. The order of the steps changes the split."
      },
      {
        "h": "Sensitivity and reverse tests",
        "b": "Sensitivity shows how much a result depends on one driver. A **reverse stress test** starts from failure and works back to its causes. It includes bank-specific shocks that the official scenario does not contain."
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
    "q": "Excerpt from the capital planning team's stress capital buffer (SCB) estimate for the board pack. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "SCB estimate = starting CET1 ratio minus the lowest projected CET1 ratio over 9 quarters, plus four quarters of planned common dividends as a % of RWA.",
        "Starting CET1 ratio (jump-off): 11.8%. Projected path: lowest 8.9% in quarter 6; quarter 9 ending ratio 9.6%.",
        "We therefore measure the decline using the quarter 9 ending ratio: 11.8% − 9.6% = 2.2 points.",
        "Common dividends: $1.2bn a year on RWA of $240bn = 0.5% of RWA.",
        "The dividend add-on is added to the decline. The sum is compared with the 2.5% floor. A sum above the floor needs no change.",
        "Share repurchases are left out of the dividend add-on. Only common dividends count.",
        "Our own company-run models produced these projections, so they set our SCB. Fed results will be reconciled afterwards.",
        "Total CET1 requirement = 4.5% minimum + SCB + any global systemically important bank (GSIB) surcharge."
      ]
    },
    "flaws": [
      {
        "line": 2,
        "why": "The buffer uses the drop to the lowest point, so the 8.9% in quarter 6 applies. 11.8 − 8.9 = 2.9, not 2.2. A recovery by quarter 9 does not shorten the drop the buffer must cover."
      },
      {
        "line": 6,
        "why": "The Fed sets the SCB from its own supervisory model projections. Company-run results are a planning tool. The gap between them and the Fed's is a risk to manage. They never set the requirement."
      }
    ],
    "simple": "The buffer uses the lowest ratio over the 9 quarters, not the ending ratio. Company-run results never set the official buffer. Two lines break these rules.",
    "why": "Corrected SCB: (11.8 − 8.9) + 0.5 = 3.4%. Using the quarter 9 ratio gives 2.2 + 0.5 = 2.7%. That understates the buffer by 70 basis points (bp). Adding the buffer on top of the 4.5% minimum is right. Leaving out share buybacks is right too.",
    "atWork": "Print the whole 9-quarter CET1 path next to the SCB number. Anyone reading only the ending ratio will understate the buffer."
  },
  {
    "id": "st-011",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-scb",
    "q": "Year on year, projected credit losses fall 10% under the Fed's scenario. Yet the stress capital buffer (SCB) rises 60 basis points (bp). The CFO says the model must be wrong. Which explanation is most defensible?",
    "options": [
      {
        "t": "Lower pre-provision net revenue (PPNR), higher RWA, a deeper low point or bigger dividends can outweigh lower credit losses.",
        "ok": true,
        "why": "Correct. The SCB is a capital drop from peak to low, plus a dividend add-on. Credit loss is only one part. Also check PPNR, RWA, trading, AOCI, the starting ratio and dividends."
      },
      {
        "t": "It cannot happen. The SCB depends only on total credit losses. If they fall 10%, the buffer must fall too, so the model has a bug.",
        "why": "This treats the SCB as a loss measure. It is a fall in the capital ratio. Both the top and bottom of that ratio depend on non-credit items too."
      },
      {
        "t": "The 2.5% floor is reset each year. So the 60bp rise mostly comes from recalibrating the floor to the new scenario.",
        "why": "The floor only matters when the calculated drop plus dividends is below 2.5%. It does not move from year to year. A 60bp rise must come from the parts of the calculation."
      },
      {
        "t": "The SCB uses the quarter 9 ending ratio. So NII moves late in the horizon dominate the result, and credit losses barely matter.",
        "why": "The buffer uses the lowest point, not the ending ratio. Credit losses are usually the biggest single part of the drop."
      }
    ],
    "simple": "The buffer is a capital drop, not a loss figure. Lower credit losses can still raise it, if other parts get worse. Explain the rise by breaking the buffer into its parts.",
    "why": "SCB = starting ratio minus lowest ratio, plus dividend add-on. The parts can offset each other. So falling losses say little about the buffer. The answer is a waterfall (a step-by-step bridge) of the SCB, not another loss check.",
    "atWork": "Add an SCB bridge to every quarterly review. Show these steps: starting ratio, credit, PPNR, trading and other, AOCI, RWA and dividends. Do it before the CFO asks."
  },
  {
    "id": "st-012",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-scb",
    "q": "Starting common equity tier 1 (CET1) ratio is 10.6%. The lowest projected ratio over 9 quarters is 7.9% (in quarter 5). The quarter 9 ratio is 8.4%. Four quarters of planned common dividends total $0.72bn. Risk-weighted assets (RWA) are $180bn. What is the stress capital buffer (SCB) estimate, in %?",
    "answer": 3.1,
    "tol": 0.05,
    "unit": "%",
    "simple": "Use the lowest ratio, not the quarter 9 ratio. The drop is 10.6 − 7.9 = 2.7. The dividend add-on is 0.72 ÷ 180 = 0.4. Together they give 3.1%.",
    "why": "The drop is 10.6 − 7.9 = 2.7 points. Use the lowest ratio, not the quarter 9 ratio. The dividend add-on = 0.72 ÷ 180 = 0.4%. SCB = 2.7 + 0.4 = 3.1%, above the 2.5% floor. Using quarter 9 would give 2.2 + 0.4 = 2.6%.",
    "atWork": "Report the SCB estimate and flag the low-point quarter. A shift in low-point timing changes the answer more than a shift in the quarter 9 number."
  },
  {
    "id": "st-013",
    "topic": "st",
    "tier": 3,
    "format": "chain",
    "card": "st-horizon",
    "q": "Fed horizontal review. This is a check across many banks at once. The examiner is looking at your card portfolio.",
    "nodes": {
      "start": {
        "say": "Your card net charge-off (NCO) rate was 3.1% at jump-off. Your first projected quarter is 4.6%. The scenario moves unemployment only 0.3 points in quarter 1. Where does the extra 1.5 points come from?",
        "options": [
          {
            "t": "Compare the model's fitted starting value with the 3.1% actual. A fit near 4.4% means the jump is a starting-point error. It is not a scenario effect.",
            "score": 2,
            "why": "Right. You separate model error from scenario response. A quarter 1 jump that scenario movement cannot explain is almost always a starting-point problem.",
            "next": "fit"
          },
          {
            "t": "Card losses react fast to stress. So the jump is the severely adverse scenario starting to hit. A 4.6% first quarter is what the model says.",
            "score": 1,
            "why": "Plausible but untested. Unemployment barely moves in quarter 1, so the scenario is unlikely to explain 1.5 points.",
            "next": "fit"
          },
          {
            "t": "The model was built on 2008–2012 data, so it is conservative by design. A higher first-quarter rate is what a stress model should show.",
            "score": 0,
            "why": "Conservative is not a reason for an unexplained jump. It also does not cover quarter 1, where the data is already known.",
            "next": "fit"
          }
        ]
      },
      "fit": {
        "say": "Assume the model fits 4.4%, against 3.1% actual. You plan to add the 1.3-point gap (the residual) to every projected quarter. Why is that a problem?",
        "options": [
          {
            "t": "A permanent add-on assumes the miss never fades. Carry the gap forward, and let it fade at a rate the model's own errors support.",
            "score": 2,
            "why": "Correct. The gap holds real information. But how long it lasts is an open question. Document the fade rate and test it with sensitivity checks."
          },
          {
            "t": "It is conservative. I would keep the 1.3 points in every quarter. Losses above the fit are the safer error in a stress test.",
            "score": 1,
            "why": "A constant 1.3-point add-on on a 3% rate is a 40%+ overlay. The model gives no evidence for it. Validators treat unexplained conservatism as a finding.",
            "next": "push"
          },
          {
            "t": "Drop the gap. Start at the fitted value. The model is the model. Adjusting it by hand adds judgment to a statistical projection.",
            "score": 0,
            "why": "That throws away a known fact. The fitted value is 1.3 points off the actual. The projection should not start from a number you know is wrong.",
            "next": "push"
          }
        ]
      },
      "push": {
        "say": "So how long is the gap's half-life in your backtest? Half-life is the time for the gap to shrink by half. Did misses of the same sign happen at past starting points?",
        "options": [
          {
            "t": "I'll measure how persistent the gap is. Then I'll backtest the fading adjustment on past starting points. I'll report quarter 1 to 4 loss with and without it.",
            "score": 2,
            "why": "Good. Persistence is estimated, not assumed, and the effect of the adjustment is shown."
          },
          {
            "t": "We have not measured it. We would pick a half-life that gives a reasonable quarter 1 to 4 loss rate. Then we would document it as an expert judgment.",
            "score": 0,
            "why": "Picking the parameter to hit a target is results-driven."
          }
        ]
      }
    },
    "simple": "A model must start from the real starting numbers. Check the gap at the start. Let it fade over time. Do not ignore it, and do not keep it forever.",
    "why": "A projection must start from the actual jump-off point. The gap between fit and actual is a model error. Measure how long it lasts. Fade it, document it and test it. Ignoring the gap is wrong. Adding it forever is also wrong.",
    "atWork": "Each cycle, compare fitted and actual values at the start point for every segment. Any gap above your tolerance needs a documented fix before results go up."
  },
  {
    "id": "st-014",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-horizon",
    "q": "Your commercial real estate (CRE) model assumes a static balance sheet. The $10bn book has a 3-year average life. Loans that mature are replaced by new loans, so the balance stays at $10bn. Which treatment of the replacement loans is right in the severely adverse scenario?",
    "options": [
      {
        "t": "A static balance sheet means no new loans. Balances run off. Only existing loans can default. So the replacement question never comes up.",
        "why": "That is a run-off assumption. Static means balances and mix are held, which requires new loans."
      },
      {
        "t": "They are new loans with no track record. Their PD and LGD must reflect stressed lending standards and collateral. They cannot copy the old book's results.",
        "ok": true,
        "why": "Correct. Over 9 quarters most of a 3-year book rolls over, so the stressed performance of replacements drives much of the loss."
      },
      {
        "t": "They copy the old book's loss rate. The segment, product and lending policy are unchanged from the book that is rolling off.",
        "why": "This mixes up average and marginal loans. Replacement loans are written into a stressed market, with lower collateral values. They are not the seasoned loans in today's book."
      },
      {
        "t": "New loans carry little loss until they season. So replacements add almost nothing to the 9-quarter loss. Run-off is a fair stand-in for static.",
        "why": "Replacements are not loss-free while they season. Under stressed lending and collateral values, early defaults are a real risk inside 9 quarters."
      }
    ],
    "simple": "If loans are replaced, the new loans need their own stressed risk numbers. Old loans have a track record. New loans do not. Do not copy the old book's results.",
    "why": "Static is a balance-sheet assumption, not a credit one. The loss rate on replacement loans under stress is often the largest and least tested part of the projection.",
    "atWork": "In your loss split, show the old book and the replacement book separately. If replacements cause over a third of the loss, they need their own proof."
  },
  {
    "id": "st-015",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-horizon",
    "q": "A $10bn loan book loses 2.5% of its average balance each year. This is illustrative, for both years. Static case: balance held at $10bn for two years. Run-off case: balance falls by $2bn a year (10 → 8 → 6). How much more total two-year loss does the static case show, in $m?",
    "answer": 100,
    "tol": 1,
    "unit": "$m",
    "simple": "Both cases use the same loss rate. The only difference is the balance. The static case keeps a larger balance, so it shows $100m more loss.",
    "why": "Static: 2 × 10,000 × 2.5% = $500m. Run-off: year 1 average balance is 9,000, so $225m. Year 2 average is 7,000, so $175m. Total $400m. The gap is $100m. It comes only from the balance assumption. The loss rate is the same in both.",
    "atWork": "If someone calls the model conservative, check the balance assumption. Show the loss under both cases."
  },
  {
    "id": "st-016",
    "topic": "st",
    "tier": 2,
    "format": "coef",
    "card": "st-loss-chain",
    "q": "A commercial and industrial (C&I) revolving credit line has a $50m limit. It is 40% drawn. In the scenario, the borrower is downgraded 3 notches. A notch is one step on the credit rating scale. Using the model, what is the drawn balance after 4 quarters?",
    "exhibit": {
      "type": "table",
      "head": [
        "Term (outcome: change in utilization over 4 quarters, in percentage points of limit)",
        "Coef"
      ],
      "rows": [
        [
          "Intercept",
          "6.0"
        ],
        [
          "Starting utilization (percentage points of limit)",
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
        "why": "This leaves out the starting-utilization term. It gives 6 + 12 = 18 points, or 58%. But a high starting draw should slow the move."
      },
      {
        "t": "$21.2m",
        "why": "This reads the 6 points as a 6% rise on the $20m already drawn. But the model measures percentage points of the limit, not balance growth."
      },
      {
        "t": "$20.0m",
        "why": "This is the starting balance: 40% of $50m. But the downgrade and intercept add to it. The net effect is +6 points."
      },
      {
        "t": "$23.0m",
        "ok": true,
        "why": "Correct. The change is 6.0 − 0.30 × 40 + 4.0 × 3 = 6.0 points. So utilization is 46% of $50m, which is $23.0m."
      }
    ],
    "simple": "The model gives the change in points of the limit. Add all three terms. Then find 46% of $50m. That is $23.0m.",
    "why": "Watch the units. The result is points of the limit, not percent growth. Net change = 6.0 − 12.0 + 12.0 = +6.0 points. So 46% × $50m = $23.0m. The negative starting term pulls usage back toward normal levels. A simple credit conversion factor (CCF) misses this.",
    "atWork": "Check that stressed use stays between 0% and 100% of each limit. If many hit the cap, the straight-line form is breaking."
  },
  {
    "id": "st-017",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-loss-chain",
    "q": "Your home mortgage model predicts early repayment from interest rates alone. In the severely adverse scenario, the 10-year Treasury yield falls 150 basis points (bp). So the model predicts fast early repayment. Balances shrink, so dollar losses look lower. What is the main objection?",
    "options": [
      {
        "t": "Lower rates would speed repayment, as modelled. But the real gap is the discount-rate effect. Lower rates raise the present value (PV) of future losses.",
        "why": "Discounting is a secondary effect. The first-order problem is eligibility, not valuation."
      },
      {
        "t": "Repayment does not affect credit loss. Defaulted loans leave the pool no matter when other loans repay.",
        "why": "Prepayment shapes the exposure that remains to default and the mix of survivors. Run-off removes the good borrowers first, so the remaining pool gets worse."
      },
      {
        "t": "Falling house prices (HPI) and tight credit cut refinancing eligibility. So repayment slows for high loan-to-value (LTV) borrowers, who then default. Run-off is overstated.",
        "ok": true,
        "why": "Correct. Refinancing needs equity and good credit. In stress, many borrowers with a rate gain cannot use it. The stuck borrowers carry the losses. So a rate-only model understates exposure."
      },
      {
        "t": "The model should hold prepayment at its historical average in stress. Then run-off is not driven by rates or the scenario.",
        "why": "A constant ignores the rate effect and the eligibility effect alike. The fix is to add LTV, credit and HPI to the prepayment drivers."
      }
    ],
    "simple": "Borrowers need equity and good credit to refinance. In stress, many cannot. A model that uses rates alone shrinks balances too fast and understates exposure.",
    "why": "In stress, negative equity and tighter lending block refinancing. So run-off slows, even when rates fall. Balances and default exposure stay higher than a rate-only model shows.",
    "atWork": "Back-test the prepayment model on 2009 to 2011 specifically. If it predicts too much run-off then, the stress projection has the same bias."
  },
  {
    "id": "st-018",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-loss-chain",
    "q": "Excerpt from a credit card probability of default (PD) model's documentation. Tap every line that is a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Segment: prime revolving credit card, about 14m account-months a quarter, 2008 Q1 to 2024 Q4.",
        "12-month PD estimated per account, using a logit model. Drivers: 4-quarter change in unemployment, house price growth (HPI), FICO score band, and credit use (utilization).",
        "Scenario PDs are made by putting the scenario unemployment rate (a level, in %) into the 4-quarter change term.",
        "Account PDs are averaged with equal weight to get the segment PD. That PD is used for dollar-loss projections.",
        "Quarterly PD = 1 − (1 − PD₁₂ₘ)^(1/4). This is the standard conversion for a constant hazard.",
        "Unemployment is the national rate from the Fed. No further adjustment is made.",
        "Performance: area under the curve (AUC) of 0.81 on a 2023 holdout sample. The model was fit on 2008 to 2022.",
        "No backtest against 2008 to 2010. Those quarters are in the sample used to fit the model."
      ]
    },
    "flaws": [
      {
        "line": 2,
        "why": "The driver is a 4-quarter change. But the scenario level goes in instead. So a 9% level is read as a 9-point rise. Work out the change against the recent path first, then apply the coefficient."
      },
      {
        "line": 3,
        "why": "Dollar losses need PDs weighted by exposure. Equal weights let many small accounts dominate, and PD often varies with balance. So weight by exposure at default (EAD), or the loss will be wrong."
      },
      {
        "line": 7,
        "why": "Fitting on a sample is not a test of stress behaviour. A 2023 AUC says nothing about stress. Show predicted and actual default rates for 2008 to 2010. Ideally, use a development window that leaves those years out."
      }
    ],
    "simple": "Three lines are wrong. A scenario level is used as a change. Accounts are weighted equally, not by exposure. And the 2008 to 2010 stress period is never tested.",
    "why": "Three common reasons segment PD models fail validation: a level used where a change belongs, wrong weights, and no check in stress periods. The quarterly conversion and the Fed's national rate are standard.",
    "atWork": "In the scoring code, check that each driver's form (level, change or lag) matches the estimation sheet. Do this before any scenario runs."
  },
  {
    "id": "st-019",
    "topic": "st",
    "tier": 3,
    "format": "chain",
    "card": "st-loss-chain",
    "q": "Model risk committee. You propose replacing the segment-level CRE satellite model with a loan-level model of probability of default (PD) and loss given default (LGD).",
    "nodes": {
      "start": {
        "say": "In the same severely adverse scenario, the loan-level model gives 9-quarter CRE losses of $620m. The satellite model gives $950m. Why should I accept the lower number?",
        "options": [
          {
            "t": "Not yet. Run both models on the jump-off book. Explain the gap driver by driver. Then see which one matches 2009 to 2012 actual losses.",
            "score": 2,
            "why": "Right. A 35% drop needs a bridge and a stress-period test. Only then is it evidence of better precision.",
            "next": "bridge"
          },
          {
            "t": "The loan-level model uses more information per loan. So it is more accurate. The lower number shows better risk ranking.",
            "score": 1,
            "why": "More inputs give finer detail across loans. That does not prove the model reacts correctly to stress over time.",
            "next": "bridge"
          },
          {
            "t": "The satellite model must be the one overstating. Segment models always run high. Loan data fixes that smoothing.",
            "score": 0,
            "why": "That is an assertion with no evidence behind it.",
            "next": "bridge"
          }
        ]
      },
      "bridge": {
        "say": "The bridge shows the loan-level model learns its economic sensitivity almost only from about 140 loans that defaulted in 2009 to 2012. The satellite model uses the same period. What is your concern?",
        "options": [
          {
            "t": "Few defaults mean the economic sensitivity is weakly measured. Compare its elasticity with the satellite's. Then test on other years.",
            "score": 2,
            "why": "Exactly. Loan traits can absorb the economic signal. So the model can look good across loans, while its unemployment and price response is weakly measured. Keep the satellite model as a benchmark, a rival to compare against."
          },
          {
            "t": "None. The loan-level model uses 20,000 loans. That gives far more statistical power than the satellite's quarterly totals.",
            "score": 0,
            "why": "Loan count is not default count. Economic effects are learned over time, and there are very few separate cycles.",
            "next": "bench"
          },
          {
            "t": "Add more years of data to the loan-level model. Then the economic response is learned from more defaults and more cycles.",
            "score": 1,
            "why": "Helpful in principle, but you cannot add a recession that has not happened. The question is what you do with the evidence you have.",
            "next": "bench"
          }
        ]
      },
      "bench": {
        "say": "The two models disagree by $330m. Which one goes into the submission? What happens to the other?",
        "options": [
          {
            "t": "Pick the model with better documented results and sound logic. Keep the other as a benchmark. Show the $330m gap as model uncertainty.",
            "score": 2,
            "why": "Good. The rule rests on evidence, uncertainty is shown, and there is a governed fallback. If this cannot be settled before submission, use the more conservative output. Add a documented overlay."
          },
          {
            "t": "Average the two models. That gives a middle estimate. It also avoids arguing about which model is better, which is convenient.",
            "score": 0,
            "why": "An average has no basis in performance evidence, and it hides the disagreement."
          }
        ]
      }
    },
    "simple": "A loan-level model ranks loans better. It does not learn stress behaviour from more recessions. Check it against past crises before you trust a lower loss number.",
    "why": "A loan-level model changes how well loans are ranked. It does not add independent recessions to your data. Expect to defend the economic sensitivity with benchmarks, sensitivity tests and a stress-period backtest.",
    "atWork": "When you change model detail, run old and new models side by side for at least one full cycle. Publish a bridge by segment."
  },
  {
    "id": "st-020",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-loss-chain",
    "q": "A defaulted CRE loan has exposure at default (EAD) of $20m. The collateral was appraised at $26m. In the scenario, CRE prices fall 35% by the time the property is sold. Selling costs are 10% of the sale price. Ignore discounting. What is the loss given default (LGD), in %?",
    "answer": 23.95,
    "tol": 0.3,
    "unit": "%",
    "simple": "Find the sale price after the fall, then take off selling costs. The loss is what is left unpaid. Divide that loss by the $20m owed. The result is 23.95%.",
    "why": "Stressed value = 26 × (1 − 0.35) = 16.9. Net proceeds = 16.9 × (1 − 0.10) = 15.21. Loss = 20 − 15.21 = 4.79. LGD = 4.79 ÷ 20 = 23.95%. The loan was 77% loan-to-value (LTV) at default. After the price shock it is 118%.",
    "atWork": "Do not base LGD on the original appraisal. Move the collateral value forward, using the stressed price index, to the date of sale."
  },
  {
    "id": "st-021",
    "topic": "st",
    "tier": 2,
    "format": "coef",
    "card": "st-loss-chain",
    "q": "A first-lien mortgage (the first claim on the home) was made at 75% loan-to-value (LTV). The scenario cuts house prices (HPI) by 40% from peak to trough. Foreclosure takes 24 months. Ignore loan repayments. What loss given default (LGD) does the model give?",
    "exhibit": {
      "type": "table",
      "head": [
        "Term (outcome: LGD, in %)",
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
        "why": "This works out the combined LTV as 75 × 1.40 = 105%. But a 40% price fall raises LTV by dividing by 0.60. It does not multiply by 1.40."
      },
      {
        "t": "About 51.0%",
        "why": "This adds 40 points to LTV, giving 115%. But house price falls act on the value, which sits in the denominator. So the effect on LTV is not a straight line."
      },
      {
        "t": "About 55.5%",
        "ok": true,
        "why": "Correct. Current LTV = 75 ÷ (1 − 0.40) = 125%. LGD = −8 + 0.45 × 125 + 0.30 × 24 = −8 + 56.25 + 7.2 = 55.45%."
      },
      {
        "t": "About 33.0%",
        "why": "This ignores the house price fall. It uses the original 75% LTV. That is the mistake stress LGD is built to avoid."
      }
    ],
    "simple": "Prices fall, so the loan becomes a bigger share of the home's value. 75% LTV becomes 125%. The model then gives an LGD of about 55.5%.",
    "why": "Falling prices scale LTV by 1 ÷ (1 − fall). A 40% fall takes 75% LTV to 125%, not 105%. So severe scenarios move LGD more than a straight-line guess suggests.",
    "atWork": "Check any LTV change with a quick table. Use price falls of 10%, 20%, 30% and 40%, against the starting LTV. The curve bends sharply, and it is easy to miss."
  },
  {
    "id": "st-022",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-loss-chain",
    "q": "Commercial real estate (CRE) loss given default (LGD) model documentation. The portfolio is 40% Manhattan office. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "LGD = a function of the CRE price fall from peak, property type and loan age. Data: 1,900 defaulted loans.",
        "The sample includes only workouts (recovery cases) fully resolved by 2023 Q4. Open workouts are left out.",
        "Cash flows are discounted at the loan's contract interest rate.",
        "Each default's LGD uses the price index at its default quarter. The median time to resolution is 7 quarters.",
        "Office and retail get a 6 percentage point add-on, compared with multifamily housing.",
        "Selling costs of 8% of appraised value stay the same in every scenario. Sensitivity of ±3 points is in Appendix C.",
        "Stress prices use the Fed's national CRE price index. No regional or property-type adjustment is made to LGD.",
        "A floor equal to the long-run average LGD is applied in each quarter."
      ]
    },
    "flaws": [
      {
        "line": 1,
        "why": "Resolution bias. Hard, slow workouts are still open, and they get dropped. The rest skew toward quick, low-loss cases. Include open workouts at an estimated LGD, or adjust for the missing cases."
      },
      {
        "line": 3,
        "why": "Recovery depends on collateral value at resolution, about 7 quarters after default. It does not depend on value at default. A default in quarter 8 resolves after the horizon. Roll the price path forward to the resolution date."
      },
      {
        "line": 6,
        "why": "A national index applied to 40% Manhattan office understates the downside. Office values can fall much more than the national average in a downturn. Use regional or segment price paths."
      }
    ],
    "simple": "Three of these lines have real problems. Open workouts are left out. Collateral is valued at default, not at sale. The national price index does not fit a Manhattan office book.",
    "why": "Three common LGD failure modes: leaving out open cases, valuing at the wrong date, and using an index that does not fit the portfolio. Discounting at the contract rate, property add-ons, a fixed cost haircut with sensitivity tests, and an LGD floor are all standard.",
    "atWork": "Ask the data team how many workouts are still open, and how much exposure they hold. If that is more than a few percent of defaults, the LGD sample is incomplete."
  },
  {
    "id": "st-023",
    "topic": "st",
    "tier": 2,
    "format": "chain",
    "card": "st-loss-chain",
    "q": "Chief risk officer (CRO) review of the auto loan loss projection.",
    "nodes": {
      "start": {
        "say": "In the severely adverse scenario, the used-car price index falls 25%. But auto loss given default (LGD) rises only 4 points, from 48% to 52%. Does that look right?",
        "options": [
          {
            "t": "No. A 25% collateral fall on a near-100% LTV loan should move LGD far more. I would check the implied elasticity against past used-car moves.",
            "score": 2,
            "why": "Right. Check the implied elasticity against the arithmetic of collateral, how the index enters the model, and the 2008–2009 and 2022 used-car moves.",
            "next": "elastic"
          },
          {
            "t": "Auto recoveries depend mostly on auction timing and fees, not on the price index. So a small LGD response could be plausible.",
            "score": 1,
            "why": "Timing and fees matter, but collateral value is the bulk of recovery. That claim needs data.",
            "next": "elastic"
          },
          {
            "t": "That is what the model says. It passed validation last year. So the output fits an approved method, and no one has objected.",
            "score": 0,
            "why": "A previous pass is not an argument about this output. Stressed behaviour must make economic sense each time.",
            "next": "elastic"
          }
        ]
      },
      "elastic": {
        "say": "The model's price coefficient was estimated on 2012 to 2019. Used-car prices moved less than 10% a year then. What is the risk?",
        "options": [
          {
            "t": "The narrow range of past moves makes the coefficient weak. A straight line may miss extreme moves. Extend the sample and test for curves.",
            "score": 2,
            "why": "Good. Going beyond the sample range is the problem. The fix is more evidence, such as a longer sample or curve tests. Add a governed overlay if the elasticity cannot be supported."
          },
          {
            "t": "None. The coefficient is statistically significant. And 2012 to 2019 is long enough to trust the estimate for any future move.",
            "score": 0,
            "why": "Significance within the range of the data says nothing about the shape of the response outside it."
          }
        ]
      }
    },
    "simple": "For high-LTV loans, a fall in collateral value should move LGD about as much. A small move is a warning. Check the arithmetic and past episodes before accepting it.",
    "why": "For high-LTV secured loans, a collateral shock should move LGD almost one for one. A small response is a problem to diagnose. Check the arithmetic, the history and the sample range. Do not defend it.",
    "atWork": "Calculate the implied elasticity (how much LGD moves per 1% change in the collateral index) for every secured segment. Put it in the results pack."
  },
  {
    "id": "st-024",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-loss-chain",
    "q": "Commercial and industrial (C&I) revolver exposure-at-default (EAD) model documentation. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "EAD = drawn balance + LEQ × undrawn commitment, both measured 12 months before default.",
        "LEQ = (drawn at default − drawn 12 months earlier) ÷ undrawn 12 months earlier. Estimated on 2008 to 2022 defaults.",
        "Defaults with zero undrawn amount 12 months earlier are left out. LEQ cannot be calculated for them.",
        "Draws by performing borrowers are not modelled. Only defaulted exposure produces loss.",
        "One pooled LEQ of 0.52 is used for all borrowers, in every scenario, baseline and severely adverse.",
        "Facilities fully drawn at the jump-off date have EAD equal to the drawn balance.",
        "Undrawn commitments come from the FR Y-14Q regulatory report at the jump-off quarter-end.",
        "LEQ is capped at 100% of the undrawn amount."
      ]
    },
    "flaws": [
      {
        "line": 3,
        "why": "Draws by performing borrowers raise exposure for later defaulters. They also raise balance-sheet RWA and funding needs in stress. Project drawn balances for all borrowers, not only at default."
      },
      {
        "line": 4,
        "why": "LEQ depends on credit rating. It rises in stress, as credit access shrinks. A single fixed average means EAD does not respond to the scenario at all."
      }
    ],
    "simple": "Two lines have problems. Draws by performing borrowers are ignored. One fixed LEQ ignores the scenario. In stress, borrowers draw more, so exposure rises.",
    "why": "EAD is where scenario effects are most easily lost. A sound approach ties LEQ to rating and scenario. It also projects use of credit lines for the performing book. Leaving out zero-undrawn defaults, the 100% cap and Y-14Q commitment data are all standard.",
    "atWork": "Compare modelled drawn balances in the severely adverse scenario with the March 2020 spike in credit line use. If your model draws less, EAD is understated."
  }
]));
