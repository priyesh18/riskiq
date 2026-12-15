// Topic list. `core: true` = day-job topics (70% of the bank). Ids are stable: item ids start with them.
(self.RISKIQ ||= { topics: [], items: [], cards: [] }).topics = [
  { id: "st", name: "Stress testing", emoji: "🌪️", core: true, blurb: "CCAR/DFAST, PD/LGD/EAD, PPNR, overlays, scenario-to-loss" },
  { id: "cecl", name: "CECL", emoji: "📒", core: true, blurb: "Lifetime expected loss, R&S forecast, reversion, Q-factors" },
  { id: "ts", name: "Time series & forecasting", emoji: "📈", core: true, blurb: "Stationarity, ARIMAX, cointegration, lags, backtesting" },
  { id: "reg", name: "Regression & coefficients", emoji: "🧮", core: true, blurb: "Interpretation, diagnostics, multicollinearity, transforms" },
  { id: "macro", name: "Macro & economics", emoji: "🌍", core: true, blurb: "GDP, unemployment, rates, inflation, yield curve, scenarios" },
  { id: "mrm", name: "Model risk & validation", emoji: "🛡️", core: true, blurb: "SR 11-7, conceptual soundness, outcomes analysis, challengers" },
  { id: "ml", name: "Machine learning", emoji: "🌳", core: false, blurb: "Trees, GBMs, regularization, CV, leakage, SHAP" },
  { id: "stats", name: "Statistics", emoji: "🎲", core: false, blurb: "Inference, distributions, bias, sampling, p-values" },
  { id: "fin", name: "Financial statements", emoji: "🏦", core: false, blurb: "Bank P&L, balance sheet, capital, NII" },
  { id: "price", name: "Pricing & Greeks", emoji: "💹", core: false, blurb: "PV, duration, DV01, options, delta and friends" },
  { id: "risk", name: "Market, credit & liquidity risk", emoji: "⚖️", core: false, blurb: "VaR/ES, concentration, LCR, counterparty" },
];
