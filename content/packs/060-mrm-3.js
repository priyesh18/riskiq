(self.RISKIQ ||= { topics: [], items: [], cards: [] });
self.RISKIQ.items.push(
  {
    id: "mrm-031",
    topic: "mrm",
    tier: 3,
    format: "chain",
    card: null,
    q: "Validation meeting. You propose a gradient-boosted probability of default (PD) model for commercial and industrial (C&I) loans. It would replace the logit satellite model. Both are used in the Fed's CCAR stress test (Comprehensive Capital Analysis and Review).",
    simple: "A machine learning model can rank borrowers well and still be wrong for stress tests. Show its logic makes economic sense, that it behaves well under stress, and that it is stable. Keep the simpler logit model as a benchmark.",
    nodes: {
      start: {
        say: "The gradient-boosted model (GBM) ranks borrowers better than the logit on out-of-time data, meaning a period it was not fitted on. How do you show it is conceptually sound, not just accurate?",
        options: [
          { t: "Monotone constraints (forced sensible direction), sensible stressed responses, and stability tests.", score: 2, why: "Right. For machine learning, conceptual soundness is shown through a constrained structure on the economic drivers, explained stressed behaviour, and stability evidence. Keep the logit as a benchmark.", next: "extrap" },
          { t: "SHAP shows unemployment is the top feature. So the model uses the right economic factors, as intended.", score: 1, why: "SHAP (a feature-importance score) describes the fitted function on past data. It does not show behaviour under a new scenario, or a causal sign.", next: "shap" },
          { t: "The AUC gain is the evidence. Ranking is what a PD model should deliver, and it beats the logit.", score: 0, why: "AUC (area under the curve) is ranking on a calm period. CCAR needs levels and how the model responds to scenarios.", next: "auc" },
        ],
      },
      extrap: {
        say: "Severely adverse takes unemployment to 3.4σ, beyond your training range. Tree models extrapolate flat, meaning they stop rising past their training range. What happens to your stressed PD?",
        options: [
          { t: "It levels off past the training maximum. So test it, and compare it with the logit.", score: 2, why: "Strong. You identify the structural weakness and design controls around it. Use a hybrid, where a simple macro link carries the extrapolation. Document the rest as a limit, covered by a governed overlay." },
          { t: "Add made-up stressed data to the training set, so the trees can learn the stressed region.", score: 1, why: "Synthetic data bakes your assumptions into the model, and it needs its own validation." },
          { t: "Trees handle curves well, so going beyond the training range is not a concern.", score: 0, why: "Curves inside the range are not extrapolation beyond it." },
        ],
      },
      shap: {
        say: "SHAP importance is an average over past data. How does it tell me the sign and size of the response at 10% unemployment?",
        options: [
          { t: "It does not. I would add scenario sensitivity and partial-dependence over the stressed range.", score: 2, why: "Good. You swap an attribution summary for the test that matters, then compare the stressed path with the logit's." },
          { t: "Bigger SHAP values mean a bigger stressed effect. So the ranking carries over to 10% unemployment.", score: 1, why: "Importance on past variation does not scale to values outside that range." },
          { t: "Regulators accept SHAP as the standard explanation tool. So it is enough for model approval.", score: 0, why: "An appeal to convention is not evidence of this model's stress behaviour." },
        ],
      },
      auc: {
        say: "AUC would stay the same even if the model's PD level were off by a factor of three. CCAR loss needs the right levels. What else?",
        options: [
          { t: "Calibration by segment and in stress periods, scenario sensitivity, and a logit benchmark.", score: 2, why: "Correct. Ranking, calibration (getting the level right) and response to scenarios are three separate questions. Stability tests belong with them." },
          { t: "We can scale the output to match the historical default rate. That fixes the level across segments.", score: 1, why: "Scaling fixes the average level but not stress sensitivity." },
          { t: "AUC is the industry standard for PD models. So no more evidence is needed beyond a reported value.", score: 0, why: "A standard metric does not mean sufficient evidence." },
        ],
      },
    },
    why: "For machine learning in stress testing, accuracy is only the start. Validators look for constrained and explainable behaviour, calibration, stable results across seeds and windows, and a credible response beyond the training range.",
    atWork: "Plot the model's response curve to each macro driver across the full scenario range before you show anyone the AUC.",
  },
  {
    id: "mrm-032",
    topic: "mrm",
    tier: 3,
    format: "mcq",
    card: null,
    q: "A team uses a hosted large language model (LLM) to read loan-officer notes and assign a 'risk concern' flag. The flag feeds a watchlist model and, finally, qualitative reserve adjustments. Outputs vary from run to run. The vendor also updates the base model every quarter. What is the right model risk position?",
    simple: "An AI language model used for reserve decisions is still a model. Its risks differ: random output, changes from the vendor, and sensitivity to wording. Test its behaviour, track its versions, and re-test after every change.",
    options: [
      { t: "Out of scope. Text labels are not quantitative, so SR 11-7 covers only the watchlist model, not the flag.", why: "The flag feeds quantitative estimates and reserve decisions. So the use is within model risk governance, whatever the technique." },
      { t: "In scope. Version-control prompts, test stability across runs and vendor updates, and benchmark to human review.", ok: true, why: "Correct. It treats the LLM as a model with unusual risks: random variation, silent vendor changes and prompt sensitivity. Tier it by use, and re-test after each vendor change." },
      { t: "In scope but unvalidatable. Outputs vary from run to run, and the vendor's model is a black box. So ban it.", why: "SR 11-7 expects tailored validation. Behavioural tests against a labelled set, and stability checks, are feasible." },
      { t: "Set temperature (a randomness setting) to 0 and validate once. The output is then effectively fixed.", why: "Lower temperature reduces variation but does not remove it. A vendor update changes behaviour regardless, so ongoing monitoring is still needed." },
    ],
    why: "AI language models used in decisions that reach reserves or capital are models. Their risks differ: instability, drift from vendor updates and prompt sensitivity. So validation focuses on behaviour tests, version control and re-testing after each change.",
    atWork: "Keep a frozen test set of labelled notes. Rerun it after every prompt or vendor version change, and track the agreement rate over time.",
  },
  {
    id: "mrm-033",
    topic: "mrm",
    tier: 3,
    format: "flaw",
    card: null,
    q: "Excerpt from a validation report on an XGBoost card PD model. XGBoost is a tree-based machine learning method. Tap every line that is a problem.",
    exhibit: {
      type: "lines",
      lines: [
        "Model: XGBoost PD model for the card portfolio, built on a 2016–2024 monthly account panel (the same accounts tracked each month). Monotone constraints (forced one-way effects) on utilization, delinquency and unemployment.",
        "Settings (hyperparameters) tuned by 5-fold random cross-validation (CV) on the full account-month panel. The final AUC is the CV average (0.83).",
        "Out-of-time test on 2024H2 (second half of 2024): AUC 0.81.",
        "Settings were re-tuned after the team saw the 2024H2 results. This narrowed the gap between out-of-time (OOT) and CV results.",
        "SHAP shows utilization has the highest average importance (mean absolute SHAP). This confirms it causes default.",
        "Stability: 20 random seeds give an AUC range of 0.808–0.812. The top-5 feature ranking is identical in all seeds.",
        "Benchmark: logit scorecard AUC 0.78 on the same out-of-time sample.",
        "Approved for CCAR use based on AUC alone. No scenario sensitivity was run.",
      ],
    },
    flaws: [
      { line: 1, why: "Random folds on a panel put the same accounts, in adjacent months, into both training and validation sets. That leaks information. Use grouped, time-forward splits." },
      { line: 3, why: "Re-tuning after seeing the holdout turns it into a validation set. So the out-of-time result is no longer truly out of sample." },
      { line: 4, why: "SHAP describes what the fitted model uses, not what causes default. Correlated variables can drive importance, so it says nothing about cause." },
      { line: 7, why: "AUC measures ranking only. CCAR use needs calibration and a plausible response to scenario drivers. None was tested." },
    ],
    simple: "Check how the data was split, and whether the test data stayed untouched. Check that claims about cause are supported. Check that stress behaviour was tested, not only ranking. This report fails several checks.",
    why: "The out-of-time AUC (0.81 vs 0.83 CV) and the stability across seeds are reasonable and honestly reported. The problems are leakage in tuning, test-set contamination, causal over-reading of SHAP, and approval without any stress-response evidence.",
    atWork: "Make the splitting scheme (time-forward, grouped by account) and the frozen test window explicit in every ML validation checklist.",
  },
  {
    id: "mrm-034",
    topic: "mrm",
    tier: 3,
    format: "chain",
    card: "mrm-overlays",
    q: "You head model risk. The chief risk officer (CRO) is drafting the model risk appetite statement for the board. Appetite means how much model risk the bank accepts.",
    simple: "Appetite is how much model risk the bank accepts. It only works if it can be measured. Set clear numbers and triggers, and say what happens at each trigger. A vague statement cannot show when the bank is outside it.",
    nodes: {
      start: {
        say: "What belongs in the model risk appetite, and where do I set limits?",
        options: [
          { t: "A statement, plus measurable limits such as overdue validations, open High findings and overlay share, with triggers.", score: 2, why: "Right. Appetite must be measurable, with triggers that drive action. Add models used with known limits and no compensating controls. Each one needs an escalation route.", next: "limit" },
          { t: "A statement that the bank has a low tolerance for model risk, approved by the board and reviewed each year.", score: 1, why: "Directionally fine. But the board cannot tell when the bank is outside it.", next: "vague" },
          { t: "Zero models outside policy at any time, so the board sees that every model is fully compliant.", score: 0, why: "Models always have limitations and findings. A zero limit is breached on day one, then ignored.", next: "zero" },
        ],
      },
      limit: {
        say: "Gross overlays are 19% of model output, and rising. The limit is 15%. The business says a breach would force a rushed rebuild. Should we raise the limit?",
        options: [
          { t: "No. The breach is information. Approve a time-limited exception with a rebuild plan, and report to the board.", score: 2, why: "Good. You keep the signal and use a governed exception, rather than changing the limit to fit. The limit is reviewed through the annual process, with a written rationale." },
          { t: "Raise it to 20% for now. The rebuild is credible, and the limit can be reset at the next review.", score: 1, why: "Raising it to fit the current level makes the limit decorative." },
          { t: "Release enough overlays to get under 15%. The limit is policy, and the breach must be cleared fast.", score: 0, why: "Cutting adjustments to meet a limit, without evidence, risks under-reserving." },
        ],
      },
      vague: {
        say: "The board cannot measure 'low.' How will they know when we are outside appetite?",
        options: [
          { t: "Add metrics and thresholds, such as overdue validations, with red, amber and green (RAG) levels.", score: 2, why: "Correct. Turn the statement into indicators and triggers." },
          { t: "The CRO will tell the board if something goes wrong. The CRO sees every validation outcome first.", score: 1, why: "Discretion is not a measurable control." },
          { t: "They can read the validation reports. They already show every finding and limit in full detail.", score: 0, why: "Boards need summary indicators, not hundreds of pages." },
        ],
      },
      zero: {
        say: "Zero is breached today. What happens next quarter when you report a breach?",
        options: [
          { t: "Set tiered limits. Zero tolerance for unvalidated Tier 1 models without an exception. Bands for the rest.", score: 2, why: "Good. Reserve absolutes for critical items, and use bands elsewhere." },
          { t: "We will report the breach each quarter and carry on. The board understands models always have issues.", score: 1, why: "A permanently breached limit teaches everyone to ignore it." },
          { t: "We will quietly redefine 'outside policy', so only serious cases count as a breach.", score: 0, why: "Redefining a limit to avoid a breach is exactly what examiners look for." },
        ],
      },
    },
    why: "A model risk appetite helps only when it is measurable, has triggers and has an escalation route. A breach is a signal to act or to approve a time-limited exception. The limit itself is recalibrated only through governance.",
    atWork: "Draft the board indicators now: overdue validations, aged High findings, overlay reliance and limits without controls, each with a trigger.",
  },
  {
    id: "mrm-035",
    topic: "mrm",
    tier: 2,
    format: "flaw",
    card: null,
    q: "Quarterly Board Model Risk Report. Tap every line that gives the board a misleading picture.",
    exhibit: {
      type: "lines",
      lines: [
        "Inventory: 412 models (38 Tier 1).",
        "Validation completion: 100% of models validated in cycle. But 24 Tier 1 or Tier 2 models were granted 12-month extensions during the year.",
        "Open findings: 61, all Medium or Low. No High findings open.",
        "Two findings previously rated High were re-rated Medium in Q3. Owners had only committed to fix them. No evidence was submitted.",
        "Overlays: net +$212m, which is 9% of model-based ACL.",
        "Gross overlays (positive and negative) are tracked internally. They are not included in this report.",
        "Model performance: 94% of monitored metrics are green. 3 Tier 1 models are red, each with an approved action plan.",
        "Vendor models: 31 in the inventory. 29 have current vendor documentation and independent testing. 2 are pending.",
      ],
    },
    flaws: [
      { line: 1, why: "'100% in cycle' is reached by extending 24 models. Report validated on time vs extended, and give the extension count in the headline." },
      { line: 3, why: "Re-rating High to Medium on a promise, without evidence, takes findings off the High list without reducing risk. It also explains why no High findings are open." },
      { line: 5, why: "Net overlays alone can hide large offsetting judgments. The board should see gross overlays, by age, against model output." },
    ],
    simple: "A report can be accurate line by line and still mislead. Watch for counts that hide extensions, ratings changed without evidence, and net figures shown alone. Each one gives the board a kinder view than the facts support.",
    why: "Board reports should show plain indicators: on-time vs extended, severity changes backed by evidence, and gross and net overlays. The red-with-action-plan line and the vendor testing line are the kind of openness that is fine.",
    atWork: "Ask which numbers in the board pack would change if a metric were defined without discretion: extensions, re-rating, net vs gross.",
  },
  {
    id: "mrm-036",
    topic: "mrm",
    tier: 2,
    format: "chain",
    card: null,
    q: "Fed exam of your auto loss model. You are the model owner.",
    simple: "A stress result should move with the scenario. If it barely moves, or moves too little compared with history, the model may be muted. Show the breakdown by driver and compare it with a past stress period.",
    nodes: {
      start: {
        say: "Your severely adverse cumulative auto losses are only 1.15 times baseline. Yet unemployment goes from 4% to 10%. Your own 2008–10 backcast, a test of the model on that past period, shows roughly double. Explain.",
        options: [
          { t: "That looks too muted. I will break it down by driver, check the persistence term, and compare with 2008–10.", score: 2, why: "Right. You concede the issue and start with attribution and history. Then decide on a fix or an overlay.", next: "ar" },
          { t: "Auto losses are driven by used-car prices. Those hold up in the scenario, so the muted response makes sense.", score: 1, why: "A plausible idea, but asserted rather than tested. The examiner will ask for the breakdown.", next: "mech" },
          { t: "The scenario is from the Fed, so the output is what it is. The model responds exactly as specified.", score: 0, why: "The model's response to the scenario is your responsibility.", next: "mech" },
        ],
      },
      ar: {
        say: "The attribution shows a lagged NCO coefficient of 0.88. So 88% of each quarter's loss rate carries over from the last quarter. What does that mean for stress?",
        options: [
          { t: "It dampens any shock, so the model under-reacts. I will test lower persistence, and carry an overlay meanwhile.", score: 2, why: "Strong. You name the mechanism and propose a fix with governed interim controls. Test lower persistence or a structural alternative. Benchmark against 2008–10. Carry an overlay and a stated limit until it is fixed." },
          { t: "High persistence is normal for loss rates. So no change is needed, and 0.88 fits the history.", score: 1, why: "Persistence is common. But the question is whether it blocks the stress response beyond what history supports." },
          { t: "Drop the lagged term and re-run. It is clearly what holds back the response to the scenario shock.", score: 0, why: "Dropping a term because you dislike the output is results-driven. It needs a conceptual and diagnostic reason." },
        ],
      },
      mech: {
        say: "Used-car prices fell sharply in 2008–09 and losses roughly doubled. Show me the model reproduces that.",
        options: [
          { t: "We will run the 2008–10 backcast and a driver breakdown, shown next to a benchmark.", score: 2, why: "Good. Evidence replaces assertion." },
          { t: "Each cycle is different, so history does not need to repeat.", score: 1, why: "True in general. But outcomes analysis expects the model to reproduce major past episodes, or to explain why it cannot." },
          { t: "The pandemic showed autos can hold up under stress. So a muted response is plausible for this book.", score: 0, why: "Pandemic-era support was an unusual episode. It does not justify a muted severe-scenario response." },
        ],
      },
    },
    why: "Examiners flag responses that look wrong in both directions: stress paths that fall, and ones that barely move. The expected response is driver attribution, comparison with historical stress and a benchmark, then a fix or a governed adjustment.",
    atWork: "Compute the severely adverse to baseline multiple for each portfolio. Compare it with the 2008–10 multiple before submission.",
  },
  {
    id: "mrm-037",
    topic: "mrm",
    tier: 1,
    format: "chain",
    card: "mrm-overlays",
    q: "Fed exam of your pre-provision net revenue (PPNR) submission. You are the stress-testing lead.",
    simple: "A management judgment that changes a stress result needs a paper trail. Show the reason, how the number was set, the other options considered, who approved it, and how similar judgments performed.",
    nodes: {
      start: {
        say: "Your fee income memo says: 'management applied judgment to reduce the projected decline in fee income by 20%.' Where is the documentation for that judgment?",
        options: [
          { t: "It is in the overlay register: rationale, derivation, alternatives, approvals and a backtest of past judgments.", score: 2, why: "Right. Judgment must be documented, supported and reviewed. That means the rationale, how the 20% was derived, the alternatives considered, the approvals, and a backtest of how past judgments performed.", next: "derive" },
          { t: "It reflects senior management's long experience with this business and how fees behave over cycles.", score: 1, why: "Experience is an input, not documentation. The examiner needs the derivation.", next: "exp" },
          { t: "It is a standard assumption we use each year. It was accepted in the last exam without comment.", score: 0, why: "A habit that was never evidenced is still unsupported.", next: "exp" },
        ],
      },
      derive: {
        say: "How did you get 20% rather than 10% or 30%?",
        options: [
          { t: "Two sized, dated actions, each with a probability haircut. Shown with and without, plus 10% and 30% cases.", score: 2, why: "Strong. You tie the number to specific actions and show sensitivity. Because these actions make stressed results look better, examiners will scrutinise them harder. So also show the outcome without their benefit." },
          { t: "We took the midpoint of an internal range from the business line. Finance reviewed it.", score: 1, why: "A midpoint of an undefined range is not a derivation." },
          { t: "20% was needed to keep the stressed capital ratio above the internal target. So we sized it to fit.", score: 0, why: "Working back from a target is what examiners treat as an unsupported adjustment." },
        ],
      },
      exp: {
        say: "'Experience' is not evidence. What would show this reduction is supportable, and not just optimistic?",
        options: [
          { t: "The specific actions, with timing and dollar estimates. Plus precedent and a Fed benchmark.", score: 2, why: "Good recovery. You supply evidence, precedent and a benchmark, including how the Fed treats similar income lines." },
          { t: "I can ask the business line to write up why the reduction is reasonable, for the file.", score: 1, why: "A story written after the fact carries limited weight." },
          { t: "We can remove the adjustment, if you prefer, and show the results without it. That avoids the debate.", score: 0, why: "Offering to withdraw under pressure suggests the judgment was not well grounded." },
        ],
      },
    },
    why: "Poor documentation of judgment is a common criticism. The expected package is a register entry: rationale, derivation, alternatives, sensitivity, approvals and a track record of how similar judgments performed.",
    atWork: "For every management adjustment in your submission, keep a one-page derivation that a stranger could reproduce.",
  },
  {
    id: "mrm-038",
    topic: "mrm",
    tier: 2,
    format: "chain",
    card: "mrm-intended-use",
    q: "The chief financial officer (CFO) calls you, as head of model validation. The topic is a vendor's CECL module.",
    simple: "Business pressure tests independence. A good answer offers a controlled route, such as a parallel run or a scoped review. It does not book results from a model that has not been validated.",
    nodes: {
      start: {
        say: "The vendor's CECL module goes live for quarter-end in three weeks. Validation says it needs eight more weeks. We have a signed contract and a vendor validation report. Can we not go live on that?",
        options: [
          { t: "Not on the vendor's report alone. Run it in parallel with the current model, which stays the system of record. Expedite validation.", score: 2, why: "Right. You offer a practical, controlled path rather than a flat no. Focus expedited validation on conceptual soundness, data mapping and outcomes. Any earlier use is a time-limited exception, approved by the MRC, with compensating controls.", next: "pressure" },
          { t: "I will rush it through in three weeks with a lighter review. I will focus on whatever the vendor report did not cover.", score: 1, why: "Cutting scope without saying what is dropped hides the risk.", next: "pressure" },
          { t: "No. Policy is policy. There is nothing to discuss, and the vendor's date will have to move.", score: 0, why: "A flat refusal ignores the business problem and invites workarounds.", next: "pressure" },
        ],
      },
      pressure: {
        say: "A parallel run shows the module's allowance is $85m lower than the current model's. Finance wants to book the new number, because it is the better model. Your view?",
        options: [
          { t: "Not until it is validated. Reconcile the $85m by driver. If it stays unexplained, keep the current model.", score: 2, why: "Correct. An unexplained, favourable difference from an unvalidated model is a warning sign. Do not book a release into earnings before validation approves." },
          { t: "Book the average of the two numbers now. Refine it later, once validation is done.", score: 1, why: "Blending is arbitrary and not validated." },
          { t: "Book the lower number. The vendor's report supports it, and the parallel run shows the model is better.", score: 0, why: "Relying on unverified vendor evidence for a release hits earnings and breaches model governance." },
        ],
      },
    },
    why: "Business pressure tests independence. Offer a governed path: a parallel run, a risk-focused scope and a time-limited exception. Refuse to book favourable, unreconciled results from an unvalidated model.",
    atWork: "Keep a fast-track validation template for vendor modules, so urgent requests have a defined, scoped route.",
  },
  {
    id: "mrm-039",
    topic: "mrm",
    tier: 1,
    format: "chain",
    card: "mrm-sr117",
    q: "You are the validator. The model owner disputes your finding.",
    simple: "A validator must explain a finding and say what evidence would close it. A record with no problems does not test stress. A good challenge keeps the finding open while the evidence is gathered.",
    nodes: {
      start: {
        say: "Your finding says the PD model's stress sensitivity is 'unsupported.' We have used this model for ten years with no issues. Withdraw it.",
        options: [
          { t: "Ten calm to moderate years do not test severe stress. A stress backtest or benchmark would change my view.", score: 2, why: "Right. You explain the gap and offer a route to closure with evidence. The test that would change your view is a stress-period backtest, or a benchmark comparison that shows the sensitivity is reasonable.", next: "proof" },
          { t: "I will downgrade it to Medium so we can move on. Ten years without issues is a reasonable record.", score: 1, why: "Downgrading to avoid conflict is not a response to evidence.", next: "proof" },
          { t: "The finding stands, because validation is independent. The owner's track record is not a stress test.", score: 0, why: "Independence gives you the right to challenge, not the answer. You still must explain and give a route to resolution.", next: "proof" },
        ],
      },
      proof: {
        say: "We ran a 2008–10 backcast. The model's peak loss is 35% below actual. But the owner says the sample era differs. Do we still have a finding?",
        options: [
          { t: "Yes. A 35% shortfall in the best available stress episode supports it. Agree a dated overlay or fix.", score: 2, why: "Strong. The evidence confirms the issue, and you keep the finding while noting context. A different era is context, not an excuse." },
          { t: "Partly. I will lower the severity because the era differs, but still ask for a dated recalibration plan.", score: 1, why: "Era differences matter. But they do not erase a large shortfall. At most they shape the size of the response." },
          { t: "No. If the owner says the era differs, I accept that. We close the finding with a written note.", score: 0, why: "Accepting an assertion over contrary evidence gives up effective challenge." },
        ],
      },
    },
    why: "Effective challenge needs evidence-based debate. Explain why history does not answer the question, offer the test that would, and hold the finding while the evidence supports it.",
    atWork: "In every finding, state the evidence that would close it, so the owner knows what to bring.",
  },
  {
    id: "mrm-040",
    topic: "mrm",
    tier: 3,
    format: "chain",
    card: null,
    q: "Risk committee. You own the CRE loss model, and an independent challenger model disagrees with it.",
    simple: "A challenger model that disagrees is a clue, not a verdict. Find out where the gap comes from. Test both models on past stress periods. Then decide, or bound the range, on evidence.",
    nodes: {
      start: {
        say: "Your independent challenger projects 40% higher severely adverse CRE losses than your champion model. Which one is right?",
        options: [
          { t: "Neither yet. I will break the gap down by driver, segment and horizon. Then I will check both against 2008–11 outcomes.", score: 2, why: "Right. A disagreement is a diagnostic, not a vote. Find out whether the gap comes from data, structure or scenario mapping.", next: "gap" },
          { t: "The champion. It is validated, and the challenger is not approved for use. So the gap is the challenger's error.", score: 1, why: "A validated champion earned its place. But a large, unexplained gap from a challenger is a sign to investigate.", next: "blend" },
          { t: "The challenger is higher. Take it for conservatism, and revisit once the gap is explained.", score: 0, why: "Higher is not the same as right. Choosing by direction is results-driven.", next: "blend" },
        ],
      },
      gap: {
        say: "Half the gap comes from property-type mapping. Your champion folds office into 'other CRE'. The challenger keeps office separate. What do you do?",
        options: [
          { t: "Treat it as a limit. Re-segment office, and size an interim office overlay reported to the MRC.", score: 2, why: "Strong. You act on the diagnosed cause and add a governed interim control. Re-segment office, test whether the champion's overall response changes, and report the limit to the MRC." },
          { t: "Note it in the documentation and keep the champion. The segmentation was approved at validation.", score: 1, why: "Noting a known missing segment without a control leaves the risk unmanaged." },
          { t: "Adopt the challenger's segmentation now, without validation. It clearly works and explains half the gap.", score: 0, why: "Changing model structure without change management and validation is a governance breach." },
        ],
      },
      blend: {
        say: "A 40% gap is too big to pick by direction or by approval status. What would you want to see before the committee chooses?",
        options: [
          { t: "A gap breakdown, stress-episode backtests for both models, and a documented, governed decision.", score: 2, why: "Correct. The committee needs evidence to choose, or to bound the range." },
          { t: "An average of the two models. It hedges the risk, since neither is clearly right, and avoids a hard choice.", score: 1, why: "Averaging is arbitrary and avoids understanding why they differ." },
          { t: "A vote of the senior credit officers, who know the CRE market well and can settle it quickly.", score: 0, why: "Opinion without analysis does not resolve a model disagreement." },
        ],
      },
    },
    why: "A challenger's disagreement is evidence of model uncertainty. Break it down, test both models against history, fix or bound the cause, and record the decision. Do not choose by direction, status or an arbitrary blend.",
    atWork: "When a challenger exists, publish the gap breakdown every cycle. Persistent, unexplained gaps are a limit to log.",
  },
);
