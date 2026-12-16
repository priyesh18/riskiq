// Foundation (tier 1) risk items. Plain English on purpose.
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.cards.push(
{
  "id": "risk-foundation",
  "topic": "risk",
  "title": "VaR, stress tests, concentration and liquidity",
  "slides": [
    {
      "h": "What VaR means",
      "b": "**Value at risk (VaR)** is a loss number for a set time. A 99% one-day VaR of $10m means: on about 99 days in 100, the loss should be under $10m. On 1 day in 100, it can be bigger."
    },
    {
      "h": "VaR versus a stress test",
      "b": "VaR is built from recent, ordinary price moves. A **stress test** asks what happens if one bad event happens, like rates jumping 3 points. They answer different questions, so use both."
    },
    {
      "h": "Concentration risk",
      "b": "Many unrelated loans spread the risk. If most loans depend on one industry, one shock can hit them all together. This is **concentration risk**. Spread loans across different industries to reduce it."
    },
    {
      "h": "Liquidity risk",
      "b": "**Liquidity risk** is the risk that cash leaves faster than assets can be turned into cash. If deposits leave quickly, the bank may have to sell assets at a loss."
    }
  ]
}
);
self.RISKIQ.items.push(
{
  "id": "risk-100",
  "topic": "risk",
  "tier": 1,
  "format": "mcq",
  "card": "risk-var",
  "q": "A bank reports a 99% one-day value at risk (VaR) of $10m. Which statement is correct?",
  "options": [
    {
      "t": "On about 1 day in 100, the loss could be more than $10m",
      "ok": true,
      "why": "Correct. A 99% VaR means losses above it should happen on about 1% of days. It does not give the size of those bad days."
    },
    {
      "t": "The bank will lose at most $10m on any day",
      "why": "VaR is not a cap. Losses above $10m are expected on about 1 day in 100."
    },
    {
      "t": "The bank will lose $10m on 99 days out of 100",
      "why": "VaR is a limit, not a typical loss. Most days lose much less than $10m, and the loss is not fixed at $10m."
    },
    {
      "t": "The bank's worst loss over any year will be about $10m, and it will not go past that",
      "why": "VaR is for one day, not for a year. It also does not say how big the worst day could be."
    }
  ],
  "simple": "A 99% one-day VaR of $10m means the loss should be under $10m on about 99 days in 100. On the other days it can be more.",
  "why": "VaR is a threshold for one day. Under normal assumptions, losses beyond it should occur about 1% of days. It says nothing about how large those losses are.",
  "atWork": "When you read a VaR number, ask how often it has been broken, and how large the worst breaks were."
},
{
  "id": "risk-101",
  "topic": "risk",
  "tier": 1,
  "format": "mcq",
  "card": "risk-var",
  "q": "A bank runs a VaR model and a stress test. The stress test asks what happens if rates jump 3 points in one month. What is the key difference?",
  "options": [
    {
      "t": "VaR uses recent normal moves; a stress test uses one bad event",
      "ok": true,
      "why": "Correct. VaR looks at typical moves in the data. A stress test follows a chosen shock and shows its effect, even if it has not happened before."
    },
    {
      "t": "VaR is an exact forecast of the loss; a stress test is only a guess",
      "why": "Neither is exact. VaR is a statistical estimate, and a stress test is a scenario. Both need judgment."
    },
    {
      "t": "The stress test always gives a smaller loss than VaR",
      "why": "There is no such rule. A stress test is often set to be harsher than normal moves, so its loss can be larger."
    },
    {
      "t": "They answer the same question, so one can replace the other",
      "why": "They answer different questions. A bank that uses only VaR can miss a shock that never appears in its recent data."
    }
  ],
  "simple": "VaR looks at normal recent moves. A stress test asks what a specific bad event would cost. Banks use both.",
  "why": "VaR is a statistical view of typical bad days. A stress test is a chosen scenario. A rate jump of 3 points may be rare, so VaR can miss it.",
  "atWork": "Before you trust a VaR number, run a stress test on the same book with a shock that VaR does not see."
},
{
  "id": "risk-102",
  "topic": "risk",
  "tier": 1,
  "format": "num",
  "card": "risk-foundation",
  "q": "A bank has $400m of loans. Energy companies owe $200m. Other sectors owe the rest. A shock causes a 30% loss on the energy loans and no loss on the others. What is the loss as a share of the whole book, in %? (Illustrative numbers.)",
  "answer": 15,
  "tol": 0.2,
  "unit": "%",
  "simple": "Find the loss in dollars on the energy loans. Then divide by the whole book. One big sector can drive the whole result.",
  "why": "Energy loss = 30% × 200 = $60m. Share of the book = 60 ÷ 400 = 0.15, so 15%. If the same $400m were spread over four equal sectors, one shock would hit only a quarter of the book.",
  "atWork": "In every portfolio review, show the share of the largest sector and the loss if that sector is hit."
},
{
  "id": "risk-103",
  "topic": "risk",
  "tier": 1,
  "format": "mcq",
  "card": "risk-foundation",
  "q": "Bank A lends only to one industry. Bank B lends the same total amount to five unrelated industries, equal in size. Which bank is more diversified?",
  "options": [
    {
      "t": "Bank B, since a shock in one industry hits only one-fifth of its loans",
      "ok": true,
      "why": "Correct. Spreading loans across unrelated sources limits how much any one shock can hurt."
    },
    {
      "t": "Bank A, since it knows its one industry very well",
      "why": "Knowledge of a sector helps pricing, but it does not spread the risk. One bad event in that industry hits all of Bank A's loans."
    },
    {
      "t": "Both are equally diversified, since they lend the same total amount",
      "why": "Same total does not mean same spread. Diversification depends on how many unrelated sources the loans come from."
    },
    {
      "t": "Bank B, since it has five times as many borrowers, so losses always fall to zero",
      "why": "More borrowers help, but they do not remove losses. A shock across all five industries can still cause losses."
    }
  ],
  "simple": "Diversification means spreading loans across unrelated sources. One bad event then hits only part of the book.",
  "why": "Bank B's loans are split over five unrelated industries. A shock to one industry reduces Bank B's loss by much more than Bank A's.",
  "atWork": "When reviewing a loan book, ask: how many unrelated sources are there? Two loans in the same sector are not really two sources."
},
{
  "id": "risk-104",
  "topic": "risk",
  "tier": 1,
  "format": "mcq",
  "card": "risk-credit-liq",
  "q": "A bank holds mostly 10-year loans. Its money comes mostly from deposits that can leave within days. Many depositors start to withdraw. What is the main risk?",
  "options": [
    {
      "t": "Liquidity risk: the bank may have to sell loans at a loss to pay withdrawals",
      "ok": true,
      "why": "Correct. The bank cannot quickly turn its long loans into cash, so a fast outflow forces sales at a discount."
    },
    {
      "t": "Credit risk: borrowers will stop paying because of the withdrawals",
      "why": "Withdrawals do not change borrowers' ability to pay. Credit risk is about borrowers, not depositors."
    },
    {
      "t": "Market risk: the bank's share price falls, so depositors leave",
      "why": "A falling share price can follow a run, but it is a result, not the main risk. The core issue is cash needs."
    },
    {
      "t": "Operational risk: the bank's computer systems fail under heavy traffic",
      "why": "System failures are a real risk, but they are not what makes a run on deposits dangerous here."
    }
  ],
  "simple": "Deposits can leave in days, but long loans take years to pay off. If cash leaves fast, the bank may sell loans at a loss.",
  "why": "Liquidity risk is the gap between when cash is needed and when assets can be turned into cash. Long loans and fast deposits create a large gap.",
  "atWork": "In a liquidity stress test, compare the cash that can leave in a week with the cash or easy-to-sell assets the bank holds."
},
{
  "id": "risk-105",
  "topic": "risk",
  "tier": 1,
  "format": "num",
  "card": "risk-irrbb-capital",
  "q": "A bank has $1,000m of fixed-rate loans that pay 4% a year. The loans are paid for by $1,000m of deposits. The deposits cost 1% a year now, and 2% after rates rise. The loan rates stay fixed. How much yearly income does the bank lose, in $m? (Illustrative numbers.)",
  "answer": 10,
  "tol": 0.1,
  "unit": "$m",
  "simple": "The loans still pay 4%. The deposits now cost 1% more. On $1,000m, that is $10m a year lost.",
  "why": "Loan income stays at 4% × 1,000 = $40m. Deposit cost rises from 1% × 1,000 = $10m to 2% × 1,000 = $20m. Income falls from 40 − 10 = 30 to 40 − 20 = 20. Loss = $10m.",
  "atWork": "For a fixed-rate loan book, compute the income change using the new deposit cost, while the loan income stays the same."
},
{
  "id": "risk-106",
  "topic": "risk",
  "tier": 1,
  "format": "mcq",
  "card": "risk-irrbb-capital",
  "q": "Rates rise. Which loan book loses more income: fixed-rate loans, or floating-rate loans (rates that move with the market)? Both are paid for by deposits that now cost more.",
  "options": [
    {
      "t": "Fixed-rate loans, since their rate stays put while the deposit cost rises",
      "ok": true,
      "why": "Correct. Floating loans reset to higher rates, so their income rises too. Fixed loans do not, so the bank loses the gap."
    },
    {
      "t": "Floating-rate loans, since their rates change and the bank can lose on each change",
      "why": "Floating loans reset with rates. That usually protects income, though a delay or a cap can still cause a loss."
    },
    {
      "t": "They lose the same, since the deposit cost rises in both cases",
      "why": "The loan side differs. Income from floating loans rises with rates. Income from fixed loans does not."
    },
    {
      "t": "Neither, since higher rates always raise a bank's income",
      "why": "Higher rates help only when loans reset faster than deposits. Fixed loans with rising deposit costs lose income."
    }
  ],
  "simple": "Fixed-rate loans keep the same income when rates rise. But the deposits that pay for them cost more. That gap is the loss.",
  "why": "Income change = change in loan income minus change in deposit cost. Fixed loans have zero change in loan income, so the whole deposit cost increase hits the bank.",
  "atWork": "For each loan book, split the balance into fixed and floating. Then ask how much of the fixed part faces a higher funding cost."
},
{
  "id": "risk-107",
  "topic": "risk",
  "tier": 1,
  "format": "coef",
  "card": "risk-irrbb-capital",
  "q": "Rates rise 1 percentage point. Using the table, what happens to the bank's net interest income over the next year? (Illustrative numbers.)",
  "exhibit": {
    "type": "table",
    "head": [
      "Item",
      "Amount ($m)"
    ],
    "rows": [
      [
        "Assets that change their rate within a year",
        "300"
      ],
      [
        "Funding that changes its cost within a year",
        "500"
      ]
    ]
  },
  "options": [
    {
      "t": "It falls about $2m, because more funding than assets resets to the higher rate",
      "ok": true,
      "why": "Correct. Net change = (300 − 500) × 1% = −$2m. More funding costs rise than income rises."
    },
    {
      "t": "It rises about $2m, because higher rates always help a bank",
      "why": "The change depends on which side resets more. Here the funding side resets more, so income falls."
    },
    {
      "t": "It falls about $8m, because the whole $800m is hit",
      "why": "The $300m of assets resets upward and helps. Only the gap of $200m counts."
    },
    {
      "t": "It does not change, because the assets and funding are different items",
      "why": "Both sides are exposed to the rate change. Their difference is the effect."
    }
  ],
  "simple": "Compare what resets on each side. The part of funding that resets and is not matched by assets that reset is the exposure.",
  "why": "Assets resetting: 300. Funding resetting: 500. Gap = 300 − 500 = −200. A 1% rise changes income by −200 × 1% = −$2m.",
  "atWork": "Build a simple reset table for each rate scenario. Check which side resets more."
},
{
  "id": "risk-108",
  "topic": "risk",
  "tier": 1,
  "format": "flaw",
  "card": "risk-var",
  "q": "This is a short risk note for a bank. Tap every line that has a real problem.",
  "exhibit": {
    "type": "lines",
    "lines": [
      "Desk VaR report: 1-day, 99% confidence, as of 31 March (illustrative).",
      "VaR is $12m, using 500 days of past price moves.",
      "Losses above $12m are expected on about 1 day in 100.",
      "A stress test of a 3-point rate jump shows a $30m loss.",
      "The top 5 borrowers hold 40% of loans, so concentration risk is low.",
      "Because VaR is low, the bank has no liquidity risk."
    ]
  },
  "flaws": [
    {
      "line": 4,
      "why": "Five borrowers holding 40% of loans is a high concentration. One default could hurt a lot. The number does not show low risk."
    },
    {
      "line": 5,
      "why": "VaR does not measure liquidity. A bank can have a low VaR and still be unable to pay withdrawals quickly."
    }
  ],
  "simple": "A concentrated loan book is risky, and VaR does not measure cash needs. Check what each number can and cannot show.",
  "why": "The VaR line and the stress line are normal. A stress loss that is larger than VaR is common. The two flawed lines call high concentration low, and use VaR to rule out liquidity risk.",
  "atWork": "Before you read a risk number, check which risk it measures. VaR does not show concentration or liquidity."
},
{
  "id": "risk-109",
  "topic": "risk",
  "tier": 1,
  "format": "mcq",
  "card": "risk-credit-liq",
  "q": "Two loan groups look unrelated in calm years. In a crisis, both lose money at the same time. What is the main lesson?",
  "options": [
    {
      "t": "Links between groups can grow in a crisis, so the benefit of spreading risk can shrink",
      "ok": true,
      "why": "Correct. In calm years, the groups seem to move apart. In a crisis, they often move together, so the spread helps less."
    },
    {
      "t": "Two unrelated groups are always safe, so no more checks are needed",
      "why": "Links are not fixed. They can grow in a stress, so the groups need checks too."
    },
    {
      "t": "The bank should hold only one group, since a single group is easier to watch",
      "why": "Easier to watch does not mean less risk. One group concentrates the losses instead of spreading them."
    },
    {
      "t": "The crisis proves that the calm-year data was wrong, so the bank should ignore it",
      "why": "The calm-year data was not wrong. It simply did not show the links that appear in a stress."
    }
  ],
  "simple": "Spreading risk works less well in a crisis. Groups that look unrelated in calm years can move together under stress.",
  "why": "Diversification depends on how loans move together. Calm-year data can understate that link. Test the portfolio under stress to see the real spread.",
  "atWork": "Test the diversification benefit in a stress scenario, not only in the recent data."
},
{
  "id": "risk-110",
  "topic": "risk",
  "tier": 1,
  "format": "num",
  "card": "risk-credit-liq",
  "q": "A bank has $100m of cash and $80m of bonds. If it sells the bonds quickly, it gets 95% of their value. In one week, depositors withdraw $200m. How much short of cash is the bank, in $m? (Illustrative numbers.)",
  "answer": 24,
  "tol": 0.5,
  "unit": "$m",
  "simple": "Add the cash and the cash from selling the bonds. Then subtract this from the withdrawals.",
  "why": "Cash from bonds = 0.95 × 80 = $76m. Total cash = 100 + 76 = $176m. Shortfall = 200 − 176 = $24m. The bank must find $24m from other sales or new funding.",
  "atWork": "In a liquidity check, count easy-to-sell assets at what a quick sale would bring. Compare the total with the stress outflow."
}
);
