// Tier 1 foundation items for macroeconomics (macro-100 to macro-111).
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
{
  "id": "macro-100",
  "topic": "macro",
  "tier": 1,
  "format": "mcq",
  "card": "macro-gdp",
  "q": "Nominal gross domestic product (GDP) grew 6% in a year. Prices rose 4% over the same year. Roughly how fast did real GDP grow?",
  "options": [
    {
      "t": "About 2%, because real GDP takes out price rises",
      "ok": true,
      "why": "Correct. Real growth is roughly nominal growth minus inflation: 6% − 4% = 2%. It measures the amount of output, not the money value."
    },
    {
      "t": "About 6%, because nominal growth is what counts for loans",
      "why": "Nominal growth includes higher prices. Real growth shows how much more was actually produced."
    },
    {
      "t": "About 10%, because the two growth rates add together",
      "why": "Growth rates do not add like this. Inflation is taken away from nominal growth, not added to it."
    },
    {
      "t": "About 4%, because real growth always equals the rise in prices",
      "why": "Real growth is not the price rise. It is the nominal rise with the price rise removed."
    }
  ],
  "simple": "Nominal GDP is measured in today's dollars. Real GDP takes out price rises, so it shows how much more was actually made.",
  "why": "Real growth ≈ nominal growth − inflation. The exact version divides the two growth factors: 1.06 / 1.04 − 1 ≈ 1.9%, close to 2%.",
  "atWork": "When a memo quotes GDP growth, check whether it is real or nominal. A high nominal number can hide weak real growth."
},
{
  "id": "macro-101",
  "topic": "macro",
  "tier": 1,
  "format": "num",
  "card": "macro-gdp",
  "q": "Nominal gross domestic product (GDP) is $2,100bn. The price index is 105, where the base year is 100. What is real GDP in base-year dollars, in $bn?",
  "answer": 2000,
  "tol": 5,
  "unit": "$bn",
  "simple": "Real GDP is nominal GDP divided by the price index, with the base year at 100. This takes out the effect of price changes.",
  "why": "Real GDP = nominal GDP ÷ (price index ÷ 100) = 2,100 ÷ 1.05 = $2,000bn. Prices are 5% higher than in the base year, so output is smaller than the nominal number shows.",
  "atWork": "When you compare years, use real GDP. Then higher prices are not read as more output."
},
{
  "id": "macro-102",
  "topic": "macro",
  "tier": 1,
  "format": "mcq",
  "card": "macro-labour-policy",
  "q": "A borrower loses their job, and unemployment in the area rises. What is the most likely effect on a bank's loans in that area?",
  "options": [
    {
      "t": "Missed payments rise, so more loans become delinquent and some later default",
      "ok": true,
      "why": "Correct. Job loss cuts income first. Late payments come next, and then some loans default and lead to losses."
    },
    {
      "t": "Loan balances rise automatically, because borrowers draw more credit",
      "why": "Borrowers who lose income usually draw less credit, not more. Their payments become harder to make."
    },
    {
      "t": "Interest income rises, which offsets the losses fully",
      "why": "Lost jobs reduce payments. Interest income does not rise to cover losses in this case."
    },
    {
      "t": "Losses fall, since borrowers save more money when jobs are scarce",
      "why": "Saving may rise a little, but for most borrowers the job loss reduces their ability to pay."
    }
  ],
  "simple": "When people lose jobs, they pay less on time. Missed payments then turn into losses for the bank.",
  "why": "Unemployment affects loan losses through payment behavior. Delinquency rises first, then defaults and write-offs follow with a delay.",
  "atWork": "When you model losses, link unemployment to delinquency first. Then link delinquency to default, not unemployment straight to losses."
},
{
  "id": "macro-103",
  "topic": "macro",
  "tier": 1,
  "format": "coef",
  "card": "macro-labour-policy",
  "q": "A simple model sets the loss rate, in %, from the unemployment rate, in %. Using the table, by how much does the loss rate rise when unemployment goes from 4% to 7%?",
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
        "0.60",
        "0.10"
      ],
      [
        "Unemployment rate (%)",
        "0.30",
        "0.04"
      ]
    ]
  },
  "options": [
    {
      "t": "About 0.9 points, from 1.8% to 2.7%",
      "ok": true,
      "why": "Correct. The change in unemployment is 3 points, so 0.30 × 3 = 0.9. Check the levels: 0.6 + 0.3 × 4 = 1.8, and 0.6 + 0.3 × 7 = 2.7."
    },
    {
      "t": "About 3 points, which is the same as the rise in unemployment",
      "why": "The loss rate moves by the coefficient times the change. Here the coefficient is 0.30, so the move is much smaller."
    },
    {
      "t": "About 0.3 points, which is just the coefficient on its own",
      "why": "The coefficient is per point of unemployment. A 3-point rise needs three times the coefficient."
    },
    {
      "t": "About 2.1 points, from multiplying 0.30 by the new unemployment level of 7",
      "why": "The coefficient applies to the change, not the level. Multiplying by 7 counts the whole level again."
    }
  ],
  "simple": "A coefficient tells you how much the result moves for each point of the input. Multiply it by the change, not by the level.",
  "why": "Δloss rate = coefficient × Δunemployment = 0.30 × 3 = 0.9 points. The intercept stays the same, so the starting level is 1.8%.",
  "atWork": "When explaining a loss move, state the coefficient, the input change, and the result. Do not use the input level."
},
{
  "id": "macro-104",
  "topic": "macro",
  "tier": 1,
  "format": "mcq",
  "card": "macro-shocks",
  "q": "The price of oil jumps. Prices across the economy rise, and output falls. What kind of shock is this?",
  "options": [
    {
      "t": "A supply shock, because output falls while prices rise",
      "ok": true,
      "why": "Correct. A supply shock moves output and prices in opposite directions. A demand shock moves them the same way."
    },
    {
      "t": "A demand shock, because people want less oil",
      "why": "A demand shock would push prices down as output falls. Here prices rise, so it is not a demand shock."
    },
    {
      "t": "A demand shock, because prices rise when demand is strong",
      "why": "Strong demand raises both output and prices. Here output falls, so this does not fit."
    },
    {
      "t": "Neither, because shocks only come from the bank's own loans",
      "why": "Shocks come from the economy, such as oil, rates or jobs. They are not caused by one bank."
    }
  ],
  "simple": "Check the direction of output and prices. If output falls and prices rise, the shock hit supply. If both fall, it hit demand.",
  "why": "Demand shocks move output and prices the same way. Supply shocks move them in opposite ways. The Fed's response differs: cutting rates helps a demand shock but can worsen inflation after a supply shock.",
  "atWork": "Before you accept a scenario, check that output and prices move the way the story says."
},
{
  "id": "macro-105",
  "topic": "macro",
  "tier": 1,
  "format": "num",
  "card": "macro-labour-policy",
  "q": "Use this illustrative rule: unemployment rises 0.5 points for each 1 point that real GDP growth is below its trend. Trend growth is 2%. Real GDP growth in one year is −2%. By how many points does unemployment rise?",
  "answer": 2,
  "tol": 0.05,
  "unit": "pp",
  "simple": "First find how far growth is below trend. Then multiply that gap by the 0.5 in the rule.",
  "why": "The gap is 2 − (−2) = 4 points below trend. Rise in unemployment = 0.5 × 4 = 2.0 points. The rule is a rough guide, not an exact law.",
  "atWork": "Use a rule like this to check that a scenario's unemployment path fits its GDP path."
},
{
  "id": "macro-106",
  "topic": "macro",
  "tier": 1,
  "format": "mcq",
  "card": "macro-shocks",
  "q": "Inflation is 6% a year. A loan pays a 5% interest rate. Roughly what is the real interest rate for the lender?",
  "options": [
    {
      "t": "About −1%, because the money received buys less than it did",
      "ok": true,
      "why": "Correct. Real rate ≈ nominal rate − inflation = 5% − 6% = −1%. The lender gets money back, but it has less buying power."
    },
    {
      "t": "About 11%, because inflation and the rate add up",
      "why": "Inflation is taken away from the rate, not added to it."
    },
    {
      "t": "About 5%, because the real rate equals the nominal rate",
      "why": "The nominal rate ignores inflation. The real rate takes inflation out of it."
    },
    {
      "t": "About +1%, because the bank earns the gap between the two numbers",
      "why": "The gap runs the other way here. Inflation is larger than the rate, so the real rate is negative."
    }
  ],
  "simple": "The real rate takes inflation out of the loan rate. If inflation is higher than the rate, the real rate is negative.",
  "why": "Real rate ≈ nominal rate − inflation. A negative real rate means the lender's money is worth less after a year, even with interest.",
  "atWork": "When you assess a rate path, subtract inflation to see the real rate. Pair it with the nominal rate in the memo."
},
{
  "id": "macro-107",
  "topic": "macro",
  "tier": 1,
  "format": "num",
  "card": null,
  "q": "Prices rise 4% each year for two years. An item costs $100 at the start. What does it cost at the end of year 2, in $?",
  "answer": 108.16,
  "tol": 0.1,
  "unit": "$",
  "simple": "Each year's rise applies to the new, higher price. So two years of 4% is a little more than 8%.",
  "why": "Price = 100 × 1.04 × 1.04 = $108.16. Adding 4% + 4% would give $108, which misses the extra $0.16 earned on the first year's rise.",
  "atWork": "When you move a dollar amount across many years, compound the inflation each year. Do not add the rates."
},
{
  "id": "macro-108",
  "topic": "macro",
  "tier": 1,
  "format": "mcq",
  "card": "macro-curve",
  "q": "The 2-year Treasury yield is above the 10-year Treasury yield. This shape is called an inverted yield curve. What does it often signal?",
  "options": [
    {
      "t": "Markets expect short-term rates to fall later, often a sign of slowing growth",
      "ok": true,
      "why": "Correct. Long rates fall below short rates when investors expect weaker growth and lower rates later."
    },
    {
      "t": "Markets expect rates to rise sharply next year, so loans will be cheaper",
      "why": "An inverted curve does not signal rising rates. Rising rates would make loans cost more, not less."
    },
    {
      "t": "Long-term bonds are riskier than short-term bonds, so the curve tilts up",
      "why": "A normal curve tilts up for that reason. An inverted curve tilts the other way, so the reason is different."
    },
    {
      "t": "The economy is stable, so default risk has fallen across all loans",
      "why": "An inverted curve often signals concern about the economy, not stability."
    }
  ],
  "simple": "The yield curve shows interest rates for different loan lengths. When short rates are higher than long rates, the curve is inverted.",
  "why": "The yield curve reflects expected future rates. An inverted curve means investors expect rates to fall, usually because they expect a weaker economy.",
  "atWork": "When you read a stress scenario, check the yield curve path. An inverted curve may mean the economic story is worsening."
},
{
  "id": "macro-109",
  "topic": "macro",
  "tier": 1,
  "format": "mcq",
  "card": "macro-scenarios",
  "q": "A home is worth $240k. A borrower owes $300k on a mortgage. Prices fall and the borrower cannot pay. What is the main risk for the bank?",
  "options": [
    {
      "t": "The loan-to-value (LTV) is 125%, so a sale may not repay the full loan",
      "ok": true,
      "why": "Correct. LTV = 300 ÷ 240 = 125%. If the home is sold for less than the loan, the bank may lose money after sale costs."
    },
    {
      "t": "The loan is safe, because the home still covers 80% of the debt",
      "why": "The home covers only 80% of the loan (240 ÷ 300). The other 20% is not covered, so the loan is not safe."
    },
    {
      "t": "Nothing changes, because the borrower still owes the same monthly amount",
      "why": "A borrower who cannot pay will default. The bank's risk depends on a sale value that is below the loan."
    },
    {
      "t": "The bank loses exactly the $60k drop in value, and the borrower pays the rest",
      "why": "Losses depend on the sale price and costs. A borrower who defaults does not pay the difference."
    }
  ],
  "simple": "A loan is larger than its home is worth. If the home is sold, the sale may not cover the whole loan.",
  "why": "Loan-to-value (LTV) compares the loan with the home's value. Above 100% means the home alone cannot repay the loan, so losses are possible.",
  "atWork": "When you stress a mortgage book, recompute the LTV with the scenario house prices. Check how many loans go above 100%."
},
{
  "id": "macro-110",
  "topic": "macro",
  "tier": 1,
  "format": "coef",
  "card": "macro-shocks",
  "q": "A model sets the mortgage loss rate, in %, from the fall in house prices, in %. Using the table, what is the loss rate if house prices fall 10%?",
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
        "0.50",
        "0.08"
      ],
      [
        "House price fall (%)",
        "0.15",
        "0.02"
      ]
    ]
  },
  "options": [
    {
      "t": "2.0%, rising from 0.5% by 1.5 points",
      "ok": true,
      "why": "Correct. 0.15 × 10 = 1.5 points. Add the intercept: 0.5 + 1.5 = 2.0%."
    },
    {
      "t": "0.65%, because 0.15 is added directly to the intercept",
      "why": "The coefficient must first be multiplied by the 10% fall. Adding 0.15 directly skips that step."
    },
    {
      "t": "1.5%, because the loss rate comes only from the fall in prices",
      "why": "The intercept of 0.5% is still part of the rate. The fall adds to it, so the total is higher."
    },
    {
      "t": "0.5%, because the intercept does not change when prices fall",
      "why": "The intercept is the starting level. The fall in prices is the input that changes the rate."
    }
  ],
  "simple": "Multiply the coefficient by the price fall to get the extra loss rate. Then add the starting level from the intercept.",
  "why": "Loss rate = intercept + coefficient × fall = 0.5 + 0.15 × 10 = 2.0%. The fall adds 1.5 points to the starting 0.5%.",
  "atWork": "For a house price shock, write out the full formula with the intercept and the scenario fall. Then check the result is in the right units."
},
{
  "id": "macro-111",
  "topic": "macro",
  "tier": 1,
  "format": "flaw",
  "card": "macro-scenarios",
  "q": "This is a short macro scenario memo. One line has a real problem. Tap that line.",
  "exhibit": {
    "type": "lines",
    "lines": [
      "Scenario: unemployment rises from 4% to 9% over 6 quarters (illustrative).",
      "Real GDP falls 3% in year 1, after removing inflation from the series.",
      "The Fed cuts the policy rate as the economy weakens.",
      "House prices rise 15% in year 1, even though unemployment climbs.",
      "Stock prices fall 40% in year 1.",
      "Mortgage loss rates are linked to unemployment, so they rise with the unemployment path."
    ]
  },
  "flaws": [
    {
      "line": 3,
      "why": "A severe stress scenario should not have rising house prices. Falling jobs and output normally pull house prices down, and mortgage losses depend on them. The variables must tell one story."
    }
  ],
  "simple": "All parts of a scenario must tell one story. Rising house prices do not fit a deep fall in jobs and output.",
  "why": "A scenario is a single story. If house prices boom while jobs collapse, the variables do not fit together. The mortgage losses would be too low.",
  "atWork": "Before you use a scenario, read all variables together. Check that each one fits the same story."
}
);
