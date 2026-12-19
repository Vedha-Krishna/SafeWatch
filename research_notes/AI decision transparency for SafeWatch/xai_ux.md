# Explainable-AI UX for non-expert users, applied to SafeWatch's AI-screened crime map

Research date: 2026-12-19. Network note: pair.withgoogle.com, www.nngroup.com, codelabs.developers.google.com and developer.apple.com (body text) could not be fetched from this session. Findings for those sources come from search-result snippets only and are flagged where they appear. The Microsoft guidelines are quoted from the PDF of the original paper.

## 1. What major human-AI interaction guidelines recommend

### Takeaway
The industry guidelines agree on four points:
- tell people what the AI does and how often it is wrong, before they rely on it;
- let them see why the system did what it did, on demand;
- show confidence in a way that informs decisions, not as decoration;
- make errors easy to correct or report.

Among Microsoft's 18 guidelines, G11 ("make clear why") had one of the highest violation counts across real products.

### Cited Findings
- **Microsoft, Guidelines for Human-AI Interaction (Amershi et al., CHI 2019).** There are 18 guidelines, grouped by when they apply: Initially, During interaction, When wrong, and Over time. They are a synthesis of 20+ years of research. — [Microsoft HAX](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/); [paper PDF](https://www.microsoft.com/en-us/research/wp-content/uploads/2019/01/Guidelines-for-Human-AI-Interaction-camera-ready.pdf)
  - G1 "Make clear what the system can do. Help the user understand what the AI system is capable of doing."
  - G2 "Make clear how well the system can do what it can do. Help the user understand how often the AI system may make mistakes."
  - G4 "Show contextually relevant information."
  - G6 "Mitigate social biases."
  - G9 "Support efficient correction. Make it easy to edit, refine, or recover when the AI system is wrong."
  - G10 "Scope services when in doubt. Engage in disambiguation or gracefully degrade the AI system's services when uncertain."
  - G11 "Make clear why the system did what it did. Enable the user to access an explanation of why the AI system behaved as it did."
  - G15 "Encourage granular feedback."
  - G18 "Notify users about changes."
- **G11 example from the paper:** a navigation app where "The route chosen by the app was based on the Fastest Route, which is shown in the subtext." The explanation is one short phrase, placed inline. — [paper PDF](https://www.microsoft.com/en-us/research/wp-content/uploads/2019/01/Guidelines-for-Human-AI-Interaction-camera-ready.pdf)
- **G11 violations:** G11 "had one of the highest number of violations, despite the large volume of active research", and one of the fewest "does not apply" ratings. Participants "could imagine opportunities for explanations, but were often unable to obtain them". One e-commerce tester said: "I have no idea why this is being shown to me." — [same paper](https://www.microsoft.com/en-us/research/wp-content/uploads/2019/01/Guidelines-for-Human-AI-Interaction-camera-ready.pdf)
- **G2 example (hedging language):** a music recommender saying "we think you'll like". This sets expectations of quality through wording. — [same paper](https://www.microsoft.com/en-us/research/wp-content/uploads/2019/01/Guidelines-for-Human-AI-Interaction-camera-ready.pdf)
- **Google PAIR People + AI Guidebook, Explainability + Trust chapter** (search snippets only; the full text could not be fetched). — [PAIR chapter](https://pair.withgoogle.com/chapter/explainability-trust/)
  - "Because AI products are based on statistics and probability, the user shouldn't trust the system completely."
  - Indicating that "a prediction could be wrong may cause the user to trust that particular prediction less."
  - "If, when, and how the system calculates and shows confidence levels can be critical in informing the user's decision making and calibrating their trust."
  - The chapter also covers what to do when the system can't explain itself.
- **Survey of industry AI guidelines** (Wright et al., 2020): output-related sections across the guidelines include Mistakes, Multiple Options, Confidence, Attribution, and Limitations. — [arXiv 2010.11761](https://arxiv.org/pdf/2010.11761)
- **Nielsen Norman Group, "Explainable AI"** (search summary only; the page could not be fetched; the date was not confirmed):
  - Explanations help users build accurate mental models and decide whether to trust an output.
  - Users who don't see AI's limits accept confident, plausible explanations at face value.
  - People rarely click citation links, so citations can create false reliability.
  - Put sources next to the claim they support.
  - Disclaimers buried at the bottom or vaguely worded tend to be ignored; make them visible and plain-language.
  — [NN/g](https://www.nngroup.com/articles/explainable-ai/)

### Inferences
- Under the Microsoft guidelines, SafeWatch needs three things:
  - **G1/G2, "Initially":** an upfront statement of what the AI does and how often it errs.
  - **G11:** an on-demand "why" for each item.
  - **G9/G15:** a way for the public to flag a wrong decision.
- The navigation-app example shows that the minimum viable G11 explanation is a one-line reason shown inline. A log is not that.

### Gaps
- Apple's HIG Machine Learning page and IBM's Design for AI guidance could not be retrieved, so no verbatim quotes are included. Apple's page is known to have sections such as "Attribution", "Confidence" and "Limitations", but I could not confirm their current wording.
- PAIR's specific advice on categorical vs numeric confidence and on "partial explanations" could not be quoted verbatim.

## 2. Which explanation forms work for lay users, and the evidence on over-trust and under-trust

### Takeaway
Explanations do not automatically improve judgement. Several well-cited studies found that they increase acceptance of AI outputs, including wrong ones. More transparency can also overload people.

Explanations help when they are cheap to check against something the user can verify, and when they are short. Counterfactuals improve understanding, but users don't always prefer them. Feature-importance displays are easily misread.

### Cited Findings
- **Bansal et al., CHI 2021, "Does the Whole Exceed its Parts?"**
  - In three tasks where human and AI accuracy were comparable, explanations did not improve team performance beyond simply showing the AI's confidence.
  - Explanations increased the chance that people accepted the AI's recommendation regardless of whether it was correct.
  — [arXiv 2006.14779](https://arxiv.org/abs/2006.14779); [UW IDL](https://idl.uw.edu/papers/ai-explanations-team-performance)
- **Buçinca, Malaya & Gajos, CSCW 2021, "To Trust or to Think"** (N=199):
  - They note that adding explanations "does not appear to reduce the overreliance and some studies suggest that it might even increase it."
  - Cognitive forcing functions (e.g. making users decide before seeing the AI answer) reduced overreliance compared with simple XAI. Users rated those designs least favourably, and overreliance still remained.
  - Benefits went mostly to people high in "need for cognition".
  — [Harvard](https://www.eecs.harvard.edu/~kgajos/papers/2021/bucinca2021trust.shtml); [arXiv 2102.09692](https://arxiv.org/abs/2102.09692v1)
- **Poursabzi-Sangdeh et al., CHI 2021** (pre-registered, ~3,800 participants):
  - Clear models with few features helped people simulate predictions.
  - They gave "no improvements in the degree to which participants followed the model's predictions when it was beneficial" and no difference in trust.
  - Increased transparency "hampered people's ability to detect when the model makes a sizable mistake… seemingly due to information overload."
  — [arXiv 1802.07810](https://arxiv.org/abs/1802.07810); [Microsoft Research](https://www.microsoft.com/en-us/research/publication/manipulating-and-measuring-model-interpretability/)
- **Zhang, Liao & Bellamy (IBM), FAT\* 2020:**
  - A confidence score helped calibrate trust.
  - Local feature-based explanations did not improve trust calibration over the baseline.
  - Calibrated trust alone did not improve joint accuracy.
  — [arXiv 2001.02114](https://arxiv.org/abs/2001.02114v1)
- **Vasconcelos et al., CSCW 2023** (5 studies, N=731):
  - People strategically decide whether to engage with explanations based on cost and benefit.
  - Explanations reduce overreliance when the task is hard but the explanation is simple to verify.
  - They have no effect when the explanation is as hard as the task.
  — [arXiv 2212.06823](https://arxiv.org/abs/2212.06823); [Stanford HAI](https://hai.stanford.edu/news/ai-overreliance-problem-are-explanations-solution)
- **Counterfactual explanations** — [summary of studies via FAccT 2024 paper](https://facctconference.org/static/papers24/facct24-112.pdf); [arXiv 2309.08438](https://arxiv.org/html/2309.08438v2):
  - Warren et al. found counterfactuals gave users "a richer mental model", but they "were not always preferred over simpler explanations".
  - Wang & Yin found counterfactuals improved factual comprehension but did not reliably increase trust.
  - A FAccT 2024 study (N=252, lay users) found region-based counterfactuals improved actionable recourse.
- **Misreading risk:** feature-importance and decision-surface visualisations, which users find highly comprehensible, "are exceptionally susceptible to misinterpretation", because users infer spurious information outside the explanation's scope. — [arXiv 2309.08438](https://arxiv.org/html/2309.08438v2)
- **Setting expectations (Kocielnik, Amershi & Bennett, CHI 2019):**
  - Expectation-adjustment techniques (an accuracy indicator, example-based explanations, a performance control) significantly increased acceptance of an imperfect (~50% accurate) AI.
  - Systems tuned for high recall were perceived as more accurate than ones tuned for high precision at the same accuracy.
  — [paper PDF](https://microsoft.com/en-us/research/uploads/prod/2019/01/chi19_kocielnik_et_al.pdf); [MSR page](https://www.microsoft.com/en-us/research/?p=559869)

### Inferences
- For SafeWatch's public map, the main risk is over-trust: a viewer treats a published pin as verified fact. Under-trust of the AI is the smaller risk.
- Explanations should tie the decision to things a reader can check against the original post: "location named: Tampines MRT", "time stated: last night", "first-hand: yes". Abstract feature weights are hard to check.
- Counterfactuals fit rejections well ("Would have been published if the post named a place in Singapore"). They are concrete, fall out naturally from the rubric, and help a submitter understand what was missing.
- Avoid showing every classifier probability. The Poursabzi-Sangdeh results suggest more detail can make errors harder to spot.

### Gaps
- I found no study specifically on lay viewers of AI-moderated crime or incident maps. The evidence above comes from decision-support tasks, and transfer to passive map browsing is an inference.

## 3. Should raw numeric scores be shown? Numeric vs categorical confidence

### Takeaway
The evidence is mixed. Weather research shows lay people can use numeric probabilities and trust them more. AI studies show confidence numbers help calibrate trust only somewhat. Uncalibrated scores such as LLM-produced "authenticity 0.73" carry false precision.

The safest public default is a verbal or banded label with a plain-language meaning. Put the number behind a click, and only if it is calibrated or clearly described as a model estimate.

### Cited Findings
- **Weather forecasts:**
  - Participants had greater trust in forecasts with explicit numeric likelihoods than in categorical wording.
  - Joslyn & LeClerc found numeric uncertainty (e.g. "30% chance") softens the loss of trust after forecast errors.
  — [NOAA-hosted study](https://repository.library.noaa.gov/view/noaa/51141/noaa_51141_DS1.pdf)
- **Non-experts and probabilities:** non-experts can make effective use of probabilistic uncertainty in weather forecasts, and higher numeracy is associated with better decisions when numbers are shown. — [UW ResearchWorks](https://digital.lib.washington.edu/researchworks/bitstreams/d8b2011d-6370-4556-9bbd-bbe86590194e/download)
- **Numeric vs verbal credibility (JDM 2019):**
  - Forecasters who gave inaccurate low-probability forecasts were rated more credible when they used numbers than when they used words.
  - Verbal probabilities carry stronger directional cues ("unlikely" pushes judgement one way).
  — [Judgment and Decision Making, 2019](https://dlab.sauder.ubc.ca/sjdm/journal/19/190912/jdm190912.html)
- **AI confidence scores:** confidence scores helped calibrate trust but did not by themselves improve AI-assisted accuracy. — [Zhang et al. 2020](https://arxiv.org/abs/2001.02114v1)
- **PAIR (snippet):** "if, when, and how" confidence is shown "can be critical" for trust calibration. — [PAIR chapter](https://pair.withgoogle.com/chapter/explainability-trust/)
- **Apple:** the HIG page could not be read. Its developer API exposes a 0–1 `confidence` value on classification results, but I could not confirm what Apple's design guidance says about displaying it. Treat Apple's position as a gap.

### Inferences
- Weather probabilities come from calibrated systems with a long, observable track record. SafeWatch's LLM-produced authenticity and severity scores are probably not calibrated: a 0.73 does not mean 73% of such posts are real.
- Showing "0.73" therefore borrows the credibility of numbers without the calibration behind it, which conflicts with G2's demand to be honest about how well the system works.
- Bands give a middle ground and avoid implying precision the model doesn't have. Example: "Detail level: High / Medium / Low" built from rubric checks, and "AI confidence: Likely / Uncertain".
- If numbers are shown in the AI-decisions panel, label them "model estimate (not a probability)".

### Gaps
- I found no peer-reviewed study comparing numeric vs banded AI confidence for passive public audiences (as opposed to decision-makers).
- I could not verify any empirical calibration of LLM self-scores in this pipeline. SafeWatch would need to measure it.

## 4. Progressive disclosure: where and when explanations should appear

### Takeaway
Large products use a layered pattern:
1. a glanceable inline label or reason;
2. an on-demand "Why am I seeing this?" or "About this result" panel opened from the item's menu;
3. a global methodology document ("system cards").

The Microsoft G11 wording ("enable the user to access") supports on-demand access rather than forcing full detail on everyone.

### Cited Findings
- **Meta, "Why am I seeing this post?" (March 2019):** accessed from the drop-down menu in a post's top-right corner. It explains how past interactions affect ranking and links to controls. — [Meta Newsroom 2019](https://about.fb.com/news/2019/03/why-am-i-seeing-this/)
- **Meta, June 2023 expansion:** the feature was extended to Instagram Reels and Explore and to Facebook Reels. Meta also published 22 "system cards" explaining how its ranking AI works. This is a global, methodology-level layer behind per-item explanations. — [Meta Newsroom 2023](https://about.fb.com/news/2023/06/how-ai-ranks-content-on-facebook-and-instagram/); [TechCrunch](https://techcrunch.com/2023/06/29/meta-really-wants-to-explain-its-ai-recommendation-algorithms-to-you/)
- **Google Search, "About this result" (beta, Feb 2021):**
  - Opened from the three-dot menu on each result.
  - It showed a source description, HTTPS status and when the site was first indexed. A later "Your search & this result" card explained why a result matched (e.g. matching keywords).
  - Google reported more than 2.4 billion uses.
  — [Search Engine Land](https://searchengineland.com/google-search-launches-about-this-result-feature-345649); [9to5Google](https://9to5google.com/2021/02/01/google-search-links-getting-about-this-result-panel-with-website-information/); [Google blog](https://blog.google/products/search/information-literacy/)
- **Microsoft G11 example:** the route rationale "shown in the subtext", i.e. inline and brief. — [Amershi et al. 2019](https://www.microsoft.com/en-us/research/wp-content/uploads/2019/01/Guidelines-for-Human-AI-Interaction-camera-ready.pdf)
- **Information overload:** more transparency can make mistakes harder to detect. — [Poursabzi-Sangdeh et al.](https://arxiv.org/abs/1802.07810)
- **NN/g (summary):** disclaimers belong where the content is, not buried at the bottom. — [NN/g](https://www.nngroup.com/articles/explainable-ai/)

### Inferences
- Recommended layering for SafeWatch:
  - **Layer 0, on the pin or card:** a status badge ("AI-screened") plus a one-line reason.
  - **Layer 1, on demand:** "Why is this on the map?" (or "Why was this rejected?") from the card, listing the 3–5 rubric checks as pass/fail plus the decision in plain words.
  - **Layer 2, the dedicated "AI decisions" button or panel:** the rejected-items list, aggregate stats and error rates, and an expandable raw agent log for power users.
  - **Layer 3:** a static "How SafeWatch's AI works" methodology page (a system-card equivalent).
- Raw agent logs fit Layer 2 behind an "Advanced / technical log" toggle. They should not be the primary explanation.

### Gaps
- I did not retrieve design write-ups for Spotify or Netflix recommendation explanations ("Because you watched…"), or for Google Maps "Popular times / Live busyness" uncertainty wording, so they are not cited here.

## 5. Communicating limitations and error rates, and labelling AI-filtered content

### Takeaway
State capabilities and error rates upfront (G1/G2), and use hedged language. When labelling, keep two things apart:
- "AI-processed" (provenance);
- "may be inaccurate or unverified" (reliability).

Research shows people read these labels differently. "AI-generated"-type labels signal process, while "manipulated" signals deception.

### Cited Findings
- **Microsoft G2:** "Help the user understand how often the AI system may make mistakes." Hedging such as "we think you'll like" was counted as applying the guideline. — [Amershi et al. 2019](https://www.microsoft.com/en-us/research/wp-content/uploads/2019/01/Guidelines-for-Human-AI-Interaction-camera-ready.pdf)
- **Expectation setting** (accuracy indicators, examples) increased acceptance of an imperfect AI. — [Kocielnik et al. 2019](https://microsoft.com/en-us/research/uploads/prod/2019/01/chi19_kocielnik_et_al.pdf)
- **Epstein, Fang, Arechar & Rand (working paper, ~2023; 5 countries):** "AI generated", "generated with an AI tool" and "AI manipulated" were most associated with AI process, while "deepfake" and "manipulated" were associated with misleading content. Rand suggested separate labels for "AI-made" vs "misleading". — [MIT Sloan](https://mitsloan.mit.edu/ideas-made-to-matter/how-should-ai-generated-content-be-labeled); [MIT Media Lab](https://www.media.mit.edu/articles/how-should-ai-generated-content-be-labeled/)
- **Label effects:** all tested labels reduced belief in the claims shown, but labels that only said "generated using AI" had little effect on stated engagement. A 2024 PNAS Nexus study concluded that false AI content should be labelled as false, not only as AI-generated. — [PNAS Nexus](https://academic.oup.com/pnasnexus/article/3/10/pgae403/7795946); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11443540)
- **PAIR (snippet):** saying a prediction "could be wrong" lowers trust in that specific prediction, which is the intended calibration effect. — [PAIR chapter](https://pair.withgoogle.com/chapter/explainability-trust/)

### Inferences
- SafeWatch's content is human-written posts filtered and summarised by AI. It is not AI-generated. A label like "Reported on Reddit · screened by AI · not verified by police" separates source, process and verification status.
- Use words like "unverified" and "screened". Avoid "verified", "confirmed" and "real", which over-claim.
- Publish the measured error rate once one exists, e.g. "In a manual check of 200 posts, the AI's publish/reject call matched a human reviewer 87% of the time." The 87% figure is a placeholder; SafeWatch has to measure it.

### Gaps
- No public error-rate data exists for SafeWatch. It would require a human-labelled evaluation set.

## Implications for SafeWatch

**Per report (pin or card, always visible):**
- Show a provenance and status line: "From Reddit · AI-screened · Unverified". [G1, labelling research]
- Show a one-line, checkable reason built from rubric passes, e.g. "Published: names a place in SG, states a time, first-hand account". This follows G11's inline "subtext" pattern and Vasconcelos's finding that easy-to-verify explanations reduce overreliance.
- Use banded labels instead of raw scores:
  - Category: "Theft (likely)"; add "possibly scam" only if the second category is close.
  - Severity: Low / Medium / High.
  - Detail: High / Medium / Low.
  - Do not show "authenticity 0.73" publicly, because the scores are uncalibrated and imply false precision. [Zhang et al.; weather literature only supports calibrated numbers]
- Add a "Why is this here?" link and a "Report a mistake" link. [G9, G11, G15; Meta and Google patterns]

**Behind the "AI decisions" button (dedicated panel):**
- A plain-language explainer at the top: what the AI does, its pipeline steps, its known limits (it can't verify truth, can misplace locations, Reddit-only bias) and the measured error rate when available. [G1/G2, Kocielnik]
- Filterable lists of published and rejected decisions, each with the decision reason in plain words.
- Counterfactual wording for rejections, e.g. "Rejected: incident appears to be overseas. It would be published if it described a location in Singapore." Rename internal reasons such as "retry limit reached" to "Couldn't be processed. Not a judgement on the post."
- A per-decision checklist (✓/✗ for location, time, concrete action, first-hand, in SG) next to the extracted fields, so users can check them against the source post.
- Aggregate stats, e.g. "This week: 120 posts screened, 34 published, top rejection reasons".
- Raw numeric scores and agent logs behind an "Advanced / technical details" toggle, with scores labelled "model estimate, not a probability".

**Methodology page:** a one-page "How SafeWatch's AI works" system card covering the rubric, the thresholds, the update log (G18) and its limitations.

**Avoid:**
- Using the raw agent log as the main explanation. It causes information overload, and overload can make errors harder to spot. [Poursabzi-Sangdeh]
- Calling posts "verified" or "confirmed".
- Showing exact decimals publicly.
- Long explanations that encourage rubber-stamp trust. [Bansal]
- Hiding limitations in a footer. [NN/g]
- Showing feature-weight bar charts, which lay users misread. [arXiv 2309.08438]
