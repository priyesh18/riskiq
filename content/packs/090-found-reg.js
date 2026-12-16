// Foundation (tier 1) regression items. Plain English on purpose: short sentences, everyday words.
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
{
  "id": "reg-100",
  "topic": "reg",
  "tier": 1,
  "format": "coef",
  "card": null,
  "q": "A model predicts the loss rate (%) from the unemployment rate (in percentage points, pp). Unemployment rises 1 point. Other inputs stay the same. What happens to the predicted loss rate?",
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
        "1.00",
        "0.20"
      ],
      [
        "Unemployment rate (pp)",
        "0.25",
        "0.05"
      ],
      [
        "Dep. var: loss rate (%)",
        "",
        ""
      ]
    ]
  },
  "options": [
    {
      "t": "It rises by 0.25 percentage points",
      "ok": true,
      "why": "Correct. The coefficient is the change in the loss rate for each 1-point rise in unemployment, other inputs fixed."
    },
    {
      "t": "It rises by 0.25%, which is a 25% jump in the rate",
      "why": "The loss rate is already in %. A change of 0.25 is 0.25 points, not a 25% jump in the rate."
    },
    {
      "t": "It rises by 1.25 percentage points, by adding the intercept to the effect",
      "why": "The intercept is the starting level when unemployment is zero. It does not add to the change."
    },
    {
      "t": "It rises by 0.05 percentage points, which is the standard error",
      "why": "The standard error shows uncertainty in the estimate. It is not the size of the effect."
    }
  ],
  "simple": "A coefficient says how much the prediction moves for a one-unit change in one driver. The other inputs stay fixed.",
  "why": "The change in the loss rate is 0.25 × 1 = 0.25 percentage points. The intercept sets the starting level and does not change the effect.",
  "atWork": "When you explain a coefficient, say it like this: a one-unit rise in X moves Y by this many units."
},
{
  "id": "reg-101",
  "topic": "reg",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "A loan loss model has a coefficient of −0.30 on the change in house prices (%). What does the negative sign mean?",
  "options": [
    {
      "t": "House prices cause losses to fall by 30 percent",
      "why": "A sign shows direction, not cause. And −0.30 is not a 30% effect in these units."
    },
    {
      "t": "House prices do not matter, because a negative number cannot be a real effect",
      "why": "A negative coefficient is a real effect in the opposite direction. The sign does not signal an error."
    },
    {
      "t": "The model is wrong, because loss rates can never move with house prices",
      "why": "Loss rates can move with house prices. Bank data often shows this link."
    },
    {
      "t": "When house prices rise, the predicted loss rate falls",
      "ok": true,
      "why": "Correct. A negative sign means the two move in opposite directions, with other inputs fixed."
    }
  ],
  "simple": "The sign of a coefficient shows direction. A positive sign means both move together. A negative sign means they move in opposite ways.",
  "why": "A −0.30 coefficient means each 1% rise in house prices lowers the predicted loss rate by 0.30 points. Check that the sign matches the economic story.",
  "atWork": "Check each coefficient's sign against what you expect from economics. A wrong sign is a warning to investigate."
},
{
  "id": "reg-102",
  "topic": "reg",
  "tier": 1,
  "format": "num",
  "card": null,
  "q": "A model says: loss rate (%) = 0.5 + 0.2 × unemployment rate (%). Unemployment is 6%. What loss rate does the model predict, in %?",
  "answer": 1.7,
  "tol": 0.05,
  "unit": "%",
  "simple": "Put the driver value into the equation. Multiply first, then add the intercept.",
  "why": "0.5 + 0.2 × 6 = 0.5 + 1.2 = 1.7%. Multiply first, then add.",
  "atWork": "When a model output looks odd, plug the inputs into the equation by hand. This catches many errors fast."
},
{
  "id": "reg-103",
  "topic": "reg",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "A loss model has an R-squared (R²) of 0.90 on its fitting data. Which statement is correct?",
  "options": [
    {
      "t": "The model will forecast next year's losses with 90% accuracy",
      "why": "R² is measured on the past data. It does not promise accuracy on new data."
    },
    {
      "t": "The drivers explain about 90% of past changes in the loss rate",
      "ok": true,
      "why": "Correct. R² is the share of past variation the model captures. It does not prove the model will predict well next year."
    },
    {
      "t": "90% of the drivers are real causes of the losses",
      "why": "R² does not test cause. It only measures fit to past data."
    },
    {
      "t": "Errors are always 10% of the loss rate in every quarter",
      "why": "R² is not an error percentage. A high R² can still hide large misses in some quarters."
    }
  ],
  "simple": "R-squared (R²) shows how much of the past ups and downs the model captures. It does not show cause, and it does not prove future accuracy.",
  "why": "An R² of 0.90 means the model tracks about 90% of past variation. A high R² on trending data can still hide weak drivers.",
  "atWork": "Never report R² alone. Pair it with a test on data the model has not seen, and a check of each driver."
},
{
  "id": "reg-104",
  "topic": "reg",
  "tier": 1,
  "format": "mcq",
  "card": "reg-inference",
  "q": "A driver in a loss model has a p-value of 0.03. Which statement is correct?",
  "options": [
    {
      "t": "There is a 97% chance that the driver really affects the loss rate",
      "why": "The p-value is not the chance that the driver is real. It answers a different question about the data."
    },
    {
      "t": "The driver explains about 3% of the loss rate in every quarter",
      "why": "The p-value is not a share of the loss rate. The size of the coefficient shows the effect."
    },
    {
      "t": "If the true effect were zero, this result shows up 3% of the time",
      "ok": true,
      "why": "Correct. A small p-value means the data would be unusual if the true effect were zero. It does not give the size of the effect."
    },
    {
      "t": "The driver's effect is 3% larger than the average driver in the model",
      "why": "The p-value does not compare the driver with an average."
    }
  ],
  "simple": "A p-value tells you how surprising the data would be if the true effect were zero. A small p-value means the data would be unusual under zero.",
  "why": "p = 0.03 means a result this strong would be rare if the true effect were zero. It does not show the size of the effect.",
  "atWork": "Read the coefficient size and the p-value together. Lots of data can make a tiny effect look significant."
},
{
  "id": "reg-105",
  "topic": "reg",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "Ice cream sales and bank card losses both rise in summer. A junior analyst says ice cream causes the losses. What should you say?",
  "options": [
    {
      "t": "Ice cream must cause losses, since the two rise together in the same season",
      "why": "Rising at the same time is not proof of cause. Both could follow the season."
    },
    {
      "t": "The two must be unrelated, because they are different products",
      "why": "Different products can still move together. The link may come from a shared factor."
    },
    {
      "t": "The link is real, so the model should add ice cream sales as a driver",
      "why": "A correlation alone is not a reason to add a driver. Add one only with an economic reason and a test."
    },
    {
      "t": "They move together, but a shared cause, like the season, could explain both",
      "ok": true,
      "why": "Correct. Two things can rise together because of a third factor. Correlation alone does not prove cause."
    }
  ],
  "simple": "Correlation means two things move together. It does not prove one causes the other. A third factor may drive both.",
  "why": "Summer raises both ice cream sales and card spending, so both rise together. Correlation tells you where to look. It does not tell you why.",
  "atWork": "Before you add a driver, write the economic reason it causes the outcome. A correlation alone is not enough."
},
{
  "id": "reg-106",
  "topic": "reg",
  "tier": 1,
  "format": "num",
  "card": "reg-logs",
  "q": "A model predicts the natural log (ln) of the loss rate. The unemployment coefficient is 0.02. Unemployment rises 1 point. Use the small-move shortcut: about what percent does the loss rate rise, in %?",
  "answer": 2,
  "tol": 0.2,
  "unit": "%",
  "simple": "In a log model, a small coefficient is roughly a percent change. This shortcut only works for small moves.",
  "why": "0.02 × 1 = 0.02, so the loss rate rises about 2%. The exact figure is exp(0.02) − 1 ≈ 2.02%.",
  "atWork": "For big stress moves, compute the exact change with exp(coefficient × change) − 1. Do not use the shortcut."
},
{
  "id": "reg-107",
  "topic": "reg",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "You add a dummy variable. It is 1 for loans made from 2020 onward, and 0 before. What is it used for?",
  "options": [
    {
      "t": "To measure the actual unemployment rate from 2020",
      "why": "The dummy only marks a period. It does not measure any economic value."
    },
    {
      "t": "To replace the need for an intercept in the model",
      "why": "The dummy adds a shift when it equals 1. It does not remove the starting level."
    },
    {
      "t": "To turn the loss rate into a percentage",
      "why": "A dummy has nothing to do with units. Units come from how the loss rate is defined."
    },
    {
      "t": "To let the loss rate shift by a set amount in that period",
      "ok": true,
      "why": "Correct. A 0/1 variable adds a fixed shift when it equals 1. The rest of the model stays the same."
    }
  ],
  "simple": "A dummy variable is 0 or 1. It marks a group or a period. Its coefficient is the shift for that group.",
  "why": "A dummy equal to 1 adds its coefficient to the prediction. Use dummies for things like a crisis period or a loan type, not for numbers.",
  "atWork": "Name each dummy by its meaning, such as crisis period. A dummy named only D1 hides what it does."
},
{
  "id": "reg-108",
  "topic": "reg",
  "tier": 1,
  "format": "num",
  "card": "reg-inference",
  "q": "A coefficient is 0.25 and its standard error is 0.05. A rough 95% range is the coefficient plus or minus 2 standard errors. What is the top of that range?",
  "answer": 0.35,
  "tol": 0.01,
  "unit": "",
  "simple": "The standard error shows how uncertain the estimate is. Add two standard errors to the coefficient to get the top of a rough range.",
  "why": "Top = 0.25 + 2 × 0.05 = 0.35. The bottom is 0.25 − 0.10 = 0.15. The range does not include zero, so the data shows a clear effect.",
  "atWork": "Look at the range around each coefficient. If the range includes zero, do not claim a clear effect."
},
{
  "id": "reg-109",
  "topic": "reg",
  "tier": 1,
  "format": "coef",
  "card": "reg-inference",
  "q": "A loss model has an unemployment term and a stress-year dummy. The dummy's p-value is 0.62. What is the best reading?",
  "exhibit": {
    "type": "table",
    "head": [
      "Term",
      "Coef",
      "Std err",
      "p-value"
    ],
    "rows": [
      [
        "Intercept",
        "1.00",
        "0.20",
        "<0.01"
      ],
      [
        "Unemployment rate (pp)",
        "0.25",
        "0.05",
        "<0.01"
      ],
      [
        "Stress-year dummy (1 = stress)",
        "-0.10",
        "0.20",
        "0.62"
      ],
      [
        "Dep. var: loss rate (%)",
        "",
        "",
        ""
      ]
    ]
  },
  "options": [
    {
      "t": "The dummy's coefficient is strongly negative, so stress years have lower losses",
      "why": "The coefficient is −0.10, but the p-value says the data cannot tell it apart from zero."
    },
    {
      "t": "The dummy is important, since its p-value is above 0.05",
      "why": "A high p-value means the effect is not clear. It does not mean the effect is important."
    },
    {
      "t": "The unemployment term is weak, because the dummy is weak",
      "why": "Each term has its own p-value. The dummy's result says nothing about unemployment."
    },
    {
      "t": "The data does not show a clear shift for stress years",
      "ok": true,
      "why": "Correct. A large p-value means the data cannot separate the dummy from zero. Keep the dummy only with a clear reason from economics."
    }
  ],
  "simple": "A p-value shows how surprising the data would be if the true effect were zero. A large p-value means the data shows no clear effect. It is not the chance that the effect is real.",
  "why": "p = 0.62 is high, so the data does not separate the dummy from zero. The −0.10 is a guess with a lot of noise around it.",
  "atWork": "When a term has a high p-value, do not claim it matters. Explain it with economics, or drop it."
},
{
  "id": "reg-110",
  "topic": "reg",
  "tier": 1,
  "format": "coef",
  "card": null,
  "q": "The model predicts the change in the loss rate (percentage points, pp) from the change in home prices (%). Home prices fall 10%. Other inputs stay the same. What does the model predict?",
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
        "0.00",
        "0.10"
      ],
      [
        "Home price change (%)",
        "-0.04",
        "0.01"
      ],
      [
        "Dep. var: change in loss rate (pp)",
        "",
        ""
      ]
    ]
  },
  "options": [
    {
      "t": "The loss rate falls by 0.4 pp, since the coefficient is negative",
      "why": "A negative coefficient times a negative price change gives a positive result. Multiply both signs."
    },
    {
      "t": "The loss rate rises by 0.04 pp, which is the coefficient itself",
      "why": "The coefficient is the effect per 1% change. A 10% fall multiplies it by 10."
    },
    {
      "t": "The loss rate rises by 4 pp, because the price change is 10%",
      "why": "0.04 × 10 is 0.4, not 4. Check the decimal place."
    },
    {
      "t": "The loss rate rises by 0.4 pp, because prices fell and losses rise",
      "ok": true,
      "why": "Correct. Change = −0.04 × (−10) = +0.4 pp. The negative sign times the price fall gives a rise."
    }
  ],
  "simple": "Multiply the coefficient by the change in the driver. Keep the signs. A negative times a negative is positive.",
  "why": "Change in loss rate = −0.04 × (−10) = +0.4 pp. Prices fell, so the model predicts losses rise by 0.4 percentage points.",
  "atWork": "When you run a scenario, multiply each coefficient by its scenario change. Then check the sign of the answer."
},
{
  "id": "reg-111",
  "topic": "reg",
  "tier": 1,
  "format": "flaw",
  "card": null,
  "q": "This is part of a memo for an auto loan loss model. Tap the line that has a real problem.",
  "exhibit": {
    "type": "lines",
    "lines": [
      "Model: quarterly auto loan loss rate, 2010 Q1 to 2022 Q4.",
      "Driver: unemployment rate, lagged 1 quarter, coefficient 0.30 (p-value 0.001).",
      "Driver: used car price index, coefficient -0.15 (p-value 0.04).",
      "Fit: R-squared of 0.97 on the 2010 to 2022 data.",
      "Interpretation: a 1-point rise in unemployment adds about 0.30 points to the loss rate in the same quarter.",
      "Interpretation: when used car prices rise, the predicted loss rate falls.",
      "Next step: test on 2023 data before using the model in the stress test."
    ]
  },
  "flaws": [
    {
      "line": 4,
      "why": "The unemployment driver is lagged by 1 quarter. So the 0.30 effect shows up in the next quarter, not the same quarter."
    }
  ],
  "simple": "A lagged driver works one quarter later. Check that a memo puts the effect in the right quarter.",
  "why": "The model uses last quarter's unemployment. A rise today moves the loss rate next quarter. A memo that says 'same quarter' has the timing wrong. The used car line is fine, because a negative coefficient means higher prices go with lower losses.",
  "atWork": "For each lagged driver in a memo, state which quarter the effect lands in."
}
);
