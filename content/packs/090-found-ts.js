// Foundation (tier 1) time series items. Plain English on purpose: short sentences, everyday words.
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
{
  "id": "ts-100",
  "topic": "ts",
  "tier": 1,
  "format": "mcq",
  "card": "ts-stationarity",
  "q": "Series A is the bank's total loan balance. It rose every year from 2015 to 2024. Series B is how much the balance changed each quarter. Which series has a trend?",
  "options": [
    {
      "t": "Series B, because its changes are small and easy to read",
      "why": "Small changes do not mean there is no trend. Series B is the change itself. It often stays near zero, which is a steady pattern."
    },
    {
      "t": "Series A, because its level keeps climbing over time",
      "ok": true,
      "why": "Correct. A trend means the average level keeps moving. Series A goes up year after year, so its level is not steady."
    },
    {
      "t": "Both series, because both are recorded every quarter",
      "why": "Being recorded often does not create a trend. Only the way the value moves over time matters."
    },
    {
      "t": "Neither, because trends only appear in stock prices",
      "why": "Trends show up in many measures, including loan balances and unemployment."
    }
  ],
  "simple": "A trend means a number keeps drifting up or down over time. A steady series stays around one level. Check the level before you use a series in a model.",
  "why": "A series with a trend has a level that moves over time. A model that ignores the trend can look good on old data and fail on new data. Using the quarter-to-quarter change often removes the trend.",
  "atWork": "Before you model a series, plot its level. If it climbs for years, decide how to handle that trend first."
},
{
  "id": "ts-101",
  "topic": "ts",
  "tier": 1,
  "format": "mcq",
  "card": "ts-persistence",
  "q": "Your model predicts this quarter's credit card loss rate. It uses unemployment from last quarter, a one-quarter lag. Why use last quarter's value?",
  "options": [
    {
      "t": "Losses often lag job changes, so last quarter's value carries the signal",
      "ok": true,
      "why": "Correct. Many credit effects show up late. A lag lets the model use the earlier signal."
    },
    {
      "t": "Last quarter's value is more accurate, because it has been measured for longer",
      "why": "How long a number has been measured does not make it more accurate. A lag is about timing, not accuracy."
    },
    {
      "t": "Lags are only needed when the target is a stock price",
      "why": "Lags can be used for any time series. Economic effects often arrive a few quarters late."
    },
    {
      "t": "A lag means the model ignores the economy in the current quarter",
      "why": "The model still uses the economy. The lag only moves the timing to an earlier quarter."
    }
  ],
  "simple": "A lag uses an older value of a driver. If losses respond late, last quarter's unemployment can predict this quarter's losses better.",
  "why": "Economic shocks often take a few quarters to reach loan losses. A one-quarter lag matches that delay. It also uses only values that were known when the forecast was made.",
  "atWork": "For each driver, ask how long it takes to affect losses. Test a few lags and keep the one that fits the story."
},
{
  "id": "ts-102",
  "topic": "ts",
  "tier": 1,
  "format": "num",
  "card": "ts-persistence",
  "q": "Unemployment was 4.0% in Q1, 4.6% in Q2 and 5.2% in Q3. Your loss model uses unemployment with a one-quarter lag. Which unemployment value does it use for Q3 losses, in %?",
  "answer": 4.6,
  "tol": 0.05,
  "unit": "%",
  "simple": "A one-quarter lag means the model uses the value from one quarter earlier. For Q3 losses, that is the Q2 value.",
  "why": "Q3 losses use the Q2 value because the lag is one quarter. The answer is 4.6%, not the Q3 value of 5.2%.",
  "atWork": "When you build a stress path, check every lag. A wrong lag shifts the whole loss path by a quarter."
},
{
  "id": "ts-103",
  "topic": "ts",
  "tier": 1,
  "format": "num",
  "card": null,
  "q": "Unemployment was 4.0%, 4.2% and 4.8% in the last three quarters. What is the three-quarter moving average, in %?",
  "answer": 4.3,
  "tol": 0.05,
  "unit": "%",
  "simple": "A moving average adds recent values, then divides by how many there are. Add the three values, then divide by three.",
  "why": "(4.0 + 4.2 + 4.8) ÷ 3 = 13.0 ÷ 3 = 4.33, so about 4.3%. When a new quarter arrives, the average moves forward.",
  "atWork": "Use a moving average to see the direction in noisy data. Do not read it as a forecast."
},
{
  "id": "ts-104",
  "topic": "ts",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "Loan balances were $98m in Q2 2023, $100m in Q1 2024 and $103m in Q2 2024. What was the quarter-over-quarter (q/q) growth rate in Q2 2024?",
  "options": [
    {
      "t": "$3m, which is a dollar change, not a rate",
      "why": "The question asks for a rate, so the answer is a percent. Dollars alone do not show growth."
    },
    {
      "t": "About 5.1%, using the same quarter last year",
      "why": "That is year-over-year (y/y) growth: $103m compared with $98m. It answers a different question."
    },
    {
      "t": "About 3%, using the quarter just before",
      "ok": true,
      "why": "Correct. ($103m − $100m) ÷ $100m = 3%. Quarter-over-quarter growth compares each quarter with the one before."
    },
    {
      "t": "About 8%, by adding the 3% and the 5.1% together",
      "why": "Growth rates measured on different bases do not add. Compare the two balances directly."
    }
  ],
  "simple": "Quarter-over-quarter growth compares a quarter with the one before it. Year-over-year growth compares it with the same quarter last year.",
  "why": "Q2 2024 against Q1 2024: (103 − 100) ÷ 100 = 3%. Year-over-year would compare Q2 2024 with Q2 2023: (103 − 98) ÷ 98 ≈ 5.1%.",
  "atWork": "Label every growth rate with what it compares. A 3% quarterly rise and a 5% yearly rise can look alike on a chart."
},
{
  "id": "ts-105",
  "topic": "ts",
  "tier": 1,
  "format": "mcq",
  "card": "ts-backtest",
  "q": "You fit a loss model using data from 2010 to 2022. Which check shows whether it works on new data?",
  "options": [
    {
      "t": "Add more drivers until the fit on the 2010 to 2022 data is nearly perfect",
      "why": "More drivers often make the fit look better on old data and worse on new data."
    },
    {
      "t": "Predict 2023 and 2024 from the 2010 to 2022 fit, then compare with actuals",
      "ok": true,
      "why": "Correct. The model has not seen 2023 or 2024. If it predicts them well, that is real evidence."
    },
    {
      "t": "Check the fit score on the 2010 to 2022 data, which should be high",
      "why": "A high fit score on the same data shows the model learned that data. It does not show it works on new data."
    },
    {
      "t": "Compare the model with last year's version of itself",
      "why": "Comparing two versions shows change, not accuracy. Both versions may be wrong in the same way."
    }
  ],
  "simple": "A model can fit old data well by memorizing it. Test it on data it did not see while it was built.",
  "why": "A test on data the model has not seen is a fair test. Hold back the newest years when you fit the model, then score the model on those years.",
  "atWork": "Before you use a model, hold back the latest years. Fit on the earlier years, then score the held-back years."
},
{
  "id": "ts-106",
  "topic": "ts",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "Credit card balances rise every fourth quarter because of holiday spending. This year, balances rose 6% from Q3 to Q4. What is the fairest way to see if this rise is unusual?",
  "options": [
    {
      "t": "Compare it with the Q3-to-Q4 rise in earlier years",
      "ok": true,
      "why": "Correct. The same season in earlier years shows the usual pattern. Only a rise bigger than usual is news."
    },
    {
      "t": "Compare it with the Q2-to-Q3 rise this year, which came just before",
      "why": "A different season has a different usual pattern. This comparison mixes season and news."
    },
    {
      "t": "Treat any rise above zero as unusual growth",
      "why": "Balances rise every Q4. A rise by itself is normal, so it is not a signal."
    },
    {
      "t": "Ignore it, because yearly patterns never matter in a model",
      "why": "Yearly patterns often matter. A model that ignores them can mistake a normal season for a trend."
    }
  ],
  "simple": "Some series move up or down at the same time each year. Compare a quarter with the same quarter in earlier years, so the usual pattern does not look like news.",
  "why": "This regular yearly pattern is called seasonality. To judge a change, compare it with the same season in other years, or remove the seasonal pattern first.",
  "atWork": "Before you read a quarterly change, check whether the series has a yearly pattern. Compare with the same quarter last year."
},
{
  "id": "ts-107",
  "topic": "ts",
  "tier": 1,
  "format": "num",
  "card": "ts-backtest",
  "q": "A model's forecast errors (actual minus forecast) in four quarters were +0.4, −0.2, +0.3 and −0.1 percentage points. The average error is +0.1. What is the average size of the errors, ignoring the signs, in pp?",
  "answer": 0.25,
  "tol": 0.01,
  "unit": "pp",
  "simple": "Plus and minus errors can cancel each other. To see the typical size of a miss, ignore the signs, then take the average.",
  "why": "Sizes: 0.4, 0.2, 0.3, 0.1. Sum = 1.0. Average = 1.0 ÷ 4 = 0.25 pp. The signed average, +0.1, looks small because misses cancel out.",
  "atWork": "Report the average error size next to the signed average. The first shows how big the misses are. The second shows if they lean one way."
},
{
  "id": "ts-108",
  "topic": "ts",
  "tier": 1,
  "format": "num",
  "card": "ts-backtest",
  "q": "A model forecast the loss rate at 1.8% for Q2. The actual Q2 loss rate was 2.3%. What is the forecast error, actual minus forecast, in percentage points (pp)?",
  "answer": 0.5,
  "tol": 0.05,
  "unit": "pp",
  "simple": "Forecast error is the actual value minus the forecast. Here, that is 2.3 minus 1.8.",
  "why": "2.3 − 1.8 = 0.5. The error is +0.5 pp, so the forecast was too low by half a point.",
  "atWork": "Record each forecast error with its sign. A string of positive errors means the model keeps predicting too little."
},
{
  "id": "ts-109",
  "topic": "ts",
  "tier": 1,
  "format": "coef",
  "card": "ts-persistence",
  "q": "The model predicts this quarter's change in the loss rate. Unemployment rose 1 point last quarter. Other inputs stay the same. What does the model predict from that rise?",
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
        "0.05",
        "0.02"
      ],
      [
        "Unemployment change, lag 1Q (pp)",
        "0.20",
        "0.06"
      ],
      [
        "Loss rate level, lag 1Q (%)",
        "0.70",
        "0.08"
      ],
      [
        "Dep. var: change in loss rate this quarter (pp)",
        "",
        ""
      ]
    ]
  },
  "options": [
    {
      "t": "About 0.70 percentage points more, the largest coefficient in the table",
      "why": "The 0.70 belongs to the loss rate's own past level. It is not the unemployment effect."
    },
    {
      "t": "About 0.20 percentage points more, this quarter",
      "ok": true,
      "why": "Correct. A one-point rise times 0.20 gives 0.20 points. The lag means it shows up in this quarter's prediction."
    },
    {
      "t": "About 0.06 percentage points more, the standard error for that term",
      "why": "The standard error (std err) measures uncertainty in the estimate. It is not the size of the effect."
    },
    {
      "t": "Nothing, because lagged terms cannot change this quarter's prediction",
      "why": "Lagged terms do change the prediction. A lag only means the driver came from an earlier quarter."
    }
  ],
  "simple": "A coefficient shows how much the prediction moves for each unit of the driver. A lag means the driver is from an earlier quarter.",
  "why": "The unemployment part of the prediction is 0.20 × 1 = 0.20 pp. The intercept and the loss-rate term are separate parts and are not needed for this effect.",
  "atWork": "When you explain a prediction, name each driver's effect with its units and its timing. Check the lag first."
},
{
  "id": "ts-110",
  "topic": "ts",
  "tier": 1,
  "format": "coef",
  "card": "ts-persistence",
  "q": "The loss rate is predicted from last quarter's loss rate. The coefficient on that lagged rate is 0.90. What does that tell you?",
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
        "0.30",
        "0.10"
      ],
      [
        "Loss rate, lag 1Q (%)",
        "0.90",
        "0.05"
      ],
      [
        "Dep. var: loss rate this quarter (%)",
        "",
        ""
      ]
    ]
  },
  "options": [
    {
      "t": "Losses drop by 90% each quarter, so the model expects fast recovery",
      "why": "A coefficient of 0.90 multiplies last quarter's level. It is not a 90% drop each quarter."
    },
    {
      "t": "Last quarter's loss rate has no real effect, since the standard error is small",
      "why": "A small standard error means a precise estimate. It does not mean there is no effect."
    },
    {
      "t": "Most of last quarter's loss rate carries into this quarter",
      "ok": true,
      "why": "Correct. About 90% of last quarter's level carries forward. Losses change slowly from one quarter to the next."
    },
    {
      "t": "The model is broken, because the coefficient must be exactly 1",
      "why": "Nothing requires a value of exactly 1. A value below 1 means the level pulls back toward a long-run average."
    }
  ],
  "simple": "A coefficient on a lagged value shows how much of the past level carries forward. A value near 1 means slow change.",
  "why": "The lagged loss rate is multiplied by 0.90. So about 90% of last quarter's level carries into this quarter, and the intercept adds a fixed amount.",
  "atWork": "Read persistence coefficients first. A value near 1 means a shock lasts a long time in the forecast."
},
{
  "id": "ts-111",
  "topic": "ts",
  "tier": 1,
  "format": "flaw",
  "card": "ts-stationarity",
  "q": "This is part of a memo for a credit card balance model. Tap the line that has a real problem.",
  "exhibit": {
    "type": "lines",
    "lines": [
      "Model: quarterly credit card balance, 2010 Q1 to 2024 Q4 (illustrative).",
      "Driver: home price index, with a 1-quarter lag.",
      "Both series rise steadily over the whole period.",
      "The fit is very high (R² = 0.98), so home prices clearly drive card balances.",
      "The model was fitted on 2010 Q1 to 2021 Q4. The quarters 2022 to 2024 were held back for testing.",
      "Next step: check the model on the held-back quarters."
    ]
  },
  "flaws": [
    {
      "line": 3,
      "why": "Two series that both climb over time can look closely linked even if they are not. The high fit may come from the shared upward trend. Check the changes, not only the levels."
    }
  ],
  "simple": "Two numbers that both trend upward can look closely linked with no real link. Do not trust a high fit on trending series.",
  "why": "A shared trend can produce a very high R² between unrelated series. Test the link on changes, such as quarter-to-quarter differences, and on held-back data.",
  "atWork": "When two series both trend, difference them before you read the fit."
}
);
