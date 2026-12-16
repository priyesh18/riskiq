// Foundation (tier 1) pricing items. Plain English on purpose.
(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.cards.push(
{
  "id": "price-foundation",
  "topic": "price",
  "title": "Money later, rates and bond prices",
  "slides": [
    {
      "h": "Money later is worth less",
      "b": "A dollar due next year is worth less than a dollar today. To find today's value, divide by one plus the rate, once for each year. This is called **present value (PV)**. A payment far away is divided more times, so it is worth less today."
    },
    {
      "h": "Rates up, bond prices down",
      "b": "A bond pays fixed amounts. When new bonds pay more, buyers pay less for the old one. So its price falls. When rates fall, the price rises."
    },
    {
      "h": "Coupon is not yield",
      "b": "The coupon is the fixed cash a bond pays each year. The yield is what a buyer earns at today's price. If you pay more than face value, you earn less than the coupon rate. If you pay less, you earn more."
    },
    {
      "h": "Options: call and put",
      "b": "A **call** gives the right to buy at a set price. A **put** gives the right to sell at a set price. At the end date, an option pays only if the price is on the right side of the set price. **Delta** shows how much the option price moves when the stock moves $1."
    },
    {
      "h": "Credit spread",
      "b": "A company bond pays more than a government bond of the same length. The gap is the **credit spread**. It pays investors for the chance the company does not repay."
    }
  ]
}
);
self.RISKIQ.items.push(
{
  "id": "price-100",
  "topic": "price",
  "tier": 1,
  "format": "mcq",
  "card": "price-foundation",
  "q": "A bank will receive $1,100 in one year. The interest rate is 10% a year. What is that payment worth today?",
  "options": [
    {
      "t": "$1,100, the same amount",
      "why": "Money due later is worth less today. Waiting costs the interest you could have earned now."
    },
    {
      "t": "$1,000, the amount divided by 1.10",
      "ok": true,
      "why": "Correct. One year at 10% means dividing by 1.10. $1,100 ÷ 1.10 = $1,000."
    },
    {
      "t": "$990, the amount less 10%",
      "why": "Taking off 10% is a common shortcut, but it is not the right method. It gives $990, which is too low."
    },
    {
      "t": "$1,210, the amount grown for two years",
      "why": "This grows the money by two years of interest. The payment is one year away, and it is worth less than $1,100 today, not more."
    }
  ],
  "simple": "Money due later is worth less today. Divide the future amount by one plus the rate for each year. Here, $1,100 ÷ 1.10 = $1,000.",
  "why": "Present value (PV) = future amount ÷ (1 + rate)^years. With one year and a 10% rate, PV = 1,100 ÷ 1.10 = 1,000.",
  "atWork": "When a forecast shows a future cash flow, discount it to today at the scenario rate before you add it to a total."
},
{
  "id": "price-101",
  "topic": "price",
  "tier": 1,
  "format": "mcq",
  "card": "price-duration",
  "q": "A bond pays $50 a year, and $1,000 at the end of 10 years. Market interest rates rise from 5% to 7%. What happens to the bond's price?",
  "options": [
    {
      "t": "It falls, because new bonds pay more",
      "ok": true,
      "why": "Correct. Buyers can get 7% on new bonds, so they pay less for this fixed $50 stream. The price falls."
    },
    {
      "t": "It rises, because the $50 payments get bigger",
      "why": "The $50 payments are fixed. They do not grow when rates rise."
    },
    {
      "t": "It stays the same, since the bond still pays the same $50 each year and $1,000 at the end",
      "why": "The bond's own payments do not change. But buyers now compare them with 7% bonds, so the price they pay changes."
    },
    {
      "t": "It rises, because the bank earns more interest on it",
      "why": "The bond pays the same cash. A higher market rate lowers its value to a buyer, not raises it."
    }
  ],
  "simple": "A bond pays fixed amounts. When new bonds pay a higher rate, buyers pay less for the old bond. So its price falls.",
  "why": "A bond's price is the present value of its fixed payments. A higher market rate means a higher discount rate, which means a lower present value.",
  "atWork": "In a rate-up stress, check the fixed-rate bond values first. They fall, and the size of the fall depends on how long the bonds last."
},
{
  "id": "price-102",
  "topic": "price",
  "tier": 1,
  "format": "num",
  "card": "price-duration",
  "q": "A bond is worth $100. Its modified duration (a number that shows rate sensitivity) is 4. Rates rise 0.5 percentage points. About how many dollars does the price fall?",
  "answer": 2,
  "tol": 0.05,
  "unit": "$",
  "simple": "Price change is about duration times price times the rate change. Here: 4 × $100 × 0.005 = $2.",
  "why": "Price change ≈ duration × price × change in rate = 4 × 100 × 0.005 = $2. So the price falls by about $2.",
  "atWork": "Use this shortcut to check a repricing report. Multiply duration, price and the rate move. If the number is far off, look for the error."
},
{
  "id": "price-103",
  "topic": "price",
  "tier": 1,
  "format": "num",
  "card": "price-duration",
  "q": "A bond position has a DV01 of $8,000. This means it loses $8,000 when rates rise 1 basis point (0.01 percentage points). Rates rise 25 basis points. About how much does the position lose, in $?",
  "answer": 200000,
  "tol": 1000,
  "unit": "$",
  "simple": "DV01 is the dollar loss for each basis point. Multiply it by the number of basis points. Here: 8,000 × 25 = 200,000.",
  "why": "Loss ≈ DV01 × basis points = 8,000 × 25 = $200,000. A 25 basis point rise is the same as 0.25 percentage points.",
  "atWork": "Check the unit first. A DV01 is per one basis point, not per percentage point."
},
{
  "id": "price-104",
  "topic": "price",
  "tier": 1,
  "format": "coef",
  "card": "price-duration",
  "q": "Rates rise 1 percentage point. Using the table, which bond loses the most dollar value? (Illustrative numbers.)",
  "exhibit": {
    "type": "table",
    "head": [
      "Bond",
      "Price ($)",
      "Modified duration (years)"
    ],
    "rows": [
      [
        "X",
        "100",
        "3"
      ],
      [
        "Y",
        "100",
        "8"
      ],
      [
        "Z",
        "50",
        "9"
      ]
    ]
  },
  "options": [
    {
      "t": "Bond X",
      "why": "Bond X has the lowest duration, so it loses the least. Loss = 3 × 100 × 0.01 = $3."
    },
    {
      "t": "Bond Y",
      "ok": true,
      "why": "Correct. Loss = 8 × 100 × 0.01 = $8, the largest of the three."
    },
    {
      "t": "Bond Z",
      "why": "Z has the highest duration, but its price is only $50. Loss = 9 × 50 × 0.01 = $4.50."
    },
    {
      "t": "All three lose the same dollar amount",
      "why": "Each bond has a different price and duration, so the losses differ."
    }
  ],
  "simple": "A bond's dollar loss depends on both its duration and its price. Multiply them together, then by the rate move.",
  "why": "Dollar loss ≈ duration × price × rate rise. X: 3.00. Y: 8.00. Z: 4.50. Y loses the most. Z looks worst by duration alone, but its price is half.",
  "atWork": "Rank positions by dollar duration (duration × market value), not by duration alone, before you pick the biggest rate risk."
},
{
  "id": "price-105",
  "topic": "price",
  "tier": 1,
  "format": "mcq",
  "card": "price-greeks",
  "q": "A call option gives the right to buy a share at $50. A put gives the right to sell a share at $50. At expiry, the share trades at $58. What does the put pay, per share?",
  "options": [
    {
      "t": "$0, since $58 beats the $50 sale price",
      "ok": true,
      "why": "Correct. A put is only useful if the share is below the set price. Here it is above, so the put expires with no value."
    },
    {
      "t": "$8, the share price minus the $50 set price",
      "why": "That is the call's payoff, not the put's. A call pays when the share is above the set price."
    },
    {
      "t": "$58, the full share price",
      "why": "The put does not give you the share. It gives the right to sell at $50."
    },
    {
      "t": "−$8, a loss on the option",
      "why": "An option buyer cannot lose more than the price paid. At expiry, the minimum payoff is zero."
    }
  ],
  "simple": "A put pays only when the share is below the set price. Here the share is at $58, above $50, so the put pays nothing.",
  "why": "Put payoff at expiry = max(strike − share price, 0) = max(50 − 58, 0) = 0. Call payoff = max(58 − 50, 0) = 8.",
  "atWork": "In a stress scenario, check which option pays and when. A put on a falling asset is the one that gains."
},
{
  "id": "price-106",
  "topic": "price",
  "tier": 1,
  "format": "mcq",
  "card": "price-greeks",
  "q": "A call option has a delta of 0.40. The stock price rises $1. About how much does the option price rise?",
  "options": [
    {
      "t": "About $0.40",
      "ok": true,
      "why": "Correct. Delta is the change in option price for a $1 move in the stock, for small moves. 0.40 × $1 = $0.40."
    },
    {
      "t": "About $1.00, the same as the stock",
      "why": "A call moves less than the stock. Delta below 1 means the option moves a fraction of the stock."
    },
    {
      "t": "About $0.04",
      "why": "This divides by ten by mistake. Delta is already per $1 of stock movement."
    },
    {
      "t": "About $4.00, because the option is leveraged and always moves more",
      "why": "Options can be leveraged, but the delta is 0.40 here. Each $1 stock move gives about $0.40 on the option."
    }
  ],
  "simple": "Delta tells you how much an option price moves for a $1 move in the stock. Here, 0.40 means about $0.40 for each $1.",
  "why": "Option price change ≈ delta × stock change for small moves = 0.40 × 1 = 0.40. This only holds for small moves; large moves need more.",
  "atWork": "Use delta for small moves. For big stress moves, revalue the option rather than multiply by delta."
},
{
  "id": "price-107",
  "topic": "price",
  "tier": 1,
  "format": "mcq",
  "card": "price-credit-mbs",
  "q": "A company bond yields 6%. A government bond with the same length yields 4%. What does the 2 percentage point gap mostly pay investors for?",
  "options": [
    {
      "t": "The chance the company does not repay",
      "ok": true,
      "why": "Correct. This gap is the credit spread. It pays for expected default losses, plus extra for the risk and for the difficulty of selling the bond quickly."
    },
    {
      "t": "A fee the seller keeps, so the buyer gets less",
      "why": "No fee is taken this way. The spread is part of the bond's yield, which the buyer receives."
    },
    {
      "t": "The extra interest the company pays on its bank loans",
      "why": "The spread is part of the bond's price in the market. It is set by investors, not by the company's bank loans."
    },
    {
      "t": "A tax the buyer pays on each coupon",
      "why": "The spread is the yield gap before any tax. Taxes are separate from the yield comparison."
    }
  ],
  "simple": "A company bond pays more than a government bond. The gap is the credit spread. It pays investors for the risk that the company does not repay.",
  "why": "Credit spread ≈ expected loss rate plus a premium for risk and for how hard the bond is to sell. A wider spread means the market sees more default risk.",
  "atWork": "When a stress test moves credit spreads, ask if the change comes from default risk or from harder selling. Each needs a different response."
},
{
  "id": "price-108",
  "topic": "price",
  "tier": 1,
  "format": "num",
  "card": "price-foundation",
  "q": "A bank will receive $500,000 in two years. The interest rate is 4% a year. What is that payment worth today, in $? (Illustrative numbers.)",
  "answer": 462278,
  "tol": 500,
  "unit": "$",
  "simple": "Divide the future amount by one plus the rate, once for each year. Here: $500,000 ÷ 1.04 ÷ 1.04.",
  "why": "PV = 500,000 ÷ 1.04² = 500,000 ÷ 1.0816 ≈ 462,278. Here 1.04 × 1.04 = 1.0816.",
  "atWork": "When a forecast gives a payment far away, discount it year by year. Do not just divide by the rate once."
},
{
  "id": "price-109",
  "topic": "price",
  "tier": 1,
  "format": "mcq",
  "card": "price-foundation",
  "q": "Two payments of $1,000 are due. One is due in 5 years, the other in 10 years. Both use the same interest rate. Which is worth more today?",
  "options": [
    {
      "t": "The 5-year payment, since it is due sooner",
      "ok": true,
      "why": "Correct. The 5-year payment has fewer years to discount, so its present value is higher."
    },
    {
      "t": "The 10-year payment, since it has more time to grow",
      "why": "Time works against the value here. A payment far away is discounted for longer."
    },
    {
      "t": "They are worth the same today, because the amounts and the rate are the same",
      "why": "Equal amounts and rates do not mean equal present values. The time to payment changes the discount."
    }
  ],
  "simple": "A payment due later is worth less today, even at the same rate. Each extra year is one more round of discounting.",
  "why": "At an example rate of 5%: PV of the 5-year payment = 1,000 ÷ 1.05⁵ ≈ $784. PV of the 10-year payment = 1,000 ÷ 1.05¹⁰ ≈ $614.",
  "atWork": "When a cash flow moves later in a stress scenario, its present value falls. Check the timing of cash flows as well as their size."
},
{
  "id": "price-110",
  "topic": "price",
  "tier": 1,
  "format": "flaw",
  "card": "price-foundation",
  "q": "This is a short note on a bond. Tap the line that has a real problem.",
  "exhibit": {
    "type": "lines",
    "lines": [
      "Bond B: a 5-year bond, face value $100, with a 6% coupon paid yearly.",
      "Similar bonds yield 4% in the market (illustrative).",
      "Bond B pays more than similar bonds, so it trades above $100.",
      "Its price is about $108.90, the present value of its payments at 4%.",
      "A buyer at $108.90 who holds it to the end earns 6% a year, the coupon rate.",
      "At the end of year 5, the bond pays $100, so its price moves toward $100 as time passes."
    ]
  },
  "flaws": [
    {
      "line": 4,
      "why": "The buyer pays $108.90 but gets back only $100 at the end. That loss lowers the return. The buyer earns about 4% a year, not the 6% coupon."
    }
  ],
  "simple": "The coupon is what the bond pays. The yield is what the buyer earns at the price paid. Paying more than face value lowers the yield.",
  "why": "A buyer who pays a premium gets the high coupon but loses the premium by the end. So the return is the market yield, 4%, not the coupon rate. The other lines are correct.",
  "atWork": "In a bond table, keep the coupon rate and the yield in separate columns. Do not mix them."
}
);
