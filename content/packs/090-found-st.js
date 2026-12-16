// Tier 1 foundation items for stress testing (st-100 to st-111).
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
{
  "id": "st-100",
  "topic": "st",
  "tier": 1,
  "format": "num",
  "card": "st-loss-chain",
  "q": "A loan pool has $500m of exposure at default (EAD). The probability of default (PD) is 2%. The loss given default (LGD) is 40%. What is the expected loss, in $m?",
  "answer": 4,
  "tol": 0.1,
  "unit": "$m",
  "simple": "Expected loss is the chance of default, times the share lost if it defaults, times the amount owed.",
  "why": "Expected loss = PD × LGD × EAD = 0.02 × 0.40 × 500 = $4m. If one of the three parts doubles, the loss doubles.",
  "atWork": "When a stress loss looks odd, check each of the three parts on its own. Which one moved, and by how much?"
},
{
  "id": "st-101",
  "topic": "st",
  "tier": 1,
  "format": "mcq",
  "card": "st-loss-chain",
  "q": "Two loans have the same PD and the same EAD. Loan A has an LGD of 20%. Loan B has an LGD of 60%. Which loan has the higher expected loss?",
  "options": [
    {
      "t": "Loan B, because it loses a bigger share if it defaults",
      "ok": true,
      "why": "Correct. Same chance of default, but Loan B loses three times the share. So its expected loss is three times higher."
    },
    {
      "t": "Loan A, because a low LGD means the bank has more protection",
      "why": "A low LGD means a small loss, not more protection. Read LGD as the share that is lost."
    },
    {
      "t": "They are equal, because they have the same probability of default and the same amount owed",
      "why": "This ignores LGD. Two loans with the same PD can still have very different losses."
    },
    {
      "t": "Loan A, because it is more likely to be paid back in full",
      "why": "This mixes up LGD with PD. LGD is about how much is lost, not how likely the loan is to be paid."
    }
  ],
  "simple": "Two loans with the same chance of default can still lose different amounts. The one with the higher LGD loses a bigger share of what is owed.",
  "why": "Expected loss uses PD, LGD and EAD together. PD tells you how often default happens. LGD tells you how much is lost when it does.",
  "atWork": "When two segments look alike, compare their LGDs too. A small LGD change can matter as much as a PD change."
},
{
  "id": "st-102",
  "topic": "st",
  "tier": 1,
  "format": "mcq",
  "card": "st-loss-chain",
  "q": "A stress scenario says unemployment rises to 10% and stays high for two years. What does the bank do with this scenario?",
  "options": [
    {
      "t": "It feeds these paths into the models, which turn them into projected losses",
      "ok": true,
      "why": "Correct. A scenario is a set of economic paths. The bank's models turn those paths into losses, using the bank's own loans."
    },
    {
      "t": "It sets the loss numbers directly, and the models only check them",
      "why": "The scenario does not give losses. The models must produce the losses from the economic paths."
    },
    {
      "t": "It replaces the bank's base forecast, so the base forecast is no longer used",
      "why": "The base forecast is still needed. Stress results are compared with it to show how much worse losses get."
    },
    {
      "t": "It is a single bad quarter, so the bank only models that quarter",
      "why": "A scenario covers the whole test period, several quarters. One bad quarter would miss the build-up of losses."
    }
  ],
  "simple": "A stress scenario is a set of economic paths, such as unemployment over time. The bank's models turn those paths into losses.",
  "why": "The scenario is the input. The loss is the output. Keeping the two apart helps you see which step caused a change.",
  "atWork": "When a loss result looks wrong, first check the scenario inputs. Then check how the models turned those inputs into losses."
},
{
  "id": "st-103",
  "topic": "st",
  "tier": 1,
  "format": "num",
  "card": "st-horizon",
  "q": "A stress test projects losses over 9 quarters. Losses are $5m in quarter 1, then $12m in each of quarters 2 to 9. What is the total loss over the 9 quarters, in $m?",
  "answer": 101,
  "tol": 0.5,
  "unit": "$m",
  "simple": "A 9-quarter horizon means losses are added up over nine quarters. Each quarter counts, not only the first one.",
  "why": "Total = 5 + (8 × 12) = 5 + 96 = $101m. Quarter 1 is the only one with $5m. Quarters 2 to 9 are eight quarters at $12m each.",
  "atWork": "Before you report a total, count the quarters. Check that every quarter in the horizon is included once."
},
{
  "id": "st-104",
  "topic": "st",
  "tier": 1,
  "format": "mcq",
  "card": "st-capital",
  "q": "A bank's main capital ratio (CET1 ratio) in a 9-quarter stress test is 10.0% at the start. Then it is 9.2%, 8.1%, 8.4% and 9.0% in the next four quarters, and stays near 9.0%. Which number matters most for the result?",
  "options": [
    {
      "t": "The lowest point, 8.1%, because the minimum applies each quarter",
      "ok": true,
      "why": "Correct. A test checks the whole path. The worst quarter shows how thin the cushion gets."
    },
    {
      "t": "The last quarter, 9.0%, because it is the final result of the test",
      "why": "The last quarter can hide a dip. The bank still had to get through the worst quarter."
    },
    {
      "t": "The starting level, 10.0%, because it shows how strong the bank is",
      "why": "The start is not stressed yet. The test is about what happens after the shock."
    },
    {
      "t": "The average of all quarters, because it smooths out the dip in the path",
      "why": "An average can hide the worst quarter. A bank fails a minimum in one quarter, not on average."
    }
  ],
  "simple": "A stress test follows capital through every quarter. The lowest point shows how close the bank came to its minimum.",
  "why": "Capital must stay above the minimum in every quarter, not only at the end. A bank can recover by the last quarter and still fail in quarter 3.",
  "atWork": "When you show a capital path, mark the lowest point and the quarter it happens in. Reviewers look there first."
},
{
  "id": "st-105",
  "topic": "st",
  "tier": 1,
  "format": "num",
  "card": "st-capital",
  "q": "A bank starts with $1,000m of capital. Over a stress test, losses total $150m. Ignore earnings and taxes. What is capital at the end, in $m?",
  "answer": 850,
  "tol": 0.5,
  "unit": "$m",
  "simple": "Losses reduce capital one for one. Start with the capital, then take away the total loss.",
  "why": "Ending capital = starting capital − losses = 1,000 − 150 = $850m. Earnings and taxes are ignored here, so they do not change this number.",
  "atWork": "Keep a simple bridge for every test: starting capital, minus losses, plus earnings, minus taxes, equals ending capital. Check that it adds up."
},
{
  "id": "st-106",
  "topic": "st",
  "tier": 1,
  "format": "mcq",
  "card": "st-ppnr",
  "q": "A bank earns $30m of pre-provision net revenue (PPNR) in a quarter. This is income before loan loss costs. Its loan losses are $20m. Which statement is right?",
  "options": [
    {
      "t": "PPNR can absorb part of the losses, so the bank still has $10m before tax",
      "ok": true,
      "why": "Correct. PPNR is income before loan losses. Subtract the $20m of losses and $10m is left before tax."
    },
    {
      "t": "The bank loses $20m, because losses can never be covered by income",
      "why": "Income can cover losses. Here $30m of income covers $20m of losses, with $10m left."
    },
    {
      "t": "PPNR is already net of losses, so the $20m is removed twice if we subtract it",
      "why": "PPNR is before loan losses. Subtracting the $20m once is correct, and subtracting it twice would be wrong."
    },
    {
      "t": "Capital rises by $30m, because PPNR is all added to capital and losses are ignored",
      "why": "Losses still matter. They are taken off, so the capital gain is not the full $30m."
    }
  ],
  "simple": "PPNR is what the bank earns before it sets aside money for loan losses. It can cover some or all of those losses.",
  "why": "PPNR minus loan losses gives the profit before tax. In a stress test, PPNR often falls as well, so check that path too.",
  "atWork": "When you show a stress profit, show PPNR and losses on separate lines. Then the reader can see which one drives the result."
},
{
  "id": "st-107",
  "topic": "st",
  "tier": 1,
  "format": "mcq",
  "card": "st-horizon",
  "q": "A colleague says: 'Only the first 4 quarters of a 9-quarter stress test matter. Later quarters are guesses.' What is the best reply?",
  "options": [
    {
      "t": "The full 9 quarters count, because losses build up over the whole test period",
      "ok": true,
      "why": "Correct. Losses and earnings add up over the whole horizon. Dropping later quarters hides part of the total loss."
    },
    {
      "t": "Only quarter 1 matters, because the scenario is most severe at the start",
      "why": "Scenarios can peak at any point. Check the path, instead of assuming the start is the worst."
    },
    {
      "t": "Only the first 4 quarters count, because forecasts beyond a year are too weak",
      "why": "Later quarters are uncertain, but they are still part of the test. Show the uncertainty, and keep the quarters."
    },
    {
      "t": "Only the last quarter counts, because it shows the final capital level",
      "why": "The final level matters, but it comes from all quarters added together. Earlier losses still reduce it."
    }
  ],
  "simple": "A 9-quarter test adds up losses over all nine quarters. Leaving out later quarters makes the total look smaller than it is.",
  "why": "Each quarter's loss reduces capital. The total is the sum across the horizon, so every quarter counts toward it.",
  "atWork": "When a result is shown by quarter, check that the total adds every quarter in the horizon."
},
{
  "id": "st-108",
  "topic": "st",
  "tier": 1,
  "format": "coef",
  "card": "st-loss-chain",
  "q": "A model predicts the quarterly loss rate, in percentage points (pp). Unemployment rises by 2 points in quarter 1, then stays flat. Using the table, which quarter has the bigger effect on losses, and why?",
  "exhibit": {
    "type": "table",
    "head": [
      "Term",
      "Coef",
      "Std err"
    ],
    "rows": [
      [
        "Intercept",
        "0.20",
        "0.05"
      ],
      [
        "Unemployment change, same quarter (pp)",
        "0.02",
        "0.01"
      ],
      [
        "Unemployment change, 1 quarter lag (pp)",
        "0.15",
        "0.04"
      ]
    ]
  },
  "options": [
    {
      "t": "Quarter 2, about 0.30 pp against 0.04 pp in quarter 1",
      "ok": true,
      "why": "Correct. Quarter 2 uses the lag term: 0.15 × 2 = 0.30 pp. Quarter 1 uses the same-quarter term: 0.02 × 2 = 0.04 pp."
    },
    {
      "t": "Quarter 1, about 0.04 pp against 0.30 pp in quarter 2, because the same-quarter term is larger",
      "why": "The same-quarter term is small here, 0.02. The lag term, 0.15, is much bigger. The numbers are the wrong way round."
    },
    {
      "t": "Quarter 1, about 0.30 pp, because losses are booked as soon as jobs fall",
      "why": "That is a belief about booking, not what the model says. In the model, the bigger effect comes one quarter later."
    },
    {
      "t": "Both quarters are equal, because unemployment stops changing after quarter 1",
      "why": "A lag means the effect shows up later, even after unemployment stops changing. The quarters are not equal."
    }
  ],
  "simple": "A lag means the effect shows up later. Here the bigger effect comes one quarter after the jobs change, not in the same quarter.",
  "why": "The lag term multiplies the change from one quarter earlier. So a rise in unemployment in quarter 1 shows up in losses in quarter 2.",
  "atWork": "When losses rise a quarter after unemployment, check the lag terms. A same-quarter view can hide the real timing."
},
{
  "id": "st-109",
  "topic": "st",
  "tier": 1,
  "format": "flaw",
  "card": "st-loss-chain",
  "q": "This is a short stress method note for a loan portfolio. One line has a real problem. Tap that line.",
  "exhibit": {
    "type": "lines",
    "lines": [
      "Scenario: unemployment rises from 4% to 10% over 6 quarters (illustrative).",
      "Horizon: 9 quarters of projected losses, starting in quarter 1.",
      "Portfolio: $800m exposure at default (EAD), with a loss given default (LGD) of 40%.",
      "Probability of default (PD): 3% a year, used as the PD for each of the 9 quarters.",
      "Loss formula: PD × LGD × EAD, worked out for each quarter, then added up.",
      "Capital: the total 9-quarter loss is taken off starting capital. Earnings are left out to keep the example simple."
    ]
  },
  "flaws": [
    {
      "line": 3,
      "why": "A 3% annual PD should not be used for each quarter. Each quarter is only a fraction of a year, so the PD for one quarter is much smaller. Otherwise the losses count the same risk nine times."
    }
  ],
  "simple": "Check the time units. An annual rate must not be used for a quarter without adjusting it. Otherwise the same risk is counted many times.",
  "why": "Losses are only as right as the rates behind them. Use a quarterly PD for each quarter, or split the annual PD across the quarters.",
  "atWork": "Before you use any rate in a quarterly model, check its time unit. Annual, quarterly and monthly rates do not mix."
},
{
  "id": "st-110",
  "topic": "st",
  "tier": 1,
  "format": "num",
  "card": "st-scb",
  "q": "A bank's base forecast has $60m of losses over the test period. The stress scenario has $140m of losses over the same period. How much extra loss does the stress add, in $m?",
  "answer": 80,
  "tol": 0.5,
  "unit": "$m",
  "simple": "Compare the stress result with the base result. The difference is the extra loss that the stress adds.",
  "why": "Extra loss = 140 − 60 = $80m. The $60m would happen even without the stress. Only the $80m is the stress effect.",
  "atWork": "Show the stress result next to the base result. Then readers can see how much worse the stress is."
},
{
  "id": "st-111",
  "topic": "st",
  "tier": 1,
  "format": "coef",
  "card": "st-ppnr",
  "q": "A model predicts quarterly pre-provision net revenue (PPNR) in $m. Net interest income (NII) rises by $10m in a quarter. Other inputs stay the same. Using the table, by how much does PPNR rise?",
  "exhibit": {
    "type": "table",
    "head": [
      "Term",
      "Coef",
      "Std err"
    ],
    "rows": [
      [
        "Intercept",
        "12.0",
        "1.5"
      ],
      [
        "Net interest income change ($m)",
        "0.40",
        "0.05"
      ],
      [
        "Fee income change ($m)",
        "0.30",
        "0.04"
      ]
    ]
  },
  "options": [
    {
      "t": "About $4m, because each $1m of NII adds $0.40m of PPNR",
      "ok": true,
      "why": "Correct. The coefficient is the change in PPNR per $1m. So 0.40 × 10 = $4m. The intercept does not change when NII changes."
    },
    {
      "t": "About $10m, because PPNR moves one for one with interest income",
      "why": "The coefficient is 0.40, not 1. PPNR moves less than NII in this model."
    },
    {
      "t": "About $12m, because the intercept of 12 rises with interest income",
      "why": "The intercept is a fixed starting level. It does not change when NII changes."
    },
    {
      "t": "About $0.4m, because the coefficient is a share of the total revenue",
      "why": "The coefficient is the change in $m of PPNR for each $1m of NII. It is not a share, so multiply it by the change."
    }
  ],
  "simple": "A coefficient tells you how much the result moves for each unit of the input. Multiply the coefficient by the change in the input.",
  "why": "ΔPPNR = 0.40 × ΔNII = 0.40 × 10 = $4m. The intercept and the fee income term stay the same in this case.",
  "atWork": "When you explain a PPNR move, split it into the coefficient and the input change. Then check both steps."
}
);
