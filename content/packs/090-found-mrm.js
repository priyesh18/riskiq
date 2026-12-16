// Foundation (tier 1) model risk items. Plain English on purpose: short sentences, everyday words.
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
{
  "id": "mrm-100",
  "topic": "mrm",
  "tier": 1,
  "format": "mcq",
  "card": "mrm-sr117",
  "q": "A team builds a spreadsheet that turns three inputs into a loss estimate. Model risk is the risk of loss from a wrong or misused model. Does this spreadsheet count as a model?",
  "options": [
    {
      "t": "No, spreadsheets are only tools for keeping records and simple tables",
      "why": "A spreadsheet that turns inputs into an estimate is a model. The tool does not decide that."
    },
    {
      "t": "Only if the estimate is sent to a regulator or shared outside the team",
      "why": "A model is defined by what it does, not by who sees it."
    },
    {
      "t": "No, a model needs machine learning or a long, complex formula to count",
      "why": "Simple formulas count. Model risk guidance covers any method that turns inputs into estimates."
    },
    {
      "t": "Yes, it turns inputs into an estimate, even in a spreadsheet",
      "ok": true,
      "why": "Correct. Any method that turns inputs into an estimate counts as a model. Spreadsheets are a common place for model risk."
    }
  ],
  "simple": "A model is any method that turns inputs into an estimate. A spreadsheet can count. Size and tool do not decide it.",
  "why": "Model risk rules cover any method that turns data into a number used for decisions. That includes simple formulas and spreadsheets.",
  "atWork": "Make a list of all spreadsheets that produce numbers used for decisions. Ask whether each one needs model controls."
},
{
  "id": "mrm-101",
  "topic": "mrm",
  "tier": 1,
  "format": "mcq",
  "card": "mrm-sr117",
  "q": "The team that built a loss model says it tested the model well, so no one else needs to check it. What is the best reply?",
  "options": [
    {
      "t": "A separate team should still check it, since builders miss their own errors",
      "ok": true,
      "why": "Correct. An independent team tests the model without relying on the builders' view of it."
    },
    {
      "t": "Agree, because the builders know the model best",
      "why": "The builders do know it best. That is the reason they can miss their own errors."
    },
    {
      "t": "Agree, if the builders write a long test report",
      "why": "A long report from the builders is still the builders' own view. It is not an independent check."
    },
    {
      "t": "A second check is needed only if the model gives a very large number",
      "why": "Size of the number is not the test. Any model used for decisions needs an independent check."
    }
  ],
  "simple": "Builders can miss their own mistakes and hidden assumptions. A separate team checks the model with fresh eyes.",
  "why": "Independent validation does not depend on the builders' view. It tests the assumptions, the data and the results with a critical eye.",
  "atWork": "Ask who validated each model, and whether they were separate from the builders. If not, flag it."
},
{
  "id": "mrm-102",
  "topic": "mrm",
  "tier": 1,
  "format": "num",
  "card": "mrm-overlays",
  "q": "The model estimates a loss rate of 2.0%. Management adds a 0.3 percentage point (pp) overlay for a risk the model misses. What is the final loss rate, in %?",
  "answer": 2.3,
  "tol": 0.05,
  "unit": "%",
  "simple": "An overlay is a manual adjustment on top of the model result. Add it to the model result to get the final number.",
  "why": "2.0% + 0.3 pp = 2.3%. The overlay should be written down with its reason, and the model result should stay visible.",
  "atWork": "Show the model result and the overlay as separate lines in every report. Never hide one inside the other."
},
{
  "id": "mrm-103",
  "topic": "mrm",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "The person who built a loss model leaves the bank. A new analyst must run the model next quarter. What would help the new analyst most?",
  "options": [
    {
      "t": "Documents with the purpose, inputs, method and limits",
      "ok": true,
      "why": "Correct. Good documentation lets a new person understand, test and use the model without the builders."
    },
    {
      "t": "A list of the builders' names and past awards",
      "why": "Names do not explain how the model works. They do not help the new analyst run it."
    },
    {
      "t": "The code only, because the code is the real documentation",
      "why": "Code shows what the model does, but not why. The reasons and the limits are missing."
    },
    {
      "t": "A short note saying the model passed an earlier review",
      "why": "A pass does not tell the analyst how to use the model or where it is weak."
    }
  ],
  "simple": "Documentation explains a model to people who did not build it. It covers the purpose, inputs, method and limits.",
  "why": "A reviewer, auditor or new team member should be able to use the model from the documents alone. Gaps in the documents often become findings.",
  "atWork": "Ask a colleague who did not build a model to explain it from its document. Fix what they miss."
},
{
  "id": "mrm-104",
  "topic": "mrm",
  "tier": 1,
  "format": "mcq",
  "card": "mrm-intended-use",
  "q": "A bank built a model to estimate credit card losses. Someone now wants to use it for auto loan losses, with no changes. What is the main concern?",
  "options": [
    {
      "t": "The model was built and tested for card loans, so it may not hold for auto loans",
      "ok": true,
      "why": "Correct. A model is tested for one purpose. Using it for something else needs a new check first."
    },
    {
      "t": "There is no concern, because both are consumer loans",
      "why": "Both are consumer loans, but they have different borrowers, loan terms and loss patterns."
    },
    {
      "t": "Only the name of the model must change",
      "why": "A new name does not make the model fit the new use. The method and data still match cards."
    },
    {
      "t": "The model cannot be reused, because every model works for one bank only",
      "why": "Models can be reused with a proper check. The problem is using it with no check."
    }
  ],
  "simple": "A model is tested for one purpose. Using it for something else needs a new check first.",
  "why": "Each model has an intended use. Results outside that use are not tested, so they may be wrong without any warning.",
  "atWork": "Before you reuse a model, write down its intended use. Check that the new use fits."
},
{
  "id": "mrm-105",
  "topic": "mrm",
  "tier": 1,
  "format": "mcq",
  "card": "mrm-monitoring",
  "q": "A loss model passed validation two years ago. Since then, the bank has changed its lending standards. What should the bank do?",
  "options": [
    {
      "t": "Keep checking results against actuals, because changed lending can make the model drift",
      "ok": true,
      "why": "Correct. Data and the economy change. Regular checks catch drift early."
    },
    {
      "t": "Nothing, because the model already passed validation",
      "why": "A pass applies to the model as it was then. Changes in lending can make it less accurate."
    },
    {
      "t": "Replace monitoring with a new validation, so the validation team is no longer needed",
      "why": "Monitoring and validation do different jobs. One does not replace the other."
    },
    {
      "t": "Only count how many people open the model each month",
      "why": "Usage counts are a small part. The main goal is to check accuracy over time."
    }
  ],
  "simple": "A model can be right when it goes live and drift later. Regular checks show when its results start to fall behind reality.",
  "why": "Monitoring compares actual results with the model's forecasts over time. A pattern of misses is the early sign that a model needs review.",
  "atWork": "Set a schedule for monitoring each model. Agree in advance what size of miss triggers a review."
},
{
  "id": "mrm-106",
  "topic": "mrm",
  "tier": 1,
  "format": "num",
  "card": "mrm-monitoring",
  "q": "A model's range is built so that actual losses fall outside it in about 5% of quarters. Over 20 quarters, actual losses fell outside the range in 3 quarters. How many times more often than expected is that?",
  "answer": 3,
  "tol": 0.1,
  "unit": "×",
  "simple": "Find how many misses you expected. Then divide the actual misses by that number.",
  "why": "Expected misses = 5% × 20 = 1 quarter. Actual misses = 3. So 3 ÷ 1 = 3 times as many. The actual miss rate is 3 ÷ 20 = 15%, against 5% expected.",
  "atWork": "Track the miss rate every quarter. Compare it with the rate you expected when you set the range."
},
{
  "id": "mrm-107",
  "topic": "mrm",
  "tier": 1,
  "format": "mcq",
  "card": "mrm-overlays",
  "q": "The model says $40m. Management wants to add a $5m overlay, a manual adjustment, because of 'a feeling about the economy'. There is no written note. What should the bank require?",
  "options": [
    {
      "t": "A written reason, a size, and a date to review the overlay",
      "ok": true,
      "why": "Correct. An overlay is for a known risk the model misses. It needs a reason, a size, and a plan to remove it."
    },
    {
      "t": "Nothing, because management can adjust any number it wants",
      "why": "Management can add overlays, but each one must be written down and reviewed."
    },
    {
      "t": "Change the model's code quietly so the overlay is hidden in the result",
      "why": "Hiding an adjustment inside the model is a control problem. Show the overlay as its own line."
    },
    {
      "t": "Ban all overlays, because a model result must never be changed",
      "why": "Overlays are allowed for known gaps. The rule is to record and review them, not to ban them."
    }
  ],
  "simple": "An overlay is a manual change to a model result. It needs a written reason, a size and a review date.",
  "why": "Overlays cover known risks that the model misses. Without a record, no one can check them or remove them when the model improves.",
  "atWork": "For each overlay, write the risk it covers, how big it is, and when it will be removed."
},
{
  "id": "mrm-108",
  "topic": "mrm",
  "tier": 1,
  "format": "num",
  "card": "mrm-overlays",
  "q": "The model's loss estimate is $40m. Management adds a $5m overlay. What share of the final $45m is the overlay, in %?",
  "answer": 11.1,
  "tol": 0.2,
  "unit": "%",
  "simple": "The overlay's share is the overlay divided by the final total, not by the model number.",
  "why": "$5m ÷ $45m = 0.111, so 11.1%. Dividing by the $40m model number would give 12.5%, which uses the wrong base.",
  "atWork": "When you report an overlay's size, state the base you divided by. Use the final total unless you say otherwise."
},
{
  "id": "mrm-109",
  "topic": "mrm",
  "tier": 1,
  "format": "coef",
  "card": "mrm-monitoring",
  "q": "The model has run for four quarters. Read the gap table. What is the best first response?",
  "exhibit": {
    "type": "table",
    "head": [
      "Quarter",
      "Forecast (%)",
      "Actual (%)",
      "Gap (pp)"
    ],
    "rows": [
      [
        "2024 Q1",
        "2.0",
        "2.1",
        "0.1"
      ],
      [
        "2024 Q2",
        "2.1",
        "2.2",
        "0.1"
      ],
      [
        "2024 Q3",
        "2.2",
        "2.9",
        "0.7"
      ],
      [
        "2024 Q4",
        "2.3",
        "3.0",
        "0.7"
      ]
    ]
  },
  "options": [
    {
      "t": "Ignore it, because each gap is under 1 point",
      "why": "Under 1 point can still matter. The pattern across quarters matters more than each size."
    },
    {
      "t": "Remove 2024 Q3 and Q4 from the records so the gap looks smaller",
      "why": "Removing results to hide a gap is not acceptable practice. Keep the record and explain it."
    },
    {
      "t": "Change this quarter's forecast so it matches the actual value",
      "why": "A forecast should not be changed after the fact to match results. Find the cause first."
    },
    {
      "t": "Look into why the gap jumped in Q3, and check whether it keeps growing",
      "ok": true,
      "why": "Correct. The gap jumped from 0.1 to 0.7 pp and stayed there. That pattern needs an explanation."
    }
  ],
  "simple": "A gap is the actual value minus the forecast. A gap that jumps and stays high is a signal to investigate.",
  "why": "Gap = actual − forecast. It moved from 0.1 pp to 0.7 pp in Q3 and stayed there. Check the drivers and the scenario path before changing anything.",
  "atWork": "In each monitoring review, plot the gap over time. Look for a jump, then find its cause."
},
{
  "id": "mrm-110",
  "topic": "mrm",
  "tier": 1,
  "format": "coef",
  "card": null,
  "q": "The table shows model error by scenario. Where is the model weakest, and what should the bank do?",
  "exhibit": {
    "type": "table",
    "head": [
      "Scenario",
      "Model error (pp)",
      "Data covered"
    ],
    "rows": [
      [
        "Normal economy",
        "0.1",
        "2010 to 2022"
      ],
      [
        "Recession",
        "1.8",
        "No recession in the data"
      ],
      [
        "Fast rate rise",
        "0.9",
        "2022 only"
      ]
    ]
  },
  "options": [
    {
      "t": "In a recession: largest error, no data. Plan a check",
      "ok": true,
      "why": "Correct. A big error where data is missing is a clear limit. Write it down and plan a test or an overlay."
    },
    {
      "t": "In a fast rate rise, since its error of 0.9 is the largest one",
      "why": "The recession error, 1.8, is larger than 0.9. The recession is the weakest case."
    },
    {
      "t": "Nowhere, because the error in normal times is small",
      "why": "A small error in normal times says nothing about a recession. Each case needs its own check."
    },
    {
      "t": "Nowhere, because every error is under 2 points in size",
      "why": "Size alone is not the test. The recession error is 18 times the normal error, and it has no data behind it."
    }
  ],
  "simple": "A limitation is a case where the model is weak. Write it down, and say how you will check or cover that case.",
  "why": "The table shows an error of 1.8 in a recession, where the data has no examples. That is a clear limit to state, test and cover.",
  "atWork": "List every scenario type your data does not cover. Put each one in the limitations section."
},
{
  "id": "mrm-111",
  "topic": "mrm",
  "tier": 1,
  "format": "flaw",
  "card": "mrm-sr117",
  "q": "This is part of model documentation for an office property loss model. Tap the line that has a real problem.",
  "exhibit": {
    "type": "lines",
    "lines": [
      "Model: office property loss model, version 3.",
      "Purpose: estimate quarterly loss rates for stress testing.",
      "Data: loan performance and office vacancy rates, 2015 to 2024. Missing balances for 40 loans were set to zero, with no note.",
      "Validation: done by a separate team that did not build the model.",
      "Monitoring: actual losses are compared with forecasts each quarter.",
      "Limitations: the data has no recession, so recession results are less certain.",
      "Overlay: none this quarter, so the model result is used as is.",
      "Next review: scheduled for next year."
    ]
  },
  "flaws": [
    {
      "line": 2,
      "why": "Setting missing balances to zero changes the data without a record. It can make loans look smaller and bias the loss rates. Missing data needs a stated fix and a note."
    }
  ],
  "simple": "Missing data needs a clear, written fix. Setting it to zero without a note can change the results and hide the problem.",
  "why": "Data quality is part of model risk. A silent fix to missing values can bias the model. The other lines are normal: a separate validator, regular monitoring and a stated limit.",
  "atWork": "Ask how missing data was handled. Check that each fix is written down with its reason."
}
);
