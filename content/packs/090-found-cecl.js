// Tier 1 foundation items for CECL, the Current Expected Credit Losses standard (cecl-100 to cecl-111).
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
{
  "id": "cecl-100",
  "topic": "cecl",
  "tier": 1,
  "format": "mcq",
  "card": "cecl-term",
  "q": "A bank makes a 5-year loan today. Under the Current Expected Credit Losses (CECL) standard, when must it record the expected losses on this loan?",
  "options": [
    {
      "t": "On day one, for the losses expected over the whole 5-year life",
      "ok": true,
      "why": "Correct. CECL is a lifetime rule. The bank books its estimate of losses over the full life when the loan starts."
    },
    {
      "t": "Only when a borrower misses a payment, as the old 'incurred loss' rule did",
      "why": "That is the old rule. Under CECL, the bank does not wait for a missed payment before it records losses."
    },
    {
      "t": "At the end of year 5, when the loan is repaid and the losses are known",
      "why": "Waiting for the end means losses are recorded far too late. CECL requires an estimate from the start."
    },
    {
      "t": "Each year, only for the losses expected in that year",
      "why": "This counts one year at a time. CECL counts losses across the full remaining life."
    }
  ],
  "simple": "Under CECL, the bank records its expected loss for the whole life of a loan when the loan starts. It does not wait for trouble.",
  "why": "CECL is a lifetime, forward-looking rule. The estimate uses history, current conditions and a reasonable forecast. It is updated each quarter.",
  "atWork": "When you review an allowance, check that it covers the full remaining life of each loan, not only the next year."
},
{
  "id": "cecl-101",
  "topic": "cecl",
  "tier": 1,
  "format": "num",
  "card": "cecl-methods",
  "q": "A pool of auto loans has a balance of $400m. The expected lifetime loss rate is 1.5% of the balance. What is the allowance for credit losses (ACL) for this pool, in $m?",
  "answer": 6,
  "tol": 0.05,
  "unit": "$m",
  "simple": "A simple loss-rate method multiplies the pool balance by one expected loss rate. The result is the allowance for that pool.",
  "why": "Allowance = loss rate × balance = 0.015 × 400 = $6m. The rate is the lifetime rate, so the result covers the full life of the loans.",
  "atWork": "Start every allowance check with this simple product. Then add any adjustments, and show each one on its own line."
},
{
  "id": "cecl-102",
  "topic": "cecl",
  "tier": 1,
  "format": "num",
  "card": "cecl-methods",
  "q": "A bank has $400m of auto loans on its books. The allowance for credit losses (ACL) for these loans is $6m. What is the net amount of these loans on the balance sheet, in $m?",
  "answer": 394,
  "tol": 0.5,
  "unit": "$m",
  "simple": "The allowance is taken off the loan balance. The balance sheet shows loans after the amount the bank expects to lose.",
  "why": "Net loans = loan balance − allowance = 400 − 6 = $394m. The allowance is a deduction from the loans, not an extra asset.",
  "atWork": "When you read a balance sheet, check whether loans are shown before or after the allowance."
},
{
  "id": "cecl-103",
  "topic": "cecl",
  "tier": 1,
  "format": "mcq",
  "card": "cecl-scenarios",
  "q": "The economic forecast gets worse. The expected loss rate on a $400m pool rises from 1.5% to 2.5%. Which statement is correct?",
  "options": [
    {
      "t": "The allowance rises by $4m, and the increase is booked as an expense now",
      "ok": true,
      "why": "Correct. The change is 1% of $400m = $4m. Under CECL, the bank records the rise when the forecast changes, not later."
    },
    {
      "t": "The allowance does not change until the loans actually default",
      "why": "CECL does not wait for defaults. The rise is booked when the expected loss goes up."
    },
    {
      "t": "The allowance rises by $4m, but it is booked only after the loans are written off",
      "why": "The $4m is booked when the estimate rises. Waiting for write-offs would be the old incurred-loss timing."
    },
    {
      "t": "The allowance falls, because worse conditions push borrowers to repay early",
      "why": "Worse conditions usually raise losses, not lower them. Early repayment is not the main effect in a downturn."
    }
  ],
  "simple": "When the outlook gets worse, the expected loss rises. The allowance goes up at once, and the bank books the extra expense now.",
  "why": "The allowance moves with the forecast. The change is the rate change times the balance: (2.5% − 1.5%) × $400m = $4m.",
  "atWork": "When the forecast worsens, split the allowance change into the rate change and the balance. Show the forecast driver for each."
},
{
  "id": "cecl-104",
  "topic": "cecl",
  "tier": 1,
  "format": "mcq",
  "card": "cecl-methods",
  "q": "A bank puts prime and subprime auto loans into one pool with one loss rate. What is the main problem with this choice?",
  "options": [
    {
      "t": "The average rate hides that subprime loans lose much more, so the pool is misjudged",
      "ok": true,
      "why": "Correct. Loans in one pool should share similar risk. Mixing them hides the high-risk group behind an average."
    },
    {
      "t": "Pooling does not change any numbers, so the choice does not matter",
      "why": "Pooling does change the numbers, because each pool gets its own loss rate. The choice matters."
    },
    {
      "t": "One big pool always gives a lower allowance, so it is the safest choice",
      "why": "A bigger pool does not reduce risk. The average can hide high-risk loans and make the allowance too low."
    },
    {
      "t": "Each pool must hold exactly one loan, so the bank needs thousands of pools",
      "why": "Pools group loans that share similar risk. They do not need to hold one loan each."
    }
  ],
  "simple": "Pool loans that share similar risk. Mixing very different loans gives one average rate that fits neither group well.",
  "why": "The loss rate should match the risk of the loans in the pool. If the group is too mixed, the rate is wrong for both kinds of loan.",
  "atWork": "Before you accept a pool, check that its loans have similar risk drivers, such as credit score or loan type."
},
{
  "id": "cecl-105",
  "topic": "cecl",
  "tier": 1,
  "format": "num",
  "card": "cecl-methods",
  "q": "A bank has two pools. Pool A has a $200m balance and a 1% loss rate. Pool B has a $300m balance and a 4% loss rate. What is the total allowance, in $m?",
  "answer": 14,
  "tol": 0.05,
  "unit": "$m",
  "simple": "Work out the allowance for each pool, then add them up. Each pool uses its own loss rate.",
  "why": "Pool A: 0.01 × 200 = $2m. Pool B: 0.04 × 300 = $12m. Total = $14m. A simple average of 1% and 4% is 2.5%. That would give $12.5m, which is wrong because the pools differ in size.",
  "atWork": "Compute the allowance pool by pool, then total. Do not apply one blended rate to the whole book."
},
{
  "id": "cecl-106",
  "topic": "cecl",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "The model does not capture a new loan program that loosened lending standards. The team adds a qualitative (Q) factor to one pool. A Q-factor is a manual adjustment. What is its purpose?",
  "options": [
    {
      "t": "To add a documented adjustment for a risk the model does not capture",
      "ok": true,
      "why": "Correct. A Q-factor covers a known risk the model misses. It must be documented, and it should be reviewed over time."
    },
    {
      "t": "To replace the model entirely, so the model is no longer needed",
      "why": "A Q-factor is an adjustment on top of the model. It does not replace the model."
    },
    {
      "t": "To cover the gap between the loan's interest rate and the market rate",
      "why": "That is a pricing question. A Q-factor is about expected credit losses."
    },
    {
      "t": "To record a loan write-off once the loan is judged uncollectable",
      "why": "That is a charge-off. A Q-factor adjusts the allowance estimate, and it does not record a write-off."
    }
  ],
  "simple": "A Q-factor adds a documented extra amount for a risk the model cannot see. It covers gaps in the model, not the whole estimate.",
  "why": "Q-factors are for risks like new policies or data gaps. They are judgment, so they need a clear reason and a written record.",
  "atWork": "For every Q-factor, write down the risk, the reason, the size, and when it will be reviewed. Be ready to defend each one."
},
{
  "id": "cecl-107",
  "topic": "cecl",
  "tier": 1,
  "format": "num",
  "card": null,
  "q": "In one year, a bank charges off $5m of auto loans. It later recovers $1m of that amount. The average loan balance is $400m. What is the net charge-off rate, in %?",
  "answer": 1,
  "tol": 0.05,
  "unit": "%",
  "simple": "Net charge-offs are charge-offs minus recoveries. Divide that by the average balance to get the rate.",
  "why": "Net charge-offs = 5 − 1 = $4m. Rate = 4 ÷ 400 = 0.01, which is 1.0%.",
  "atWork": "When you compare losses across pools, use the net charge-off rate. Raw dollar amounts depend on pool size."
},
{
  "id": "cecl-108",
  "topic": "cecl",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "A bank books a $2m provision for credit losses this quarter. Which statement describes what the provision does?",
  "options": [
    {
      "t": "It adds to the allowance and is an expense on the income statement",
      "ok": true,
      "why": "Correct. The provision raises the allowance and reduces profit in the same amount. It is not a cash payment."
    },
    {
      "t": "It removes a loan from the books, once the loan is judged uncollectable",
      "why": "That describes a charge-off. A provision adds to the allowance, and it does not remove a loan."
    },
    {
      "t": "It pays cash to the borrower to cover the default",
      "why": "A provision is an accounting entry. It is not a cash payment to anyone."
    },
    {
      "t": "It reduces the allowance, because the bank now expects fewer losses",
      "why": "A provision raises the allowance. A fall in the allowance comes from charge-offs or lower expected losses."
    }
  ],
  "simple": "A provision is money set aside for expected losses. It goes into the allowance and reduces profit at the same time.",
  "why": "Provision is the expense. The allowance is the balance-sheet reserve built up from provisions. Charge-offs then use up that reserve.",
  "atWork": "When profit falls because of losses, check whether the drop is a provision (an expense) or a charge-off (a use of the reserve)."
},
{
  "id": "cecl-109",
  "topic": "cecl",
  "tier": 1,
  "format": "coef",
  "card": "cecl-scenarios",
  "q": "A model sets the expected loss rate in percentage points (pp) from the unemployment forecast. Unemployment is forecast to rise by 2 points. The pool balance is $500m. Using the table, what is the change in the allowance?",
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
        "0.80",
        "0.10"
      ],
      [
        "Unemployment change (pp)",
        "0.25",
        "0.05"
      ]
    ]
  },
  "options": [
    {
      "t": "The loss rate rises 0.5 points, so the allowance rises about $2.5m",
      "ok": true,
      "why": "Correct. 0.25 × 2 = 0.5 points. Then 0.5% of $500m = $2.5m. The intercept does not change with the unemployment forecast."
    },
    {
      "t": "The loss rate rises 2 points, so the allowance rises about $10m",
      "why": "The coefficient is 0.25, so a 2-point rise gives only 0.5 points, not 2 points."
    },
    {
      "t": "The loss rate rises 0.25 points, so the allowance rises about $1.25m",
      "why": "This forgets the 2-point change in unemployment. The coefficient must be multiplied by the change."
    },
    {
      "t": "The loss rate rises 0.5 points, so the allowance rises about $0.5m",
      "why": "The rate change is right, but the balance is forgotten. A rate of 0.5% on $500m is $2.5m."
    }
  ],
  "simple": "Multiply the coefficient by the change in the input to get the change in the loss rate. Then apply that rate to the balance.",
  "why": "Δrate = 0.25 × 2 = 0.5 pp. Δallowance = 0.005 × 500 = $2.5m. The intercept sets the level, but it does not change with the forecast move.",
  "atWork": "When an allowance move comes from a model, write the chain out: input change, times coefficient, times balance. Check each step."
},
{
  "id": "cecl-110",
  "topic": "cecl",
  "tier": 1,
  "format": "mcq",
  "card": "cecl-term",
  "q": "Two auto loans have the same credit risk. Loan X has 1 year left. Loan Y has 5 years left. Under CECL, which loan needs the bigger allowance?",
  "options": [
    {
      "t": "Loan Y, because more years of possible defaults add up to a larger expected loss",
      "ok": true,
      "why": "Correct. CECL covers the whole remaining life. A longer loan has more time for losses, so it needs a larger allowance."
    },
    {
      "t": "Both need the same allowance, since they have the same credit risk",
      "why": "The same risk per year is not the same risk over the life. Remaining time matters under CECL."
    },
    {
      "t": "Loan X, because its loss is booked sooner, so it needs more allowance now",
      "why": "Booking sooner does not raise the total. The allowance depends on the expected life loss."
    },
    {
      "t": "Loan X, because short loans are riskier for each dollar lent",
      "why": "Each year of a short loan carries no extra risk here. The longer loan has more years of exposure."
    }
  ],
  "simple": "Under CECL, the allowance covers losses for the whole life of each loan. A longer loan has more years of risk, so it needs more.",
  "why": "Lifetime loss depends on the risk per year times the number of years at risk. Remaining term is a key driver in the CECL allowance.",
  "atWork": "When an allowance looks low for long loans, check whether the pool uses remaining life, not only the next year's loss."
},
{
  "id": "cecl-111",
  "topic": "cecl",
  "tier": 1,
  "format": "flaw",
  "card": null,
  "q": "This is a short allowance memo for an auto loan pool. One line has a real problem. Tap that line.",
  "exhibit": {
    "type": "lines",
    "lines": [
      "Pool: auto loans with a $400m balance, grouped by credit score band (illustrative).",
      "Method: lifetime loss rate of 1.5% applied to the pool balance.",
      "Allowance before the Q-factor: $6.0m (1.5% × $400m).",
      "Q-factor: +0.2% of balance for a new loan program the model does not see, so $0.8m.",
      "This quarter's $2.0m of charge-offs are added to the allowance, giving $8.8m.",
      "The Q-factor was reviewed and approved by the credit committee before use."
    ]
  },
  "flaws": [
    {
      "line": 4,
      "why": "Charge-offs reduce the allowance. They use up reserves that were already set aside. Adding them makes the reserve grow for the wrong reason."
    }
  ],
  "simple": "Charge-offs take money out of the allowance. They do not add to it. Check which direction each entry moves the reserve.",
  "why": "Allowance roll-forward: opening + provision − charge-offs + recoveries = closing. Provisions add to the allowance, and charge-offs reduce it.",
  "atWork": "When you review a memo, check the direction of each entry. Provisions raise the allowance. Charge-offs lower it."
}
);
