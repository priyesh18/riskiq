// Foundation (tier 1) statistics items. Plain English on purpose.
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
{
  "id": "stats-100",
  "topic": "stats",
  "tier": 1,
  "format": "mcq",
  "card": "stats-bias-tails",
  "q": "Five quarterly losses in $m: 1, 2, 2, 3, 50. Which number best describes a typical quarter?",
  "options": [
    {
      "t": "The median, $2m, because one $50m loss pulls the average far above most quarters.",
      "ok": true,
      "why": "Correct. The middle value is $2m. One big loss lifts the mean, so the median describes a typical quarter better."
    },
    {
      "t": "The mean of $11.6m, because it uses every value in the list.",
      "why": "The mean does use every value, but one $50m loss pulls it far up. It is a poor typical value here."
    },
    {
      "t": "The total of $58m, because a typical quarter is the sum of all the losses.",
      "why": "A total is for the whole period, not one quarter. Five quarters add up to $58m, so one quarter is much less."
    },
    {
      "t": "The biggest loss of $50m, since it is the number that matters most for capital planning.",
      "why": "The biggest loss is the worst case, not the typical one. Stress tests use it, but it does not describe a usual quarter."
    }
  ],
  "simple": "The average can jump because of one extreme value. The median is the middle value, so one outlier does not pull it.",
  "why": "Sorted: 1, 2, 2, 3, 50. The middle value is 2. The mean is 58 ÷ 5 = 11.6, pulled up by the 50. For losses with a few big spikes, show both.",
  "atWork": "When a loss series has a few big spikes, show the median next to the mean."
},
{
  "id": "stats-101",
  "topic": "stats",
  "tier": 1,
  "format": "num",
  "card": null,
  "q": "Quarterly loss rates have a mean of 1.5% and a standard deviation (SD) of 0.4 points. One quarter had a loss rate of 2.3%. How many standard deviations above the mean is it?",
  "answer": 2,
  "tol": 0.05,
  "unit": "SD",
  "simple": "Find how far the value is above the mean. Then divide by the standard deviation. This shows how unusual the value is.",
  "why": "Distance from the mean = 2.3 − 1.5 = 0.8. Divide by the SD: 0.8 ÷ 0.4 = 2. The quarter is 2 SD above the mean, which is unusual in a normal pattern.",
  "atWork": "Express a surprise in standard deviations. A 2 SD miss is a clear signal. A 0.5 SD miss is not."
},
{
  "id": "stats-102",
  "topic": "stats",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "Portfolio X loses 2.9% to 3.1% each quarter. Portfolio Y loses between 0% and 6%. Both average 3%. Which has the higher standard deviation (SD)?",
  "options": [
    {
      "t": "Portfolio X, because a narrow range of losses always signals a riskier book.",
      "why": "A narrow range means steady losses. Steady losses are easier to plan for, so X is the less risky book."
    },
    {
      "t": "Portfolio Y, because its quarterly losses spread far from the 3% average.",
      "ok": true,
      "why": "Correct. Y's losses sit far from the average, so its SD is large. X's stay close to it, so its SD is small."
    },
    {
      "t": "They are the same, because both portfolios have the same average loss of 3% each quarter.",
      "why": "Equal averages do not mean equal spread. SD measures spread, and the two portfolios spread very differently."
    }
  ],
  "simple": "Standard deviation (SD) measures how far values spread from the average. Wide swings mean a large SD, and steady values mean a small SD.",
  "why": "Y's losses range from 0% to 6%, far from the 3% average. X's stay within 0.1 points of it. Y has the much larger SD.",
  "atWork": "Look at SD next to the average. Two portfolios with the same average can carry very different risk."
},
{
  "id": "stats-103",
  "topic": "stats",
  "tier": 1,
  "format": "mcq",
  "card": null,
  "q": "Quarterly loss rates are roughly normal, with a mean of 2% and a standard deviation of 0.5 points. About what share of quarters fall between 1.5% and 2.5%?",
  "options": [
    {
      "t": "About 99.7%, since three standard deviations cover almost every value under any normal curve, including extremes.",
      "why": "Three standard deviations cover about 99.7%. This range is only one standard deviation on each side."
    },
    {
      "t": "About 50%, because half of all quarters always fall below the mean.",
      "why": "Half fall below the mean, but this range is not the lower half. It is one standard deviation around the mean."
    },
    {
      "t": "About 68%, because the range covers one standard deviation on each side of the mean.",
      "ok": true,
      "why": "Correct. The range is the mean plus or minus 0.5. That is one standard deviation, and it holds about 68% of values."
    },
    {
      "t": "About 95%, because the normal curve always puts 95% within two standard deviations.",
      "why": "That is true, but this range spans only one standard deviation on each side. Two would be 1.0 to 3.0."
    }
  ],
  "simple": "In a normal pattern, about 68% of values fall within one standard deviation of the mean. About 95% fall within two.",
  "why": "One standard deviation is 0.5 points, so 1.5% to 2.5% is the mean plus or minus one standard deviation. That covers about 68% of quarters.",
  "atWork": "Use the 68 and 95 rule for a quick range check. Real losses can have more extreme quarters, so check the actual history."
},
{
  "id": "stats-104",
  "topic": "stats",
  "tier": 1,
  "format": "num",
  "card": null,
  "q": "Using the same losses (mean 2%, standard deviation 0.5 points), a normal pattern covers about 95% of quarters. What is the upper edge of that range, in %? Use two standard deviations.",
  "answer": 3,
  "tol": 0.05,
  "unit": "%",
  "simple": "A normal pattern puts about 95% of values within two standard deviations of the mean. The upper edge is the mean plus two standard deviations.",
  "why": "2 + 2 × 0.5 = 3.0%. The 5% outside the range is split evenly, so about 2.5% of quarters sit above 3.0%.",
  "atWork": "Set a warning level at the upper edge of this range. A loss above it should be rare, so explain any breach."
},
{
  "id": "stats-105",
  "topic": "stats",
  "tier": 1,
  "format": "flaw",
  "card": "stats-pd-testing",
  "q": "Excerpt from a memo on a new small-business segment. Tap every line with a real problem.",
  "exhibit": {
    "type": "lines",
    "lines": [
      "Pilot: 20 small-business loans opened in Q2 under the new rules.",
      "Default rate in the pilot: 0 of 20, which is 0%.",
      "Conclusion: the segment is safe, and its default rate is 0%.",
      "Next step: compare with the 5,000 older loans before any pricing change.",
      "Caveat: the pilot ran for one quarter only.",
      "Twenty loans is a small sample, so the true rate could be well above zero."
    ]
  },
  "flaws": [
    {
      "line": 2,
      "why": "Twenty loans is too few to prove a 0% default rate. The true rate could be well above zero. Say the result is uncertain."
    }
  ],
  "simple": "A small sample can show a rate far from the truth. Twenty loans is too few to prove that the default rate is zero.",
  "why": "With 20 loans, one extra default would move the rate by 5 points. Report a range, not a single zero.",
  "atWork": "Before you call a segment safe, check how many loans and defaults the result is based on."
},
{
  "id": "stats-106",
  "topic": "stats",
  "tier": 1,
  "format": "num",
  "card": "stats-inference",
  "q": "A default-rate estimate from 400 loans has a margin of plus or minus 3 points. Assume the margin shrinks with the square root of the number of loans. How wide is the margin with 1,600 loans, in points?",
  "answer": 1.5,
  "tol": 0.1,
  "unit": "pts",
  "simple": "A bigger sample gives a narrower margin, but not in a straight line. Four times the loans only halves the margin.",
  "why": "√(1,600 ÷ 400) = √4 = 2. So the margin is 3 ÷ 2 = 1.5 points. Four times the loans only halves the margin.",
  "atWork": "Before asking for more data, check whether the extra cost buys a useful drop in the margin."
},
{
  "id": "stats-107",
  "topic": "stats",
  "tier": 1,
  "format": "mcq",
  "card": "stats-pd-testing",
  "q": "A screen catches 90% of loans that will default, and wrongly flags 5% of good loans. Only 1% of loans default. Of all loans the screen flags, what share will actually default?",
  "options": [
    {
      "t": "Most of them, because the screen catches 90% of all defaults.",
      "why": "Catching 90% of defaults is not the same as most flags being defaults. Here most flags are false."
    },
    {
      "t": "Only about 15%, because most loans are good and the false flags add up.",
      "ok": true,
      "why": "Correct. Of about 585 flags per 10,000 loans, about 90 are real defaults. Most flags are false alarms."
    },
    {
      "t": "About 5%, because that is the share of good loans that get flagged wrongly.",
      "why": "5% is the false-flag rate for good loans. It is not the share of all flags that are real defaults."
    },
    {
      "t": "About 50%, since a flag is a coin flip between good and bad outcomes for each loan.",
      "why": "A flag is not a coin flip. The screen beats chance, but rare defaults make most of its flags false."
    }
  ],
  "simple": "A base rate is how common a problem is overall. When a problem is rare, most alarms can be false, even for a good test.",
  "why": "Per 10,000 loans: 100 default and 90 are flagged. Of 9,900 good loans, 5% (495) are flagged. Total flags 585, so 90 ÷ 585 ≈ 15%.",
  "atWork": "Before you act on a flag, ask how rare the problem is. Then estimate how many flags will be false."
},
{
  "id": "stats-108",
  "topic": "stats",
  "tier": 1,
  "format": "mcq",
  "card": "stats-bias-tails",
  "q": "A bank studies the default rate of loans it approved. It has no data on the applicants it turned down. What is the limit of this study?",
  "options": [
    {
      "t": "It cannot show how rejected applicants did, so it may not fit all of them",
      "ok": true,
      "why": "Correct. The data covers only approved loans. A model built on it may not fit the people the bank rejected. This is selection bias."
    },
    {
      "t": "There is no limit, because approved loans are the only data a bank has",
      "why": "Having only this data is the problem, not the answer. The missing group can behave very differently."
    },
    {
      "t": "The study is too large, because approved loans are the biggest group",
      "why": "The size is not the issue. The missing rejected group is."
    },
    {
      "t": "Defaults among approved loans are always zero, so the study shows nothing",
      "why": "Approved loans do default. The problem is that the rejected group is missing."
    }
  ],
  "simple": "A study sees only the people in its data. If a group is missing, the results may not fit that group.",
  "why": "Models trained on approved loans only see part of the picture. Any use on the full applicant pool depends on the missing group behaving like the approved group.",
  "atWork": "Before you use a model, ask which group is missing from its data. Plan a check for that group."
},
{
  "id": "stats-109",
  "topic": "stats",
  "tier": 1,
  "format": "coef",
  "card": null,
  "q": "The table shows loss-rate percentiles from 100 quarters of history. Which statement is correct?",
  "exhibit": {
    "type": "table",
    "head": [
      "Percentile",
      "Quarterly loss rate"
    ],
    "rows": [
      [
        "50th (median)",
        "1.2%"
      ],
      [
        "75th",
        "2.0%"
      ],
      [
        "90th",
        "3.1%"
      ],
      [
        "95th",
        "4.4%"
      ]
    ]
  },
  "options": [
    {
      "t": "The average quarter loses 4.4%, which is the 95th percentile.",
      "why": "The 95th percentile is not the average. The median, 1.2%, is the middle quarter."
    },
    {
      "t": "About 5 out of every 100 quarters lost more than 4.4%.",
      "ok": true,
      "why": "Correct. The 95th percentile is the cut-off that 95% of quarters fall below. So 5 in 100 lost more."
    },
    {
      "t": "Only 1 in 100 quarters lost more than 2.0%, which is the 75th percentile.",
      "why": "The 75th percentile means 1 in 4 quarters lost more than 2.0%, not 1 in 100."
    },
    {
      "t": "The 90th percentile means that 90 out of every 100 quarters lost more than 3.1%.",
      "why": "This flips the meaning. 90 out of 100 quarters lost less than 3.1%, so only about 10 lost more."
    }
  ],
  "simple": "A percentile is a cut-off. The 95th percentile is the loss that only about 5% of quarters exceed. It is not the average.",
  "why": "The 95th percentile is 4.4%, so about 5 of every 100 quarters lost more than 4.4%. The median, 1.2%, means half the quarters lost more than that.",
  "atWork": "Use percentiles to set stress levels, such as the 95th or 99th percentile of past losses. Say which one you used."
},
{
  "id": "stats-110",
  "topic": "stats",
  "tier": 1,
  "format": "mcq",
  "card": "stats-bias-tails",
  "q": "A team has only 20 quarters of loss history. It reports a '99th percentile' loss of $80m. That is the largest loss in the 20 quarters. What is the problem?",
  "options": [
    {
      "t": "With 20 quarters, it is only the worst quarter seen. Too short for a 1-in-100 event",
      "ok": true,
      "why": "Correct. A 99th percentile needs about 100 observations or more to be estimated. With 20, it just copies the maximum."
    },
    {
      "t": "There is no problem, because the largest value is always the 99th percentile",
      "why": "Only with a very large data set. With 20 values, the largest is just the worst case so far."
    },
    {
      "t": "The number is too high, because a percentile is always below the average",
      "why": "A percentile is not below the average. The 99th percentile is near the top of the range."
    },
    {
      "t": "The number is fine as long as it is called a percentile in the memo",
      "why": "A name does not make the number reliable. The data length decides that."
    }
  ],
  "simple": "To describe a rare event, you need enough history to have seen it. Twenty quarters cannot show a 1-in-100 event.",
  "why": "A 99th percentile means a loss only 1% of quarters exceed. To estimate it, you need many quarters. With 20, the estimate is just the worst quarter seen, and the real tail may be worse.",
  "atWork": "State how many observations sit behind each percentile. Treat extreme percentiles from short data as a floor, not a limit."
}
);
