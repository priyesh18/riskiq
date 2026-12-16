// Foundation (tier 1) bank financials items. Plain English on purpose.
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
{
  "id": "fin-100",
  "topic": "fin",
  "tier": 1,
  "format": "num",
  "card": "fin-pnl",
  "q": "A bank earns $500m of interest from loans. It pays $200m of interest on deposits. It earns $60m of fees and spends $250m on expenses. What is pre-provision profit (profit before loan loss provisions), in $m?",
  "answer": 110,
  "tol": 0.5,
  "unit": "$m",
  "simple": "Pre-provision profit is what the bank earns before it sets money aside for future loan losses. Add interest income and fees, then subtract interest paid and expenses.",
  "why": "Net interest income = 500 − 200 = 300. Add fees: 300 + 60 = 360. Subtract expenses: 360 − 250 = 110. Provisions come after this line.",
  "atWork": "Start every earnings check here. It shows whether core business earns enough to absorb a jump in losses."
},
{
  "id": "fin-101",
  "topic": "fin",
  "tier": 1,
  "format": "num",
  "card": "fin-pnl",
  "q": "A bank has pre-tax profit of $300m. The tax rate is 20% (illustrative). What is its net income, in $m?",
  "answer": 240,
  "tol": 0.5,
  "unit": "$m",
  "simple": "Tax takes a share of pre-tax profit. Subtract the tax from pre-tax profit to get net income.",
  "why": "Tax = 20% × 300 = $60m. Net income = 300 − 60 = $240m.",
  "atWork": "When you move from pre-tax profit to capital, apply the tax step. Then check which line you are reading."
},
{
  "id": "fin-102",
  "topic": "fin",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "A customer puts $1,000 into a savings account at the bank. For the bank, what kind of item is this $1,000?",
  "options": [
    {
      "t": "An asset, because the bank now holds $1,000 of cash it can use.",
      "why": "The cash is an asset, but the matching promise to repay the customer is a liability. Both sides are recorded."
    },
    {
      "t": "A liability, because the bank owes that money back to the customer.",
      "ok": true,
      "why": "Correct. Liabilities are what the bank owes. Deposits are money owed to customers, so they are liabilities."
    },
    {
      "t": "Equity, because the customer now owns a share of the bank.",
      "why": "A depositor is a lender to the bank, not an owner. Owners hold equity; depositors hold a claim to repayment."
    },
    {
      "t": "Income, because the bank can lend the money out and earn interest on the loan it makes.",
      "why": "Lending the money may earn income later. The deposit itself is not income when it arrives."
    }
  ],
  "simple": "On a bank's balance sheet, liabilities are what the bank owes. Assets are what it owns or is owed. Deposits are liabilities.",
  "why": "The cash is an asset, but the promise to repay the customer is a liability. Deposits are how the bank pays for its assets.",
  "atWork": "When you read a bank balance sheet, match each asset to the money that funds it. Deposits and debt are the main funding."
},
{
  "id": "fin-103",
  "topic": "fin",
  "tier": 1,
  "format": "mcq",
  "card": "fin-capital",
  "q": "A bank has total assets of $100bn and total liabilities of $91.5bn. What is its equity?",
  "options": [
    {
      "t": "$91.5bn, because equity is the total of everything the bank owes to its creditors.",
      "why": "That is the liabilities figure. Equity is what is left after liabilities are paid from assets."
    },
    {
      "t": "$8.5bn, because equity is what remains after assets pay off liabilities.",
      "ok": true,
      "why": "Correct. Equity = assets − liabilities = $100bn − $91.5bn = $8.5bn. It is the first layer to absorb a loss."
    },
    {
      "t": "$100bn, because equity equals the total of everything the bank owns.",
      "why": "That is the assets figure. Equity also depends on what the bank owes."
    },
    {
      "t": "$191.5bn, because equity is the sum of assets and liabilities, which together show the bank's full size.",
      "why": "Adding assets and liabilities does not give equity. Equity is the difference between them."
    }
  ],
  "simple": "Equity is the owners' share of a bank. It equals total assets minus total liabilities. It is the first layer to absorb losses.",
  "why": "$100bn − $91.5bn = $8.5bn. Equity is the owners' cushion, and losses reduce it before they reach depositors.",
  "atWork": "On any balance sheet you review, check that assets minus liabilities equals equity. A small gap often means a missing line."
},
{
  "id": "fin-104",
  "topic": "fin",
  "tier": 1,
  "format": "flaw",
  "card": "fin-pnl",
  "q": "Excerpt from a quarterly earnings memo for a regional bank. Tap every line with a real problem.",
  "exhibit": {
    "type": "lines",
    "lines": [
      "Net interest income (NII) was $1,200m, up from $1,150m last quarter.",
      "Noninterest income was $300m, mostly card fees.",
      "Noninterest expense was $900m, and provision expense was $150m.",
      "Pre-provision profit: $1,200m + $300m − $900m = $700m.",
      "Net charge-offs were $120m, so the $150m provision built some reserve.",
      "Common equity tier 1 (CET1) ratio was 10.2%, up from 9.9%."
    ]
  },
  "flaws": [
    {
      "line": 3,
      "why": "The sum is $600m, not $700m. $1,200m + $300m = $1,500m, and minus $900m is $600m. Re-check every total from its parts."
    }
  ],
  "simple": "Pre-provision profit adds income and subtracts expenses. Here the sum is off by $100m, so the memo misstates profit.",
  "why": "1,200 + 300 − 900 = 600. A $100m error like this can turn a fall into a rise in the memo.",
  "atWork": "Before you send an earnings table, recompute each total from its parts. Compare the result with the reported figure."
},
{
  "id": "fin-105",
  "topic": "fin",
  "tier": 1,
  "format": "num",
  "card": "fin-capital",
  "q": "A bank has common equity tier 1 (CET1) capital of $12bn. Its risk-weighted assets (RWA) total $150bn. What is its CET1 ratio, in %?",
  "answer": 8,
  "tol": 0.05,
  "unit": "%",
  "simple": "The CET1 ratio divides the bank's strongest capital by its risk-weighted assets. Risk-weighted assets count each holding by how risky it is.",
  "why": "CET1 ratio = CET1 ÷ RWA = 12 ÷ 150 = 0.08, so 8.0%. A higher ratio means more capital for each unit of risk.",
  "atWork": "Show the CET1 ratio by quarter in every stress run, with both the capital and the RWA it uses."
},
{
  "id": "fin-106",
  "topic": "fin",
  "tier": 1,
  "format": "num",
  "card": "fin-capital",
  "q": "A bank has common equity tier 1 (CET1) capital of $12bn and risk-weighted assets (RWA) of $150bn. It takes an after-tax loss of $1.5bn, and RWA stay the same. What is the new CET1 ratio, in %?",
  "answer": 7,
  "tol": 0.05,
  "unit": "%",
  "simple": "A loss cuts CET1 capital, because losses reduce equity. The ratio then falls, even when the bank's size does not change.",
  "why": "New CET1 = 12 − 1.5 = $10.5bn. Ratio = 10.5 ÷ 150 = 0.07, so 7.0%. The ratio fell by 1 point, from 8.0%.",
  "atWork": "In a stress run, trace each quarter's loss into CET1 before you show a ratio."
},
{
  "id": "fin-107",
  "topic": "fin",
  "tier": 1,
  "format": "num",
  "card": "fin-capital",
  "q": "A bank holds $100m of loans with a 100% risk weight and $50m of loans with a 50% risk weight. A risk weight shows how much each dollar counts toward risk-weighted assets (RWA). What are the bank's RWA, in $m?",
  "answer": 125,
  "tol": 0.5,
  "unit": "$m",
  "simple": "Multiply each amount by its risk weight. Then add the results. Safer loans count for less.",
  "why": "RWA = 100 × 100% + 50 × 50% = 100 + 25 = $125m. The $150m of loans counts as only $125m of risk.",
  "atWork": "When RWA change in a stress test, check whether the loan amounts moved or the risk weights moved."
},
{
  "id": "fin-108",
  "topic": "fin",
  "tier": 1,
  "format": "num",
  "card": null,
  "q": "A bank has annual net interest income (NII) of $3,200m. Its average earning assets are $100bn. What is its net interest margin (NIM), in %?",
  "answer": 3.2,
  "tol": 0.02,
  "unit": "%",
  "simple": "Net interest margin (NIM) shows how much a bank earns on the assets that pay interest. It divides net interest income by those assets.",
  "why": "NIM = NII ÷ average earning assets = $3,200m ÷ $100,000m = 0.032, so 3.2%. Earning assets are the loans and securities that earn interest.",
  "atWork": "Track NIM with its drivers: loan yields, deposit costs and the mix of assets. A falling NIM needs a clear cause."
},
{
  "id": "fin-109",
  "topic": "fin",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "A bank's net interest margin (NIM) falls from 3.4% to 3.2%, while its loans grow. What does the falling NIM tell you?",
  "options": [
    {
      "t": "Each dollar of earning assets earns less spread, though there are more of them",
      "ok": true,
      "why": "Correct. NIM is the spread per dollar of earning assets. Growth can raise total interest income while NIM still falls."
    },
    {
      "t": "Net income must have fallen, because NIM is the same as profit",
      "why": "NIM is not profit. It is the spread on earning assets, before expenses and losses."
    },
    {
      "t": "Loan losses rose, because NIM always moves in step with provisions",
      "why": "NIM and provisions are separate lines. A falling NIM does not by itself show higher losses."
    },
    {
      "t": "The loan growth must be wrong, because NIM cannot fall when loans grow",
      "why": "NIM can fall while loans grow. Growth adds dollars, but each dollar can earn less spread."
    }
  ],
  "simple": "Net interest margin (NIM) measures the spread a bank earns on its earning assets. A falling NIM means the spread got thinner.",
  "why": "A fall from 3.4% to 3.2% means each $100 of earning assets earns $0.20 less net interest. Volume growth can still raise total dollars.",
  "atWork": "When net interest income rises but NIM falls, split the change into volume growth and margin change."
},
{
  "id": "fin-110",
  "topic": "fin",
  "tier": 1,
  "format": "coef",
  "card": "fin-pnl",
  "q": "The table shows two quarters of a bank's income statement. Pre-tax profit fell by $30m. Which statement is correct?",
  "exhibit": {
    "type": "table",
    "head": [
      "Line item ($m)",
      "Q1",
      "Q2"
    ],
    "rows": [
      [
        "Interest income",
        "900",
        "930"
      ],
      [
        "Interest expense",
        "300",
        "360"
      ],
      [
        "Net interest income",
        "600",
        "570"
      ],
      [
        "Fee income",
        "150",
        "150"
      ],
      [
        "Expenses",
        "400",
        "400"
      ],
      [
        "Provision for loan losses",
        "50",
        "50"
      ],
      [
        "Pre-tax profit",
        "300",
        "270"
      ]
    ]
  },
  "options": [
    {
      "t": "Fees fell, which explains the whole $30m drop in profit for the quarter",
      "why": "Fee income is 150 in both quarters. It did not fall, so it cannot explain the drop."
    },
    {
      "t": "Provisions rose by $30m, which is the entire reason profit fell this quarter",
      "why": "Provisions are 50 in both quarters. They did not rise at all."
    },
    {
      "t": "Net interest income fell $30m, because interest paid rose more",
      "ok": true,
      "why": "Correct. Interest expense rose 360 − 300 = 60. Interest income rose 930 − 900 = 30. So net interest income fell 30."
    },
    {
      "t": "Expenses rose by $30m, so costs explain the drop",
      "why": "Expenses are 400 in both quarters. Only interest expense moved."
    }
  ],
  "simple": "Read the income statement line by line. Find the line that changed and check its size. Interest paid rose faster than interest earned.",
  "why": "Net interest income (NII) fell by 30, while fees, expenses and provisions did not change. So the whole $30m drop in profit comes from NII.",
  "atWork": "When profit moves, compare each line between periods. Name the line before you explain the cause."
}
);
