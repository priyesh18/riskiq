(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(...([
  {
    "id": "st-025",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-ppnr",
    "q": "The severely adverse scenario has the policy rate falling 250 basis points (bp) to near zero. Your net interest income (NII) model uses an interest-bearing deposit beta of 0.45. A beta shows how much deposit rates move with the policy rate. The beta was estimated on the last hiking cycle, but the model uses it for cuts too. For an asset-sensitive bank, which statement is right?",
    "options": [
      {
        "t": "The beta reflects the bank's deposit business. So a hiking-cycle estimate applies equally to cuts. The model is fine as built.",
        "why": "Betas depend on the cycle, competition and the level of rates. A hiking-cycle estimate is one regime and tells you little about cuts."
      },
      {
        "t": "Falling rates always help a bank. Funding costs fall faster than asset yields. So NII rises, even for an asset-sensitive bank.",
        "why": "That is true only for liability-sensitive balance sheets. A bank with floating-rate loans and sticky deposits loses margin when rates fall."
      },
      {
        "t": "Deposit costs fall by less than 0.45 times the cut, because rates sit near their floors. So NII is squeezed more than the model shows.",
        "ok": true,
        "why": "Correct. Cut betas run below hike betas, and floors bind near zero. Floating assets reprice fully while funding cost sticks, so the model overstates NII."
      },
      {
        "t": "Using a beta above the true cut beta is conservative. It assumes more repricing. So no change is required.",
        "why": "A higher cut beta means more cost relief and higher NII. So it is aggressive in this scenario, not conservative."
      }
    ],
    "simple": "Deposit rates move less when rates are cut, because they hit their floors. So the model gives too much deposit relief. NII is overstated, not conservative.",
    "why": "One beta for both directions assumes that rate cuts and rate rises work the same way. In a falling-rate scenario, the true cut beta is likely lower. The model then gives too much funding-cost relief. So it overstates NII.",
    "atWork": "Estimate betas separately for hikes and cuts, and for each deposit type. Show NII sensitivity to a shift of ±0.1 in the beta."
  },
  {
    "id": "st-026",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-ppnr",
    "q": "Net interest income (NII) model documentation for the severely adverse run. The policy rate falls 250 basis points (bp), then partly recovers. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Monthly repricing-gap NII model, by product. The balance sheet is static: runoff is replaced at scenario rates.",
        "Interest-bearing deposit beta of 0.45 (standard error 0.03). Estimated on 2022 Q1 to 2023 Q4, a +525bp hiking cycle.",
        "The same beta is used for rate cuts in the scenario, as for rate rises.",
        "Non-interest-bearing deposits stay at the jump-off share of 27%. It was 41% earlier in the sample. Results are shown for a 22% to 32% range.",
        "Floating-rate loans reprice to SOFR (a benchmark rate) with a one-month lag. Fixed-rate loans reprice only at runoff.",
        "Prepayment speeds on mortgage and securities pools respond to the scenario's rate path.",
        "The policy rate has a floor near zero. Negative rates are not modelled.",
        "$8bn of receive-fixed swaps run to contract maturity. Hedge effectiveness is assumed at 100%."
      ]
    },
    "flaws": [
      {
        "line": 1,
        "why": "One hiking cycle is one regime. So a tight standard error understates the real uncertainty. Betas vary by cycle, rate level and competition. Compare with earlier cycles and show sensitivity."
      },
      {
        "line": 2,
        "why": "Cut betas are usually lower than hike betas. Deposit rates stick near their floors. Using the hike beta for cuts cuts funding costs too much. So NII is overstated."
      }
    ],
    "simple": "Two lines are wrong. One rate-rise period is used as if it covers every case. The same beta is then used for rate cuts, which is wrong.",
    "why": "Deposit behaviour is often the weakest link in NII models. This model has one regime and one beta for both directions. The other choices shown are normal: repricing lag, prepayment, the rate floor, mix ranges and contract swap run-off.",
    "atWork": "Ask for an NII bridge by driver: asset repricing, deposit beta, mix and hedges. If deposit lines explain over half the stress change, challenge them first."
  },
  {
    "id": "st-027",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-ppnr",
    "q": "$40bn of floating-rate loans reprice fully and at once to the policy rate. $50bn of interest-bearing deposits reprice with a cut beta of 0.25. The policy rate falls 200 basis points (bp). Ignore everything else. What is the annual change in net interest income (NII), in $m?",
    "answer": -550,
    "tol": 5,
    "unit": "$m",
    "simple": "Loan income falls by $800m. Deposit costs fall by only $250m. The net change is minus $550m a year.",
    "why": "Asset income falls 40,000 × 2.00% = $800m. Deposit cost falls 50,000 × 0.25 × 2.00% = $250m. Net change = −800 + 250 = −$550m a year. With a hike beta of 0.45, the deposit offset would be $450m and NII would fall only $350m.",
    "atWork": "Run this rough check before you look at model output. If the model's NII change differs by more than 2 times, find out why."
  },
  {
    "id": "st-028",
    "topic": "st",
    "tier": 2,
    "format": "chain",
    "card": "st-ppnr",
    "q": "Chief financial officer (CFO) pre-read of the severely adverse pre-provision net revenue (PPNR) result.",
    "nodes": {
      "start": {
        "say": "Our PPNR falls only 12% from baseline over 9 quarters. Peers' median fall is about 25%. I want to tell the board we are better placed. Can I?",
        "options": [
          {
            "t": "Not yet. Split the gap into NII, fees and expenses. Test each part against our history and peer disclosures first.",
            "score": 2,
            "why": "Right. You turn a headline into a driver bridge and test it against 2008–2010, 2020 and peer evidence before claiming relative strength.",
            "next": "bridge"
          },
          {
            "t": "Yes. Our balance sheet is more asset-sensitive, and our deposit base is stable. So a smaller PPNR fall is expected.",
            "score": 1,
            "why": "Possible, but you are asserting a business-mix story without showing the numbers.",
            "next": "bridge"
          },
          {
            "t": "Yes. The model passed validation last cycle. So the number is sound, and the gap to peers shows our stronger franchise.",
            "score": 0,
            "why": "Validation says the process is sound. It does not say the number is better than peers'.",
            "next": "bridge"
          }
        ]
      },
      "bridge": {
        "say": "The bridge shows NII down 4%, fees down 9%, and expenses flat in dollars. Peers show expenses falling with revenue. What do you say?",
        "options": [
          {
            "t": "Flat expenses in a revenue shock is the weakest part. Split fixed from variable cost. Then re-run PPNR with expenses flexed.",
            "score": 2,
            "why": "Good. You find the assumption that drives the gap and test it: check what cost actions are already in the run-rate, and note that credit-linked costs should rise in stress."
          },
          {
            "t": "Expenses are mostly fixed. So flat is conservative. Peers' falling expenses likely include cost actions we should not assume.",
            "score": 0,
            "why": "Flat is not conservative if variable cost and credit-linked costs move the opposite way. Conservative would be rising costs with no mitigation."
          },
          {
            "t": "Add a management action that cuts costs 8%. Then our expense path matches the peers', and our PPNR is directly comparable.",
            "score": 1,
            "why": "That moves your number toward theirs for the wrong reason and creates an unsupported action."
          }
        ]
      }
    },
    "simple": "A PPNR gap to peers is about drivers, not a verdict. Show a bridge by line. Test each line against past stress. Say clearly which assumptions are judgment.",
    "why": "A PPNR gap to peers is a question about drivers, not a verdict. Show a bridge by line. Use evidence from past stress. Say clearly which assumptions are judgment.",
    "atWork": "Keep a PPNR peer table from public filings. It should show NII, fee and expense changes. Compare it with your own before submission."
  },
  {
    "id": "st-029",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-ppnr",
    "q": "In an internal rate-up stress, the policy rate rises 300 basis points (bp) over four quarters. Your model holds the deposit mix at the jump-off level. That is 28% non-interest-bearing and 72% interest-bearing. What is the most likely consequence?",
    "options": [
      {
        "t": "NII is understated. Holding the mix keeps cheap non-interest-bearing deposits. That seems conservative for a rate-up test.",
        "why": "Keeping cheap deposits lowers modelled funding cost, which raises NII. That is aggressive, not conservative."
      },
      {
        "t": "There is no effect. The beta already captures all repricing behaviour. That includes any change in how depositors split between pools.",
        "why": "Beta applies to the interest-bearing pool. Migration between pools changes the average cost without any change in the beta."
      },
      {
        "t": "NII is overstated. As rates rise, depositors move out of non-interest-bearing accounts. So funding cost rises more than beta alone implies.",
        "ok": true,
        "why": "Correct. Mix shift is a separate channel from the beta, and in the 2022–2023 cycle the non-interest-bearing share fell sharply."
      },
      {
        "t": "Only the liquidity position changes. Moving between deposit types changes the funding mix. But it does not change the interest cost the model computes.",
        "why": "Mix shift directly changes funding cost and therefore NII. Liquidity effects are separate."
      }
    ],
    "simple": "As rates rise, customers move money to interest-paying accounts. That raises the bank's funding cost. A fixed mix misses this, so NII is overstated.",
    "why": "Deposit cost = beta on the interest-bearing pool × pool share, plus the cost of money moving into that pool. A fixed mix captures only the first part.",
    "atWork": "Test the deposit-mix model against 2022 to 2023. If it cannot repeat the shift seen then, add a mix equation or a documented overlay."
  },
  {
    "id": "st-030",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-ppnr",
    "q": "Fee income and expense assumptions in a pre-provision net revenue (PPNR) model memo. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Interchange = revenue per transaction × projected card spend. Spend tracks real personal consumption.",
        "Wealth fees = assets under management (AUM) × 62bp. AUM falls one for one with the scenario equity index. But 45% of AUM is fixed income and cash.",
        "Overdraft and non-sufficient-funds (NSF) fees are projected from deposit balances and account counts.",
        "78% of non-interest expense is fixed in dollars. The rest varies with revenue.",
        "Credit-related expense (collections, other real estate owned (OREO), legal) is held at the jump-off dollar amount, as part of fixed cost.",
        "No cost actions are assumed beyond those already in the approved run-rate.",
        "Merger integration expense of $90m is included in quarters 1 and 2, as scheduled.",
        "Fee decline of 7%, versus a peer median of 11%, is supported by the fee-line split in Appendix D."
      ]
    },
    "flaws": [
      {
        "line": 1,
        "why": "Applying the equity index to all AUM overstates the fall. 45% is fixed income and cash. It also ignores net outflows and bond moves. Use the asset mix, with its own scenario drivers."
      },
      {
        "line": 4,
        "why": "Credit-linked expenses rise sharply in stress, as late payments and foreclosures grow. Holding them flat understates costs. It also conflicts with the credit loss projections in the same scenario."
      }
    ],
    "simple": "Two lines are wrong. AUM is cut by the full equity fall, but bonds and cash do not fall that way. Credit-linked costs are also held flat, though they rise in stress.",
    "why": "Fee and expense lines look small, but they add up. A wrong driver or a flat expense can move PPNR by several hundred million for a large bank. Fixed and variable splits, no unapproved cost actions, and scheduled one-offs are right.",
    "atWork": "Link credit-related expense to the delinquency and foreclosure projections from the same run. Reconcile the two in the results pack."
  },
  {
    "id": "st-031",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-ppnr",
    "q": "Your mortgage banking income line is loan originations × gain-on-sale margin. It is driven by the scenario's 30-year mortgage rate, which falls 180 basis points (bp). Servicing is held at the jump-off run-rate. What is the main omission?",
    "options": [
      {
        "t": "The mortgage servicing rights (MSR) fair-value change, and the hedge result. Lower rates speed up repayment. That cuts MSR value and offsets much of the origination gain.",
        "ok": true,
        "why": "Correct. Mortgage banking in a falling-rate scenario is a package: higher volume, lower MSR value and hedge profit and loss. Showing only the origination uplift overstates fee income."
      },
      {
        "t": "Nothing is missing. Falling rates lift refinance volume and gain-on-sale income. Holding servicing at run-rate is conservative. So the projection is fine.",
        "why": "That counts only the volume gain. It ignores the servicing-asset write-down that comes with the same rate move."
      },
      {
        "t": "Gain-on-sale margins should be set to zero in stress. Margin squeeze in a downturn wipes out the origination gain entirely.",
        "why": "Margins compress in stress, but zero is not supported by data. The point is the missing MSR and hedge, not the margin level."
      },
      {
        "t": "Origination volumes should be driven by unemployment, not rates. Credit conditions, not the refinance incentive, drive volume in stress.",
        "why": "Both matter: rates drive refinance demand and credit conditions limit eligibility. Replacing one driver by the other does not address the missing MSR line."
      }
    ],
    "simple": "Falling rates bring more mortgages, but they also lower the value of servicing rights. That MSR loss offsets much of the gain. A model that shows only the gain overstates fees.",
    "why": "A falling-rate scenario helps new loans but hurts the servicing asset. The net result depends on hedges, which may leak in stress. A fee model that covers only half is biased.",
    "atWork": "Add MSR valuation and hedge profit and loss to the PPNR attribution. Show it as a separate bar from origination income."
  },
  {
    "id": "st-032",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-ppnr",
    "q": "In the stress projection, operational risk losses come from bank-specific events. These include lawsuits, fraud and processing errors. Your loss data have no solid link to gross domestic product (GDP) or unemployment. What is the best approach?",
    "options": [
      {
        "t": "Regress operational losses on unemployment, then project from the scenario. That way the loss path follows the same economic drivers as everything else.",
        "why": "Weak relationships are spurious and produce unstable, unexplained paths. Significance on a short sample is not a mechanism."
      },
      {
        "t": "Set operational losses to zero in stress. They are not driven by the economy. Including them would only add noise unrelated to the scenario.",
        "why": "That treats an uncorrelated risk as an absent one. Legal and fraud losses still hit capital in the same quarters."
      },
      {
        "t": "Apply the single worst historical year of losses to every quarter of the horizon. That gives a clear, severe number that is easy to defend.",
        "why": "Nine copies of the worst year assume the worst event repeats every year, which has no basis in the data."
      },
      {
        "t": "Model how often losses happen and how big they are, using internal and external data. Add a legal allowance for rare losses. Link to the economy only with evidence.",
        "ok": true,
        "why": "Correct. Operational risk is a spread of event losses. Stress adds severity and frequency where there are known mechanisms (credit-related fraud, say), and uses scenario-based tails for rare events."
      }
    ],
    "simple": "Operational losses are usually not driven by the economy. Model how often events happen and how large they are. Add scenario tails for rare events.",
    "why": "Operational risk in stress is mostly about large, rare losses, handled with scenarios. Regressions on economic variables rarely pass review. Specific links, such as card fraud or mortgage lawsuits, can be justified.",
    "atWork": "Document each operational risk scenario with its evidence. Use outside events, internal near-misses and the legal pipeline. Show the loss percentile used."
  },
  {
    "id": "st-033",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-ppnr",
    "q": "Global market shock: the equity index falls 35% at once. Your book is long $3.0bn of equities with a beta of 1.2. Beta is how much a holding moves with the index. You are short $1.8bn of index futures, with a beta of 1. What is the net trading loss, in $m?",
    "answer": 630,
    "tol": 5,
    "unit": "$m",
    "simple": "The equity book loses $1,260m. The short futures gain $630m. The net loss is $630m, because the hedge covers only half the loss.",
    "why": "Long book falls 1.2 × 35% = 42%, a loss of 3,000 × 0.42 = $1,260m. Short futures gain 1,800 × 0.35 = $630m. Net loss = 1,260 − 630 = $630m. The hedge covers only half the loss. It is sized on face value, not beta-adjusted exposure. That exposure would need $3.6bn of futures.",
    "atWork": "Check hedge ratios in the shock against beta-adjusted exposure. Ask whether the hedge still tracks the holding, and can still be traded, at shock levels."
  },
  {
    "id": "st-034",
    "topic": "st",
    "tier": 3,
    "format": "chain",
    "card": "st-ppnr",
    "q": "Fed examiner on the counterparty default part of the global market shock. A counterparty is a bank or firm you trade with.",
    "nodes": {
      "start": {
        "say": "You picked the counterparty with the largest current net exposure as the default scenario. Why that one?",
        "options": [
          {
            "t": "That was the simple choice, so I will revise it. I will rank counterparties by stressed loss, not by today's exposure.",
            "score": 2,
            "why": "Right. Rank on exposure after the shock, collateral, the margin period of risk, recovery, and wrong-way risk. A counterparty with modest exposure today, but heavy wrong-way risk, can be worse.",
            "next": "wwr"
          },
          {
            "t": "The largest exposure gives the largest loss. So it is the worst case by design. Ranking by today's net exposure is conservative.",
            "score": 1,
            "why": "Only if exposure is static and uncollateralised. Under shock, exposure and collateral change, and wrong-way risk rises.",
            "next": "wwr"
          },
          {
            "t": "We followed the instructions and did not look at alternatives. The shock is specified, and we applied it as written.",
            "score": 0,
            "why": "Following instructions is necessary, but you still need to be able to show that the chosen name is the most severe for your book.",
            "next": "wwr"
          }
        ]
      },
      "wwr": {
        "say": "Your second-largest counterparty is a commodity dealer. It has a large derivative position with no collateral. The shock includes a commodity price collapse. Did the selection capture that?",
        "options": [
          {
            "t": "No, that is wrong-way risk. I would rerun the ranking using stressed exposure and credit quality together.",
            "score": 2,
            "why": "Good. You identify the link between the shock and counterparty credit, rerun the selection, and show the loss if that counterparty were the default."
          },
          {
            "t": "Our models already include a standard credit valuation adjustment (CVA). So wrong-way effects are priced in and covered by the selection.",
            "score": 0,
            "why": "A CVA on the base book does not capture the extra exposure or loss from a counterparty whose credit moves with the shock."
          },
          {
            "t": "That counterparty is investment grade. So a default is unlikely, and it should not drive the choice of default name.",
            "score": 0,
            "why": "The counterparty default component is an assumption, not a probability estimate. The question is severity if it happens."
          }
        ]
      }
    },
    "simple": "Choosing the biggest exposure today is not enough. Pick the counterparty that would lose the most under the shock. Include the risk that its credit worsens with the shock.",
    "why": "Pick the counterparty default using stressed loss. That includes collateral changes and wrong-way risk. Do not pick it by today's exposure.",
    "atWork": "Rank counterparties under the shock, using exposure after the shock and recovery. Keep the ranking on file, to show why the chosen name is the worst."
  },
  {
    "id": "st-035",
    "topic": "st",
    "tier": 3,
    "format": "mcq",
    "card": "st-capital",
    "q": "In a rate-up scenario, your available-for-sale (AFS) portfolio of agency mortgage-backed securities (MBS) loses 12% of fair value. A colleague proposes adding a current expected credit loss (CECL) allowance on top of the accumulated other comprehensive income (AOCI) loss. The colleague says it is 'to be conservative'. What is right?",
    "options": [
      {
        "t": "The rate loss goes to AOCI. Only credit losses get an allowance. That allowance is capped at the amount fair value sits below cost.",
        "ok": true,
        "why": "Correct. For AFS debt securities the credit component goes to earnings through the allowance, capped at the unrealised loss. The non-credit component stays in other comprehensive income (OCI). Agency MBS carry essentially no credit loss, so the allowance should be near zero."
      },
      {
        "t": "Add the allowance in full. CECL applies lifetime expected losses to all securities. So the 12% fall needs a reserve on top of AOCI to be conservative.",
        "why": "Rate-driven losses are not credit losses. Adding an allowance on top double counts the same price decline."
      },
      {
        "t": "Treat the whole fair-value fall as a provision through earnings. The portfolio is below cost. CECL has no carve-out for rate-driven falls.",
        "why": "Rate-driven unrealised losses stay in AOCI unless the bank sells or intends to sell. Only the credit portion goes through the allowance."
      },
      {
        "t": "Ignore AOCI entirely. AFS unrealised losses never affect regulatory capital. Only realised losses reach common equity tier 1 (CET1).",
        "why": "AOCI counts in regulatory capital for firms that have not opted out, so the treatment depends on the firm and must be explicit."
      }
    ],
    "simple": "Losses from rising rates go to AOCI, not to the allowance. The allowance is for credit losses only. Adding it on top counts the same price fall twice.",
    "why": "Keep rate risk and credit risk apart. Rate risk goes to AOCI, and reaches CET1 only if AOCI counts. Credit risk goes to the allowance (ACL), capped by the unrealised loss on AFS. Stacking an allowance on a rate move double counts.",
    "atWork": "In the securities schedule, split the fair-value change into rate, spread and credit. Then the capital walk shows each on its own line."
  },
  {
    "id": "st-036",
    "topic": "st",
    "tier": 1,
    "format": "coef",
    "card": "st-capital",
    "q": "The securities desk reports modified duration and scenario yield shifts for each bucket of the available-for-sale (AFS) book. Modified duration measures how far a bond's price moves when yields move. What is the simple first-pass pre-tax loss to accumulated other comprehensive income (AOCI), across the three buckets?",
    "exhibit": {
      "type": "table",
      "head": [
        "Bucket",
        "Market value",
        "Modified duration",
        "Yield shift"
      ],
      "rows": [
        [
          "0–2y",
          "$6.0bn",
          "1.5",
          "+150bp"
        ],
        [
          "2–5y",
          "$8.0bn",
          "3.8",
          "+200bp"
        ],
        [
          "5–10y",
          "$4.0bn",
          "6.5",
          "+180bp"
        ]
      ]
    },
    "options": [
      {
        "t": "About $1.31bn",
        "why": "This applies the largest shift, +200bp, to every bucket. But each bucket has its own shift. The curve does not move in parallel."
      },
      {
        "t": "About $0.96bn",
        "why": "This is the after-tax number at 21% tax: 1,211 × 0.79. The question asks for the pre-tax AOCI loss."
      },
      {
        "t": "About $0.47bn",
        "why": "This is only the 5 to 10 year bucket. But all three buckets lose value."
      },
      {
        "t": "About $1.21bn",
        "ok": true,
        "why": "Correct. 6,000 × 1.5 × 1.5% = 135. 8,000 × 3.8 × 2.0% = 608. 4,000 × 6.5 × 1.8% = 468. Total: $1,211m."
      }
    ],
    "simple": "For each bucket, multiply value by duration, then by the yield rise. Add the three results. The total pre-tax loss is about $1.21bn.",
    "why": "Duration × yield rise × value gives $1,211m pre-tax for the three buckets. Convexity would trim it a little, so this simple method slightly overstates the loss. At 21% tax, the capital effect is about $957m, if AOCI counts in CET1.",
    "atWork": "Check the portfolio's modelled sensitivity against the treasury DV01 report. DV01 is the dollar change per 1 basis point of yield. If they differ by more than a few percent, find out why."
  },
  {
    "id": "st-037",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-capital",
    "q": "Common equity tier 1 (CET1) numerator walk from a company-run stress test. The firm has chosen to exclude AOCI from regulatory capital. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Net income = PPNR − provisions − trading and other losses − taxes. Calculated quarterly for 9 quarters.",
        "Provision = projected net charge-offs (NCOs) each quarter. The allowance for credit losses (ACL) is held at its jump-off ratio to loans.",
        "Tax = 21% applied to pre-tax income, including pre-tax losses. This gives a tax benefit in every loss quarter.",
        "Common dividends stay at the planned run-rate for the whole horizon.",
        "Preferred dividends and additional tier 1 (AT1) coupons are deducted from net income. That gives income available to common.",
        "Goodwill and intangible assets are deducted at the jump-off amount.",
        "Falling rates in the scenario create $1.1bn of available-for-sale (AFS) gains. These are added to CET1 in full.",
        "Deferred tax assets (DTAs) from net operating losses created in the stress are deducted from CET1."
      ]
    },
    "flaws": [
      {
        "line": 1,
        "why": "Under CECL, provision = NCOs + change in ACL. In stress, the ACL must grow to cover lifetime stressed loss. So provisions exceed NCOs early on. A flat ACL ratio misses that early capital hit."
      },
      {
        "line": 2,
        "why": "A tax benefit on pre-tax losses needs carrybacks or future taxable income to be used. Otherwise a DTA is created, or a valuation allowance is needed. A flat 21% benefit overstates capital."
      },
      {
        "line": 6,
        "why": "The firm excludes AOCI from regulatory capital. So unrealised AFS gains do not raise CET1. Adding them overstates the numerator."
      }
    ],
    "simple": "Three lines are wrong. Provisions ignore the early allowance build. The tax benefit assumes losses can always be used. AFS gains are added even though AOCI is excluded.",
    "why": "The numerator often hides three errors: ignoring the ACL build, treating tax losses as cash, and mixing up the AOCI rules. Planned dividends, preferred coupons, goodwill deductions and NOL-DTA deductions are all appropriate.",
    "atWork": "Add a check that provisions minus NCOs equals the change in the modelled ACL, every quarter. It catches the first error in seconds."
  },
  {
    "id": "st-038",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-capital",
    "q": "Risk-weighted assets (RWA) denominator documentation for a company-run stress test. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Credit RWA = exposure at default (EAD) × standardized risk weight by asset class. The balance sheet is static.",
        "Charged-off balances leave RWA in the quarter they are charged off.",
        "Past-due exposures move to the higher risk weight for past-due assets, under the standardized approach.",
        "Revolver utilization in RWA is held at the jump-off level. But the EAD model shows utilization up 9 points in the severely adverse scenario.",
        "Market-risk RWA is held at the jump-off value. But the global market shock changes positions, not RWA.",
        "Off-balance-sheet commitments become exposure, using the standardized credit conversion factors.",
        "Securities RWA move with AFS fair-value changes.",
        "RWA uses the standardized approach. This is consistent with the binding requirement."
      ]
    },
    "flaws": [
      {
        "line": 3,
        "why": "A 9-point rise in utilization adds exposure and RWA. The same draws raise the denominator in the quarters when capital is under most pressure. RWA must match the EAD projection."
      },
      {
        "line": 4,
        "why": "Stressed markets raise market-risk capital measures, such as stressed value at risk (VaR). The shock also changes positions. Holding market-risk RWA at jump-off misses a denominator effect that comes with the trading loss."
      }
    ],
    "simple": "Two lines are wrong. Revolver draws rise in stress, but RWA is held flat. Market-risk RWA also rises in stress, but it is held flat too.",
    "why": "RWA and EAD models must agree. Any exposure change in the loss model should show in the denominator. Dropping charge-offs, past-due moves, standard conversion factors and securities RWA linked to fair value are reasonable simplifications.",
    "atWork": "Each quarter, reconcile modelled EAD with RWA exposure. The two should move together. Explain any gap."
  },
  {
    "id": "st-039",
    "topic": "st",
    "tier": 2,
    "format": "chain",
    "card": "st-capital",
    "q": "Chief financial officer (CFO) review of the first four quarters of the severely adverse projection.",
    "nodes": {
      "start": {
        "say": "I see $2.9bn of provision in the first four quarters, but NCOs are only $1.1bn. Where is the other $1.8bn going? Is that real loss or a number I can bring down?",
        "options": [
          {
            "t": "It is the ACL build. CECL requires lifetime stressed loss in the allowance before charge-offs happen. So it is real use of capital.",
            "score": 2,
            "why": "Right. The reserve builds ahead of charge-offs, and it hits capital in the quarters when it matters. It rises by $1.8bn now and unwinds if the scenario recovers.",
            "next": "bring"
          },
          {
            "t": "It is a conservative management buffer, added on top of the model output. So it can be cut if the board prefers a lighter number.",
            "score": 0,
            "why": "It is not a buffer. It is the mechanical result of lifetime loss under the scenario, and calling it a cushion invites the question of what is supporting it.",
            "next": "bring"
          },
          {
            "t": "It is double counting of the NCOs. The next run will fix it, once the ACL and charge-off logic are reconciled.",
            "score": 1,
            "why": "Provision = NCO + ΔACL is not double counting. It reflects timing. Don't assume an error without checking.",
            "next": "bring"
          }
        ]
      },
      "bring": {
        "say": "OK. Suppose I shorten the reasonable and supportable (R&S) forecast period, inside the stress run, to lower the ACL build. Can I?",
        "options": [
          {
            "t": "Not without a policy reason. The stress ACL must follow production CECL. Shortening the period only to reduce the build is results-driven.",
            "score": 2,
            "why": "Correct. The stress projection should use the production methodology (same R&S period, reversion and Q-factor policy), with any scenario-specific differences documented."
          },
          {
            "t": "Yes. The stress run is hypothetical. So we can pick the forecast period that best fits the scenario, as long as we document it.",
            "score": 0,
            "why": "Hypothetical scenario does not mean arbitrary methodology. Consistency with production CECL is the standard.",
            "next": "ext"
          },
          {
            "t": "Yes, if the capital ratio is close to the target. The point of the exercise is to show we meet the requirement.",
            "score": 0,
            "why": "Choosing a methodology to hit a ratio is exactly what validation looks for.",
            "next": "ext"
          }
        ]
      },
      "ext": {
        "say": "Then explain how the ACL at quarter 8 is calculated, when the scenario only goes to quarter 9.",
        "options": [
          {
            "t": "Extend the scenario past quarter 9, as production does. Hold the final path or revert it. Document this, and test the extension.",
            "score": 2,
            "why": "Good. The late-horizon ACL needs a forward path, and the extension is an assumption to test."
          },
          {
            "t": "We use only the nine quarters. We treat the remaining life as zero loss, because the scenario gives no path beyond quarter 9.",
            "score": 0,
            "why": "That truncates lifetime loss and understates the ACL at the end of the horizon."
          }
        ]
      }
    },
    "simple": "Under CECL, the allowance is built early, so provisions come early. This is real use of capital, not a cushion. Shortening the forecast to lower it is not allowed.",
    "why": "Under CECL, stress provisions come early. Provision = NCO + change in ACL. The ACL at each quarter depends on a forecast that runs past the 9-quarter scenario. The method must follow production policy.",
    "atWork": "Show the ACL build and NCOs as separate bars in the provision bridge. Document how the scenario extends past quarter 9 for late-quarter reserves."
  }
]));
