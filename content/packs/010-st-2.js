(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(...([
  {
    "id": "st-025",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-ppnr",
    "q": "The severely adverse scenario has the policy rate falling 250bp to near zero. Your NII model uses an interest-bearing deposit beta of 0.45, estimated on the last hiking cycle, for cuts as well. For an asset-sensitive bank, which statement is right?",
    "options": [
      {
        "t": "The beta is a structural parameter of the bank's deposit franchise, so a hiking-cycle estimate applies equally to cuts and the model is fine as built.",
        "why": "Betas depend on the cycle, competition and the level of rates. A hiking-cycle estimate is one regime and tells you little about cuts."
      },
      {
        "t": "Falling rates always help a bank because funding costs fall faster than asset yields, so NII rises even for an asset-sensitive book.",
        "why": "That is true only for liability-sensitive balance sheets. A bank with floating-rate loans and sticky deposits loses margin when rates fall."
      },
      {
        "t": "Deposit costs fall by less than 0.45 × the cut because rates are near floors, so NII is compressed more than the model shows.",
        "ok": true,
        "why": "Correct. Cut betas run below hike betas, and floors bind near zero. Floating assets reprice fully while funding cost sticks, so the model overstates NII."
      },
      {
        "t": "Using a beta higher than the true cut beta is conservative because it assumes more repricing, so no change is required.",
        "why": "A *higher* cut beta means *more* cost relief and *higher* NII, so it is aggressive in this scenario, not conservative."
      }
    ],
    "why": "A symmetric beta turns a single-regime estimate into a two-way assumption. For a falling-rate scenario the risk is a true cut beta below the estimate: the model credits more funding-cost relief than the bank will get, so it overstates NII and understates PPNR compression.",
    "atWork": "Estimate betas separately for hikes and cuts, by deposit type, and show NII sensitivity to a ±0.1 beta shift in the results pack."
  },
  {
    "id": "st-026",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-ppnr",
    "q": "NII model documentation for the severely adverse run (policy rate falls 250bp, then partly recovers). Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Monthly repricing-gap NII model by product; static balance sheet with runoff replaced at scenario rates.",
        "Interest-bearing deposit beta of 0.45 (s.e. 0.03), estimated on 2022Q1–2023Q4, a +525bp hiking cycle.",
        "The same beta is applied symmetrically to rate cuts in the scenario.",
        "Non-interest-bearing deposits are held at the jump-off share of 27% (down from 41% earlier in the sample); results are shown for a 22–32% range.",
        "Floating-rate loans reprice to SOFR with a one-month lag; fixed-rate loans reprice only at runoff.",
        "Prepayment speeds on mortgage and securities pools respond to the scenario's rate path.",
        "Policy rate floored at near zero; negative rates are not modelled.",
        "$8bn of receive-fixed swaps run to contractual maturity, with hedge effectiveness assumed at 100%."
      ]
    },
    "flaws": [
      {
        "line": 1,
        "why": "A single hiking cycle is one regime, so a tight standard error understates the real uncertainty. Betas vary by cycle, level of rates and competition. Compare with prior cycles and show sensitivity."
      },
      {
        "line": 2,
        "why": "Cut betas are typically lower than hike betas, and deposit rates stick near floors. Applying the hike beta to cuts reduces funding cost too much and overstates NII."
      }
    ],
    "why": "Deposit behaviour is the weakest link in most NII models: one regime and symmetric betas. The repricing lag, scenario-driven prepayment, near-zero floor, a mix held with a sensitivity range and contractual swap run-off are normal modelling choices.",
    "atWork": "Ask for an NII bridge by driver (asset repricing, deposit beta, mix, hedges). If the deposit lines explain more than half of the stress variance, challenge them first."
  },
  {
    "id": "st-027",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-ppnr",
    "q": "$40bn of floating-rate loans reprice fully and immediately to the policy rate. $50bn of interest-bearing deposits reprice with a cut beta of 0.25. Policy rate falls 200bp. Ignoring everything else, what is the annual change in NII, in $m?",
    "answer": -550,
    "tol": 5,
    "unit": "$m",
    "why": "Asset income falls 40,000 × 2.00% = $800m. Deposit cost falls 50,000 × 0.25 × 2.00% = $250m. Net change = −800 + 250 = −$550m a year. With a hike beta of 0.45 the deposit offset would have been $450m and NII only −$350m.",
    "atWork": "Run this back-of-envelope before looking at model output. If the model's NII change differs by more than 2×, find out why."
  },
  {
    "id": "st-028",
    "topic": "st",
    "tier": 2,
    "format": "chain",
    "card": "st-ppnr",
    "q": "CFO pre-read of the severely adverse PPNR.",
    "nodes": {
      "start": {
        "say": "Our PPNR falls only 12% from baseline over 9 quarters. The peers' median is around 25%. I'd like to tell the board we're better placed. Can I?",
        "options": [
          {
            "t": "Not yet. Decompose the gap into NII, fees and expenses and test each against our history and peer disclosures first.",
            "score": 2,
            "why": "Right. You turn a headline into a driver bridge and test it against 2008–2010, 2020 and peer evidence before claiming relative strength.",
            "next": "bridge"
          },
          {
            "t": "Yes, our balance sheet is more asset-sensitive and we have a stable deposit base, so a smaller PPNR decline is what we'd expect.",
            "score": 1,
            "why": "Possible, but you are asserting a business-mix story without showing the numbers.",
            "next": "bridge"
          },
          {
            "t": "Yes, the model passed validation last cycle, so the number is sound and the gap to peers reflects our stronger franchise.",
            "score": 0,
            "why": "Validation says the process is sound. It does not say the number is better than peers'.",
            "next": "bridge"
          }
        ]
      },
      "bridge": {
        "say": "The bridge shows NII is down 4%, fees down 9%, and expenses flat in dollars. Peers show expenses falling with revenue. What do you say?",
        "options": [
          {
            "t": "Flat expenses in a revenue shock is the weakest piece. Split fixed from variable cost, and re-run PPNR with expenses flexed.",
            "score": 2,
            "why": "Good. You find the assumption that drives the gap and test it: check what cost actions are already in the run-rate, and note that credit-linked costs should rise in stress."
          },
          {
            "t": "Expenses are mostly fixed, so flat is conservative, and the peers' falling expenses likely include cost actions we shouldn't assume.",
            "score": 0,
            "why": "Flat is not conservative if variable cost and credit-linked costs move the opposite way. Conservative would be rising costs with no mitigation."
          },
          {
            "t": "Add a management action cutting costs 8% so our expense path matches the peers' and our PPNR is directly comparable with theirs.",
            "score": 1,
            "why": "That moves your number toward theirs for the wrong reason and creates an unsupported action."
          }
        ]
      }
    },
    "why": "A PPNR gap versus peers is a question about drivers, not a verdict. The expected response is a bridge by line, evidence from past stress, and a clear view of which assumptions are judgmental.",
    "atWork": "Keep a PPNR peer table (NII, fee and expense changes) from public disclosures and compare it with your own before submission."
  },
  {
    "id": "st-029",
    "topic": "st",
    "tier": 1,
    "format": "mcq",
    "card": "st-ppnr",
    "q": "For an internal rate-up stress (policy rate +300bp over four quarters), your model holds the deposit mix at the jump-off level: 28% non-interest-bearing, 72% interest-bearing. What is the most likely consequence?",
    "options": [
      {
        "t": "NII is understated: holding the mix lets the bank keep its cheap non-interest-bearing deposits, which is the conservative direction for a rate-up test.",
        "why": "Keeping cheap deposits lowers modelled funding cost, which raises NII. That is aggressive, not conservative."
      },
      {
        "t": "There is no effect, since the beta already captures all repricing behaviour, including any change in how depositors split between pools.",
        "why": "Beta applies to the interest-bearing pool. Migration between pools changes the average cost without any change in the beta."
      },
      {
        "t": "NII is overstated: as rates rise, depositors shift out of non-interest-bearing accounts, so funding cost rises more than beta alone implies.",
        "ok": true,
        "why": "Correct. Mix shift is a separate channel from the beta, and in the 2022–2023 cycle the non-interest-bearing share fell sharply."
      },
      {
        "t": "Only the liquidity position changes, because moving between deposit types affects the funding mix but not the interest cost the model computes.",
        "why": "Mix shift directly changes funding cost and therefore NII. Liquidity effects are separate."
      }
    ],
    "why": "Deposit cost = beta on the interest-bearing pool × pool share, plus the cost of migration into that pool. A model with a fixed mix captures only the first piece.",
    "atWork": "Backtest the deposit-mix model through 2022–2023. If it cannot reproduce the observed shift, add a mix equation or a documented overlay."
  },
  {
    "id": "st-030",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-ppnr",
    "q": "Fee income and expense assumptions in a PPNR model memo. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Interchange = revenue per transaction × projected card spend; spend tracks real personal consumption.",
        "Wealth fees = AUM × 62bp. AUM falls one-for-one with the scenario equity index; 45% of AUM is fixed income and cash.",
        "Overdraft and NSF fees are projected from deposit balances and account counts.",
        "78% of non-interest expense is fixed in dollars; the remainder varies with revenue.",
        "Credit-related expense (collections, OREO, legal) is held at the jump-off dollar amount as part of fixed cost.",
        "No cost actions are assumed beyond those already in the approved run-rate.",
        "Merger integration expense of $90m is included in Q1 and Q2 as scheduled.",
        "Fee decline of 7% versus peer median 11% is supported by the fee-line split in Appendix D."
      ]
    },
    "flaws": [
      {
        "line": 1,
        "why": "Applying the equity index to the whole AUM base overstates the AUM decline when 45% is fixed income and cash, and ignores net outflows and bond moves. Use the asset mix with its own scenario drivers."
      },
      {
        "line": 4,
        "why": "Credit-linked expenses rise sharply in stress as delinquencies and foreclosures grow. Holding them flat understates costs and conflicts with the credit loss projections in the same scenario."
      }
    ],
    "why": "Fee and expense lines look small in each model but add up: a mismatched driver and a flat expense assumption can swing PPNR by several hundred million for a large bank. Fixed/variable splits, no unapproved cost actions and scheduled one-offs are right.",
    "atWork": "Tie credit-related expense to the delinquency and foreclosure projections from the same run, and reconcile the two in the results pack."
  },
  {
    "id": "st-031",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-ppnr",
    "q": "Your mortgage banking income line is originations × gain-on-sale margin, driven by the scenario's 30-year rate (down 180bp). Servicing is held at the jump-off run-rate. What is the main omission?",
    "options": [
      {
        "t": "The MSR fair-value change and hedge result: lower rates speed prepayment, cutting MSR value and offsetting much of the origination gain.",
        "ok": true,
        "why": "Correct. Mortgage banking in a falling-rate scenario is a package: higher volume, lower MSR value and hedge P&L. Showing only the origination uplift overstates fee income."
      },
      {
        "t": "Nothing: falling rates lift refinance volume and gain-on-sale income, and holding servicing at run-rate is conservative, so the projection is fine.",
        "why": "That counts only the volume gain. It ignores the servicing-asset write-down that comes with the same rate move."
      },
      {
        "t": "Gain-on-sale margins should be set to zero in stress, because margin compression in a downturn wipes out the origination uplift entirely.",
        "why": "Margins compress in stress, but zero is not supported by data. The point is the missing MSR and hedge, not the margin level."
      },
      {
        "t": "Origination volumes should be driven by unemployment instead of rates, since credit conditions rather than refinance incentive drive volume in stress.",
        "why": "Both matter: rates drive refinance demand and credit conditions limit eligibility. Replacing one driver by the other does not address the missing MSR line."
      }
    ],
    "why": "A falling-rate scenario helps originations but hurts the servicing asset; the net result depends on hedges, which may leak in stress. Any fee model that handles only half is biased.",
    "atWork": "Add MSR valuation and hedge P&L to the PPNR attribution so it shows as a separate bar from origination income."
  },
  {
    "id": "st-032",
    "topic": "st",
    "tier": 2,
    "format": "mcq",
    "card": "st-ppnr",
    "q": "Operational risk losses in the stress projection: your loss-event data are mostly idiosyncratic (litigation, fraud, processing), with no robust link to GDP or unemployment. What is the best approach?",
    "options": [
      {
        "t": "Regress operational losses on unemployment and project from the scenario, so the loss path responds to the same macro drivers as everything else.",
        "why": "Weak relationships are spurious and produce unstable, unexplained paths. Significance on a short sample is not a mechanism."
      },
      {
        "t": "Set operational losses to zero in stress, since they are not macro-driven and including them would add noise unrelated to the scenario.",
        "why": "That treats an uncorrelated risk as an absent one. Legal and fraud losses still hit capital in the same quarters."
      },
      {
        "t": "Apply the single worst historical year of losses to each quarter of the horizon, which gives a transparent, severe and easily defended number.",
        "why": "Nine copies of the worst year assume the worst event repeats every year, which has no basis in the data."
      },
      {
        "t": "Use frequency-severity modelling on internal and external loss data with a tail legal allowance, linking to macro only where evidence supports.",
        "ok": true,
        "why": "Correct. Op risk is a distribution of event losses. Stress adds severity and frequency where there are known mechanisms (credit-related fraud, say), and uses scenario-based tails for rare events."
      }
    ],
    "why": "Op risk in stress is mostly a severity-tail and scenario exercise. Statistical regressions to macro variables rarely pass conceptual-soundness review, though specific links (card fraud, mortgage litigation) can be justified.",
    "atWork": "Document each op-risk scenario with its evidence: external events, internal near-misses, and the legal pipeline. Show the loss distribution percentile used."
  },
  {
    "id": "st-033",
    "topic": "st",
    "tier": 1,
    "format": "num",
    "card": "st-ppnr",
    "q": "Global market shock: equity index −35% instantly. Your book is long $3.0bn of equities with beta 1.2 to the index, and short $1.8bn notional of index futures (beta 1). What is the net trading loss, in $m?",
    "answer": 630,
    "tol": 5,
    "unit": "$m",
    "why": "Long book falls 1.2 × 35% = 42%, a loss of 3,000 × 0.42 = $1,260m. Short futures gain 1,800 × 0.35 = $630m. Net loss = 1,260 − 630 = $630m. The hedge covers only half the loss because it is sized on notional, not beta-adjusted exposure (it would need $3.6bn).",
    "atWork": "Check hedge ratios in the shock against beta-adjusted exposure, and ask whether basis and liquidity assumptions on the hedge hold at shock levels."
  },
  {
    "id": "st-034",
    "topic": "st",
    "tier": 3,
    "format": "chain",
    "card": "st-ppnr",
    "q": "Fed examiner on the counterparty default component of the global market shock.",
    "nodes": {
      "start": {
        "say": "You picked the counterparty with the largest current net exposure as the default scenario. Why that one?",
        "options": [
          {
            "t": "That was the simple choice, so I'll revise it: rank counterparties by stressed loss, not by today's exposure.",
            "score": 2,
            "why": "Right. Rank on post-shock exposure, collateral and margin period of risk, recovery assumption and wrong-way risk. A counterparty with modest current exposure but heavy wrong-way risk can be worse.",
            "next": "wwr"
          },
          {
            "t": "Largest exposure gives the largest loss, so it is the worst case by construction, and ranking by current net exposure is conservative.",
            "score": 1,
            "why": "Only if exposure is static and uncollateralised. Under shock, exposure and collateral change, and wrong-way risk rises.",
            "next": "wwr"
          },
          {
            "t": "We followed the instructions' guidance and did not look at alternatives, since the shock is specified and we applied it as written.",
            "score": 0,
            "why": "Following instructions is necessary, but you still need to be able to show that the chosen name is the most severe for your book.",
            "next": "wwr"
          }
        ]
      },
      "wwr": {
        "say": "Your second-largest counterparty is a commodity dealer with a large uncollateralised derivative position, and the shock includes a commodity price collapse. Did the selection capture that?",
        "options": [
          {
            "t": "No, that is wrong-way risk. I'd rerun the ranking using stressed exposure and credit quality together.",
            "score": 2,
            "why": "Good. You identify the link between the shock and counterparty credit, rerun the selection, and show the loss if that counterparty were the default."
          },
          {
            "t": "Our models already include a standard CVA, so wrong-way effects in the base book are priced in and covered by the selection.",
            "score": 0,
            "why": "A CVA on the base book does not capture the extra exposure or loss from a counterparty whose credit moves with the shock."
          },
          {
            "t": "That counterparty is investment grade, so a default is unlikely and it should not drive the selection of the default name.",
            "score": 0,
            "why": "The counterparty default component is an assumption, not a probability estimate. The question is severity if it happens."
          }
        ]
      }
    },
    "why": "Counterparty default selection must be driven by stressed loss, including collateral dynamics and wrong-way risk, not by current exposure.",
    "atWork": "Rank counterparties under the shock using post-shock exposure and recovery, and keep the ranking in the file so you can show why the chosen name is the worst."
  },
  {
    "id": "st-035",
    "topic": "st",
    "tier": 3,
    "format": "mcq",
    "card": "st-capital",
    "q": "In a rate-up scenario your AFS portfolio of agency MBS loses 12% of fair value. A colleague proposes adding a CECL allowance on these securities on top of the AOCI loss, 'to be conservative'. What is right?",
    "options": [
      {
        "t": "The rate loss goes to AOCI. Only credit losses get an allowance, capped at the amount fair value is below amortised cost.",
        "ok": true,
        "why": "Correct. For AFS debt securities the credit component goes to earnings through the allowance, capped at the unrealised loss, and the non-credit component stays in OCI. Agency MBS carry essentially no credit loss, so the allowance should be near zero."
      },
      {
        "t": "Add the allowance in full: CECL applies lifetime expected losses to all securities, so the 12% decline needs a reserve on top of AOCI to be conservative.",
        "why": "Rate-driven losses are not credit losses. Adding an allowance on top double counts the same price decline."
      },
      {
        "t": "Treat the whole fair-value decline as a provision through earnings, because the portfolio is below cost and CECL has no carve-out for rate-driven declines.",
        "why": "Rate-driven unrealised losses stay in AOCI unless the bank sells or intends to sell. Only the credit portion goes through the allowance."
      },
      {
        "t": "Ignore AOCI entirely, because AFS unrealised losses never affect regulatory capital and only realised losses reach CET1.",
        "why": "AOCI counts in regulatory capital for firms that have not opted out, so the treatment depends on the firm and must be explicit."
      }
    ],
    "why": "Keep rate risk (AOCI, and CET1 only if AOCI counts) and credit risk (ACL, capped by the unrealised loss on AFS) separate. Stacking an allowance on a rate move double counts and has no basis.",
    "atWork": "In the securities schedule, split the projected fair-value change into rate and spread, and credit, so the capital walk shows each in its own line."
  },
  {
    "id": "st-036",
    "topic": "st",
    "tier": 1,
    "format": "coef",
    "card": "st-capital",
    "q": "The securities desk reports modified durations and scenario yield shifts by bucket for the AFS book. What is the first-order pre-tax AOCI loss across the three buckets?",
    "exhibit": {
      "type": "table",
      "head": [
        "Bucket",
        "Market value",
        "Mod. duration",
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
        "why": "This applies the largest shift (+200bp) to every bucket. The shifts are bucket specific, and the curve is not parallel."
      },
      {
        "t": "About $0.96bn",
        "why": "This is the after-tax number at 21% (1,211 × 0.79). The question asks for the pre-tax AOCI loss."
      },
      {
        "t": "About $0.47bn",
        "why": "This is only the 5–10y bucket. All three buckets lose value."
      },
      {
        "t": "About $1.21bn",
        "ok": true,
        "why": "Correct. 6,000×1.5×1.5% = 135; 8,000×3.8×2.0% = 608; 4,000×6.5×1.8% = 468. Total 1,211 $m."
      }
    ],
    "why": "Bucket-level duration × shift × value gives $1,211m pre-tax; convexity would trim it slightly, so first-order is a mild overstatement. At 21% tax the capital effect is about $957m if AOCI counts in CET1.",
    "atWork": "Reconcile the portfolio's modelled sensitivity to the treasury DV01 report. If they disagree by more than a few percent, find out why."
  },
  {
    "id": "st-037",
    "topic": "st",
    "tier": 3,
    "format": "flaw",
    "card": "st-capital",
    "q": "CET1 numerator walk from a company-run stress test. The firm has elected to exclude AOCI from regulatory capital. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Net income = PPNR − provisions − trading and other losses − taxes, quarterly for 9 quarters.",
        "Provision = projected NCOs each quarter; the ACL is held at the jump-off ratio to loans.",
        "Tax = 21% applied to pre-tax income, including pre-tax losses, giving a tax benefit in every loss quarter.",
        "Common dividends are held at the planned run-rate throughout the horizon.",
        "Preferred dividends and AT1 coupons are deducted from net income to get income available to common.",
        "Goodwill and intangibles are deducted at the jump-off amount.",
        "Falling rates in the scenario create $1.1bn of AFS gains, which are added to CET1 in full.",
        "DTAs arising from net operating losses created in the stress are deducted from CET1."
      ]
    },
    "flaws": [
      {
        "line": 1,
        "why": "Under CECL, provision = NCOs + change in ACL. In stress the ACL must grow to cover lifetime stressed loss, so the provision exceeds NCOs early on. Holding the ACL ratio flat misses the front-loaded capital hit."
      },
      {
        "line": 2,
        "why": "A benefit on pre-tax losses requires carrybacks or future taxable income to realise it. Otherwise a DTA is created (and deducted from CET1 if it arises from NOLs) or needs a valuation allowance. A flat 21% benefit overstates capital."
      },
      {
        "line": 6,
        "why": "The firm has excluded AOCI from regulatory capital, so unrealised AFS gains do not increase CET1. Adding them overstates the numerator."
      }
    ],
    "why": "The numerator hides three recurring errors: ignoring the ACL build, treating tax losses as cash, and mismatching the AOCI treatment. Dividends at the planned run-rate, preferred coupons, goodwill deductions and NOL-DTA deductions are all appropriate.",
    "atWork": "Add a check that provisions − NCOs equals the change in the modelled ACL in every quarter. It catches the first error in seconds."
  },
  {
    "id": "st-038",
    "topic": "st",
    "tier": 2,
    "format": "flaw",
    "card": "st-capital",
    "q": "RWA denominator documentation for a company-run stress test. Tap every line with a real problem.",
    "exhibit": {
      "type": "lines",
      "lines": [
        "Credit RWA = EAD × standardized risk weight by asset class; balance sheet is static.",
        "Charged-off balances leave RWA in the quarter of charge-off.",
        "Past-due exposures move to the higher risk weight for past-due assets under the standardized approach.",
        "Revolver utilization in RWA is held at the jump-off level; the EAD model shows utilization up 9 points in severely adverse.",
        "Market-risk RWA is held at the jump-off value; the global market shock changes positions but not RWA.",
        "Off-balance-sheet commitments are converted to exposure with the standardized credit conversion factors.",
        "Securities RWA move with AFS fair-value changes.",
        "RWA uses the standardized approach, consistent with the binding requirement."
      ]
    },
    "flaws": [
      {
        "line": 3,
        "why": "A 9-point rise in utilization adds on-balance-sheet exposure and RWA, and the same drawdowns also raise the denominator in the quarters when capital is under most pressure. RWA must be consistent with the EAD projection."
      },
      {
        "line": 4,
        "why": "Stressed market conditions raise stressed-VaR-type and other market-risk capital measures, and the shock itself changes positions. Holding market-risk RWA at jump-off ignores a denominator effect that coincides with the trading loss."
      }
    ],
    "why": "RWA and EAD models must agree: any exposure change in the loss engine should show up in the denominator. Dropping charge-offs, past-due migration, standardized conversion factors, and fair-value-linked securities RWA are reasonable simplifications.",
    "atWork": "Reconcile modelled EAD to RWA exposure each quarter; the two should move together, and any gap must be explained."
  },
  {
    "id": "st-039",
    "topic": "st",
    "tier": 2,
    "format": "chain",
    "card": "st-capital",
    "q": "CFO review of the first four quarters of the severely adverse projection.",
    "nodes": {
      "start": {
        "say": "I see $2.9bn of provision in the first four quarters, but NCOs are only $1.1bn. Where is the other $1.8bn going? Is that real loss or a number I can bring down?",
        "options": [
          {
            "t": "It is the ACL build: CECL requires lifetime stressed loss in the allowance before charge-offs happen, so it is real capital consumption.",
            "score": 2,
            "why": "Right. The reserve builds ahead of charge-offs, and it hits capital in the quarters when it matters. It rises by $1.8bn now and unwinds if the scenario recovers.",
            "next": "bring"
          },
          {
            "t": "It is a conservative management buffer added on top of the model output, so it can be reduced if the board prefers a lighter number.",
            "score": 0,
            "why": "It is not a buffer. It is the mechanical result of lifetime loss under the scenario, and calling it a cushion invites the question of what is supporting it.",
            "next": "bring"
          },
          {
            "t": "It is double counting of the NCOs, which will be fixed by the next run once the ACL and charge-off logic are reconciled.",
            "score": 1,
            "why": "Provision = NCO + ΔACL is not double counting. It reflects timing. Don't assume an error without checking.",
            "next": "bring"
          }
        ]
      },
      "bring": {
        "say": "OK. Suppose I want to lower it by shortening the R&S forecast period for the ACL calculation inside the stress run. Can I?",
        "options": [
          {
            "t": "Not without a policy rationale: the stress ACL must follow production CECL, and shortening the period only to reduce the build is results-driven.",
            "score": 2,
            "why": "Correct. The stress projection should use the production methodology (same R&S period, reversion and Q-factor policy), with any scenario-specific differences documented."
          },
          {
            "t": "Yes, the stress run is hypothetical, so we can pick the forecast period that best fits the scenario as long as we document the choice.",
            "score": 0,
            "why": "Hypothetical scenario does not mean arbitrary methodology. Consistency with production CECL is the standard.",
            "next": "ext"
          },
          {
            "t": "Yes, if the capital ratio gets closer to the target, since the point of the exercise is to demonstrate that we meet the requirement.",
            "score": 0,
            "why": "Choosing a methodology to hit a ratio is exactly what validation looks for.",
            "next": "ext"
          }
        ]
      },
      "ext": {
        "say": "Then explain how the ACL at Q8 is calculated when the scenario only goes to Q9.",
        "options": [
          {
            "t": "Extend the scenario past Q9 per production (hold the final path or revert), document it, and show sensitivity to the extension.",
            "score": 2,
            "why": "Good. The late-horizon ACL needs a forward path, and the extension is an assumption to test."
          },
          {
            "t": "We just use the nine quarters and treat the remaining life as zero loss, because the scenario gives no path beyond Q9 to forecast on.",
            "score": 0,
            "why": "That truncates lifetime loss and understates the ACL at the end of the horizon."
          }
        ]
      }
    },
    "why": "In a CECL world stress provisions front-load: provision = NCO + ΔACL, and the ACL at each quarter depends on a forecast that runs beyond the 9-quarter scenario. Methodology must follow production policy.",
    "atWork": "Show ACL build and NCOs as separate bars in the provision bridge, and document how the scenario is extended beyond Q9 for late-quarter reserves."
  }
]));
