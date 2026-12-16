// Foundation (tier 1) machine learning items. Plain English on purpose.
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
{
  "id": "ml-100",
  "topic": "ml",
  "tier": 1,
  "format": "mcq",
  "card": "ml-trees",
  "q": "A bank builds a decision tree to flag loans that may default. Its first split asks: is the credit score below 620? What does this split do?",
  "options": [
    {
      "t": "It draws one straight line through all loans, using credit score as its only input.",
      "why": "This describes a straight-line model. A tree makes cuts, and each cut sends loans into groups."
    },
    {
      "t": "It ranks all loans from highest to lowest score and keeps only the top 10%.",
      "why": "That is a cut-off rule, not a split. A tree asks a yes or no question about each loan."
    },
    {
      "t": "It sends loans into two groups, picked so the defaults in each group look more alike.",
      "ok": true,
      "why": "Correct. A tree looks for the cut that makes each group more alike. Then it repeats the step inside each group."
    },
    {
      "t": "It rescales every credit score so the scores sit between 0 and 1.",
      "why": "Trees do not need scaled inputs. They only ask whether a value is above or below a cut."
    }
  ],
  "simple": "A decision tree asks yes-or-no questions about each loan. Each question splits the loans into two groups with different default risk.",
  "why": "Each split is chosen to make the outcomes in each group more alike. Then the tree repeats the same step inside each group.",
  "atWork": "When you review a tree, read the first two or three splits. Ask whether each cut has a clear business reason."
},
{
  "id": "ml-101",
  "topic": "ml",
  "tier": 1,
  "format": "mcq",
  "card": "ml-trees",
  "q": "A tree scores 99% on the loans it learned from, but only 70% on new loans. What is the most likely problem?",
  "options": [
    {
      "t": "The tree is too simple, so it misses the main pattern in both sets of loans.",
      "why": "A too-simple tree usually does poorly on both sets. This tree does very well on the training loans, so this is not the cause."
    },
    {
      "t": "The new loans are better quality, so the tree should score higher on them.",
      "why": "Better loans would mean fewer defaults. That does not explain why the same tree scores so differently on the two sets."
    },
    {
      "t": "The tree memorized quirks of its training loans, which do not show up in new loans.",
      "ok": true,
      "why": "Correct. This is overfitting. The model learned noise in the training data, so it does poorly on new data."
    },
    {
      "t": "The test is broken, so the 70% score cannot be trusted and should be thrown out entirely.",
      "why": "The test is the honest check. Dismissing it skips the real lesson: the model learned too much detail from its training loans."
    }
  ],
  "simple": "Overfitting means a model learns the noise in its training data. It scores well on loans it has seen, and poorly on new loans.",
  "why": "A model should be judged on loans it did not learn from. A big gap between training and test scores is the warning sign.",
  "atWork": "Always report scores on loans held back from training. If training and test scores differ a lot, simplify the model."
},
{
  "id": "ml-102",
  "topic": "ml",
  "tier": 1,
  "format": "mcq",
  "card": "ml-metrics-drift",
  "q": "A model says the average default chance is 5%. In the next year, only 2% of loans default. It still ranks risky loans above safe loans well. What is wrong with it?",
  "options": [
    {
      "t": "Its predicted level is too high, so it is poorly calibrated even if its ranking is good",
      "ok": true,
      "why": "Correct. Calibration asks whether predicted rates match real rates. A model can rank well and still predict the wrong level."
    },
    {
      "t": "Its ranking must be poor, because a wrong level always means a wrong ranking",
      "why": "Ranking and level are different. A model can order loans well and still be off in level."
    },
    {
      "t": "Nothing, because 5% and 2% are both small numbers",
      "why": "The gap is large in relative terms. The model predicts 2.5 times too many defaults."
    },
    {
      "t": "It is overfit, because its predictions do not match the next year's data",
      "why": "Overfitting is about a gap between training and test scores. A wrong level needs a calibration check."
    }
  ],
  "simple": "Calibration asks whether predicted rates match real rates. A model can rank loans well and still predict the wrong level.",
  "why": "The model predicts 5% and the real rate is 2%, so it is 2.5 times too high. This matters when predictions become dollar losses, such as in a stress test.",
  "atWork": "Compare predicted and actual default rates by risk group each year. Do not rely on ranking scores alone."
},
{
  "id": "ml-103",
  "topic": "ml",
  "tier": 1,
  "format": "mcq",
  "card": "ml-metrics-drift",
  "q": "A portfolio has 2% defaults. A model says 'no default' for every loan. What is its accuracy, and what does that show?",
  "options": [
    {
      "t": "2% accuracy, because the model misses every default in the portfolio.",
      "why": "The model is right on the 98% of loans that do not default. So its accuracy is 98%, not 2%."
    },
    {
      "t": "98% accuracy, but it catches no defaults, so accuracy hides a useless model.",
      "ok": true,
      "why": "Correct. Accuracy is high only because most loans are fine. Check how many real defaults the model catches."
    },
    {
      "t": "98% accuracy, so it is a strong model and can go into production.",
      "why": "High accuracy is not enough. This model never flags a loan, so it cannot help the bank act."
    },
    {
      "t": "50% accuracy, which is the normal starting point for any model built on this kind of portfolio data.",
      "why": "50% is a coin flip between two equal groups. This portfolio is 98% good loans, so the comparison is wrong."
    }
  ],
  "simple": "When defaults are rare, accuracy can look high for a useless model. Always check how many real defaults the model catches.",
  "why": "If 98% of loans are fine, a model that always says 'fine' scores 98%. Measure defaults caught, not only accuracy.",
  "atWork": "Show the share of defaults caught next to accuracy, every time you show a model's score."
},
{
  "id": "ml-104",
  "topic": "ml",
  "tier": 1,
  "format": "num",
  "card": "ml-metrics-drift",
  "q": "A portfolio has 10,000 loans. Of these, 200 default (2%). A model flags 150 loans as risky. Of those flagged, 120 default. What share of all defaults does the model catch, in %?",
  "answer": 60,
  "tol": 0.5,
  "unit": "%",
  "simple": "The catch rate is the share of all real defaults that the model flags. Divide the defaults flagged by all real defaults.",
  "why": "Catch rate = defaults flagged ÷ all defaults = 120 ÷ 200 = 0.60, so 60%. The other 30 flagged loans are false alarms, since 150 − 120 = 30.",
  "atWork": "Ask two questions for any flag rule: what share of real defaults does it catch, and how many good loans does it flag?"
},
{
  "id": "ml-105",
  "topic": "ml",
  "tier": 1,
  "format": "mcq",
  "card": "ml-metrics-drift",
  "q": "A default model has an area under the curve (AUC) of 0.80. What does this number tell you, in plain words?",
  "options": [
    {
      "t": "80% of loans are classified correctly once a cutoff is picked.",
      "why": "That describes accuracy at one cutoff. AUC does not depend on a cutoff at all."
    },
    {
      "t": "Four in five defaults are explained by the inputs the model uses.",
      "why": "AUC does not measure how much of the default is explained. It measures how well risky loans are ranked above safe ones."
    },
    {
      "t": "A random defaulter scores higher than a random good loan, 80% of the time.",
      "ok": true,
      "why": "Correct. AUC is the chance that a risky loan outranks a safe one. It ranks loans, but it says nothing about the cutoff."
    },
    {
      "t": "The model's average prediction misses the true default rate by about 20%, measured across every loan in the portfolio.",
      "why": "That describes calibration, which is how close predicted rates are to real rates. AUC is about ranking, not size."
    }
  ],
  "simple": "AUC measures ranking. It asks how often a risky loan gets a higher score than a safe loan. It says nothing about the cutoff.",
  "why": "An AUC of 0.5 is no better than a coin flip. An AUC of 1.0 is a perfect ranking. Pick cutoffs separately, using catch and false-alarm rates.",
  "atWork": "Use AUC to compare how well two models rank loans. Use catch and false-alarm rates to set the cutoff."
},
{
  "id": "ml-106",
  "topic": "ml",
  "tier": 1,
  "format": "mcq",
  "card": "ml-shap-governance",
  "q": "A tree model ranks unemployment first on feature importance. Which conclusion is safe to draw?",
  "options": [
    {
      "t": "Higher unemployment always raises the predicted default risk.",
      "why": "Importance does not show direction. Unemployment may raise risk in one range and lower it in another."
    },
    {
      "t": "Unemployment causes defaults, so it is the main driver of losses.",
      "why": "Importance shows how much the model uses an input. It does not prove cause, because a linked factor may be the real cause."
    },
    {
      "t": "Unemployment drives more of the model's predictions than the other inputs.",
      "ok": true,
      "why": "Correct. Importance ranks how much each input helps the model's predictions. That is all it shows."
    },
    {
      "t": "The model will keep ranking unemployment first when it is trained on next year's data.",
      "why": "Rankings can change when the data changes. Importance is a check to repeat, not a fixed fact."
    }
  ],
  "simple": "Feature importance shows how much a model relies on each input. It does not show direction, cause, or whether the ranking will last.",
  "why": "Importance ranks inputs by how much they help predictions. It does not say whether an input pushes risk up or down.",
  "atWork": "Pair importance with a plot of predicted risk against that input before you explain a driver to a validator."
},
{
  "id": "ml-107",
  "topic": "ml",
  "tier": 1,
  "format": "coef",
  "card": "ml-trees",
  "q": "The table shows the two groups made by one tree split. Which statement about this split is correct?",
  "exhibit": {
    "type": "table",
    "head": [
      "Split on credit score",
      "Loans",
      "Defaults",
      "Default rate"
    ],
    "rows": [
      [
        "Below 620",
        "1,000",
        "90",
        "9.0%"
      ],
      [
        "620 or above",
        "4,000",
        "40",
        "1.0%"
      ],
      [
        "All loans",
        "5,000",
        "130",
        "2.6%"
      ]
    ]
  },
  "options": [
    {
      "t": "The split adds no value, because both groups default at nearly the same rate, so the cut is useless.",
      "why": "The rates are 9.0% and 1.0%, which are far apart. The split separates risk well."
    },
    {
      "t": "The split is weak, because only 130 of the 5,000 loans default overall.",
      "why": "Total defaults do not judge a split. Compare the default rate inside each group."
    },
    {
      "t": "The below-620 group defaults at about nine times the rate of the other group.",
      "ok": true,
      "why": "Correct. 9.0% ÷ 1.0% = 9. The split puts most of the risk in one group."
    },
    {
      "t": "The split helps because the 620-or-above group has 4,000 loans in it.",
      "why": "Group size alone says nothing about risk. Compare default rates instead."
    }
  ],
  "simple": "A tree split creates two groups. Compare the default rate in each group. A big gap means the split separates risk well.",
  "why": "9.0% ÷ 1.0% = 9, so the below-620 group is about nine times riskier. Group size alone does not show risk.",
  "atWork": "For each proposed cut, compare default rates inside each group. Group sizes alone do not show the value of a cut."
},
{
  "id": "ml-108",
  "topic": "ml",
  "tier": 1,
  "format": "mcq",
  "card": "ml-cv-leakage",
  "q": "A team will score loans made next year. Which way to split the data gives the most honest test?",
  "options": [
    {
      "t": "Train on 2015–2021 loans, then test on 2022–2023 loans, which come later in time.",
      "ok": true,
      "why": "Correct. A time-based split tests the model on later data, like the loans it will score next year."
    },
    {
      "t": "Pick loans at random from all years, and keep 30% of them for testing.",
      "why": "A random split mixes past and future loans. The model can then look good because it has seen the same period."
    },
    {
      "t": "Train on 2022–2023 loans, then test on 2015–2021 loans.",
      "why": "This reverses time. The model learns from newer loans and is tested on older ones, which tells you little about next year."
    },
    {
      "t": "Train on every loan from every year, then test on the 2023 loans, which the model has already seen during training.",
      "why": "A test on data the model already saw is not a test. It gives an overly kind score."
    }
  ],
  "simple": "Test the model on later data than it trained on. This copies the job of scoring future loans. Random splits can look better than reality.",
  "why": "A time-based split shows whether the model holds up when conditions change. It is the honest check for models that forecast.",
  "atWork": "For any model that scores future loans, split by date and report results on the latest period."
},
{
  "id": "ml-109",
  "topic": "ml",
  "tier": 1,
  "format": "num",
  "card": "ml-metrics-drift",
  "q": "A model flags 400 loans as risky. Of these, 100 default. What share of the flagged loans really default, in %?",
  "answer": 25,
  "tol": 0.5,
  "unit": "%",
  "simple": "Divide the flagged loans that really default by all flagged loans. This tells you how many flags are correct.",
  "why": "Share = 100 ÷ 400 = 0.25, so 25%. The other 300 flagged loans are false alarms. This share is called precision.",
  "atWork": "Ask two questions of every flag rule: how many defaults does it catch, and how many of its flags are correct?"
},
{
  "id": "ml-110",
  "topic": "ml",
  "tier": 1,
  "format": "flaw",
  "card": "ml-cv-leakage",
  "q": "Excerpt from a memo for a card default tree model. Tap the line with a real problem.",
  "exhibit": {
    "type": "lines",
    "lines": [
      "Model: decision tree for 12-month card default, accounts opened 2018–2023.",
      "Test set: the latest 20% of accounts by date, kept out of training.",
      "Inputs: credit score, balance, utilization and 'collections status at month 12'.",
      "Tuning: tree depth chosen by results on a separate validation set.",
      "Result: AUC 0.88 on the test set, against 0.90 on training.",
      "Top driver: credit score, which matches how underwriters use it today."
    ]
  },
  "flaws": [
    {
      "line": 2,
      "why": "'Collections status at month 12' is only known after the 12 months have passed. The model could not use it when it decides on a new account. This is leakage, so the results look better than they would in use."
    }
  ],
  "simple": "A model may only use facts known when the decision is made. Using later facts makes the results look better than they are.",
  "why": "Leakage means an input holds information from after the decision time. It can make test scores look great. In real use, the input is not available.",
  "atWork": "For each input, ask: would I know this on the day I make the decision? If not, remove it."
},
{
  "id": "ml-111",
  "topic": "ml",
  "tier": 1,
  "format": "coef",
  "card": "ml-metrics-drift",
  "q": "The table shows three cutoffs for flagging loans. The portfolio has 200 defaults in total. Which statement is correct?",
  "exhibit": {
    "type": "table",
    "head": [
      "Cutoff score",
      "Loans flagged",
      "Defaults caught",
      "Good loans flagged"
    ],
    "rows": [
      [
        "0.30",
        "3,000",
        "180",
        "2,820"
      ],
      [
        "0.50",
        "1,000",
        "120",
        "880"
      ],
      [
        "0.70",
        "300",
        "60",
        "240"
      ]
    ]
  },
  "options": [
    {
      "t": "Moving the cutoff changes the number of defaults caught, but not the good loans flagged.",
      "why": "Both numbers change with the cutoff. A higher cutoff flags fewer good loans, and it also catches fewer defaults."
    },
    {
      "t": "The 0.70 cutoff is best, because it flags the fewest loans to review.",
      "why": "Fewest flags is not the goal. The cost of missed defaults must be weighed against the review workload."
    },
    {
      "t": "The 0.30 cutoff is safest, because it flags the most loans overall, so it misses no defaults at all.",
      "why": "At 0.30, 180 of 200 defaults are caught, so 20 are missed. More flags do not mean zero misses."
    },
    {
      "t": "Raising the cutoff from 0.30 to 0.70 catches fewer defaults, but flags far fewer good loans.",
      "ok": true,
      "why": "Correct. Defaults caught fall from 180 to 60. Good loans flagged fall from 2,820 to 240."
    }
  ],
  "simple": "A cutoff sets how risky a loan must look before it is flagged. Higher cutoffs flag fewer loans, and they may catch fewer defaults.",
  "why": "At 0.70, 60 of 200 defaults are caught and 240 good loans are flagged. At 0.30, 180 are caught and 2,820 good loans are flagged. Business trade-offs set the cutoff.",
  "atWork": "Show a cutoff table with defaults caught and good loans flagged. Record who chose the trade-off and why."
}
);
