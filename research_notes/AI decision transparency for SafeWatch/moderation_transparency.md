# Trust-and-safety / content-moderation transparency practice, and what it implies for SafeWatch's AI decisions

> Method note (2026-12-19): In this session WebFetch could not reach santaclaraprinciples.org, eur-lex.europa.eu, springlex.eu or ar5iv. Findings below therefore come from web-search result extracts of the primary pages where possible (DSA Transparency Database docs, Commission FAQ, Google Transparency Report, CSCW papers), and otherwise from secondary summaries. These are flagged. Exact statutory wording should be checked against EUR-Lex and santaclaraprinciples.org before it is quoted publicly.

## 1. What frameworks (Santa Clara Principles 2.0, EU DSA, EU AI Act) require or recommend when explaining automated decisions

### Takeaway
All the major frameworks expect roughly the same elements in a decision notice: (1) what was done, (2) the specific rule or ground relied on, (3) the facts behind the decision, (4) whether automation detected or decided it, and (5) how to contest it. Aggregate reporting adds counts by reason, the share that was automated, accuracy or error indicators, and appeal outcomes. SCP 2.0 also asks for the key criteria automated systems use and the degree of human oversight.

### Cited Findings
**Santa Clara Principles (SCP)**
- SCP 1.0 (2018) notice: users whose content is removed should get the reason, including how the content was detected (by other users, governments, trusted flaggers, **automated detection**, or an external complaint). They should also be told how to appeal. — [santaclaraprinciples.org/scp1](https://santaclaraprinciples.org/scp1)
- SCP 1.0 appeal minimums: human review by a person or panel that was not involved in the initial decision, and a chance to present additional information. — [santaclaraprinciples.org/scp1](https://santaclaraprinciples.org/scp1)
- SCP 2.0 (launched Dec 2021) splits into Foundational and Operational principles. The operational principles are Numbers, Notice and Appeal, each expanded from 1.0. — [MediaNama summary, Dec 2021](https://www.medianama.com/2021/12/223-summary-new-santa-clara-principles/); [IGF 2021 town hall](https://www.intgovforum.org/en/content/igf-2021-day-2-town-hall-38-the-new-santa-clara-principles)
- SCP 2.0 automated-systems provisions, per secondary summaries:
  - disclose the key criteria automated systems use to make decisions;
  - disclose "the extent to which there is human oversight over any automated processes, including the ability of users to seek human review of any automated content moderation decisions";
  - report the "number of successful and unsuccessful appeals to decisions taken by automated systems".
  — [MediaNama](https://www.medianama.com/2021/12/223-summary-new-santa-clara-principles/); [LAPIN contribution on automated tools](https://lapin.org.br/en-gb/2020/09/01/santa-clara-principles-a-contribution-regarding-transparency-around-the-use-of-automated-tools-and-decision-making/)
- SCP 2.0 notice, per secondary summaries:
  - "The specific clause that was violated should be included in the notice";
  - say how the content was flagged, including whether automation was involved;
  - give the appeal channels and any time limits;
  - be timely.
  — [MediaNama](https://www.medianama.com/2021/12/223-summary-new-santa-clara-principles/)
- SCP 2.0 appeal: the user is told the outcome and whether it is final, and all deadlines are stated clearly. — [MediaNama](https://www.medianama.com/2021/12/223-summary-new-santa-clara-principles/)
- The 2020 open consultation that fed SCP 2.0 identified a need for transparency about automated systems, human oversight of automated processes, human review of appeals, notice about the origin of the flag, and more emphasis on timeliness. — [SCP Open Consultation Report](https://santaclaraprinciples.org/images/SantaClara_Report.pdf)
- EFF (Apr 2020): automated moderation "must be temporary, transparent and easily appealable". — [EFF](https://www.eff.org/deeplinks/2020/04/automated-moderation-must-be-temporary-transparent-and-easily-appealable)

**EU Digital Services Act (Reg. 2022/2065)**
- Art. 17(1): providers must give a "clear and specific statement of reasons" to affected recipients for restrictions imposed because content is illegal or incompatible with terms and conditions. — [legalviz.eu Art. 17](https://legalviz.eu/dsa/article/17/); [engagecompliance Art. 17](https://www.engagecompliance.co/law/dsa/article-17)
- Art. 17(3) content (per text reproductions and Commission database docs):
  - (a) what restriction was imposed, plus territorial scope and duration where relevant;
  - (b) the facts and circumstances relied on;
  - (c) "where applicable, information on the use made of automated means in taking the decision, including information on whether the decision was taken in respect of content detected or identified using automated means";
  - (d) for illegal content, the legal ground and why the content is illegal on it;
  - (e) for terms-of-service decisions, the contractual ground and why the content is incompatible;
  - (f) "clear and user-friendly information on the possibilities for redress" (internal complaint, out-of-court settlement, judicial redress).
  — [DSA Transparency Database: statement attributes](https://transparency.dsa.ec.europa.eu/page/additional-explanation-for-statement-attributes?lang=en); [limenia.eu guide](https://limenia.eu/en/guides/dsa-statement-of-reasons/); [logora glossary](https://www.logora.com/lexique/statement-of-reasons)
- Recital 54: Art. 17 also covers decisions taken exclusively by automated means. — [search extract citing Recital 54](https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-17/) (could not fetch directly)
- DSA Transparency Database (Art. 24(5)):
  - platforms submit each statement of reasons;
  - the automation fields distinguish fully, partially and not automated;
  - "Fully automated means that the entire decision-process was carried out without human intervention";
  - free-text fields let providers explain in their own words;
  - the Commission warns platforms to be "particularly careful with free text fields regarding personal data".
  — [Commission DSA-TDB FAQ](https://digital-strategy.ec.europa.eu/en/faqs/dsa-transparency-database-questions-and-answers); [DSA-TDB documentation](https://transparency.dsa.ec.europa.eu/page/documentation)
- Art. 15(1)(e) transparency reports must give a qualitative description of automated moderation, its precise purposes, "indicators of the accuracy and the possible rate of error of the automated means used", and safeguards applied. — [prighter Art. 15](https://prighter.com/resources/laws/dsa/articles/article-15); [Commission: DSA brings transparency](https://digital-strategy.ec.europa.eu/en/policies/dsa-brings-transparency)
- Critique: "accuracy" is undefined in the DSA, so providers can choose flattering metrics. — [Operationalizing content moderation "accuracy" in the DSA (arXiv 2305.09601)](https://arxiv.org/pdf/2305.09601); [DSA Observatory: The Missing Metrics](https://dsa-observatory.eu/?p=2400)
- Empirical critique of the database:
  - more than 99.8% of decisions cite terms-of-service grounds;
  - Meta and X self-reports are inconsistent with their transparency reports. Both Meta platforms declared heavy fully automated moderation in their reports but submitted no fully automated actions to the database, and X had the most inconsistencies.
  — [Kaushal et al., FAccT 2024](https://facctconference.org/static/papers24/facct24-75.pdf); [Trujillo et al., arXiv 2312.10269](https://arxiv.org/pdf/2312.10269)
- The light public archive of the database omits the long free-text explanation fields, so outsiders often cannot see the actual explanations. — [arXiv 2611.23422 / DSA-TDB docs, per search extract](https://arxiv.org/pdf/2611.23422)

**EU AI Act Art. 50 (transparency)**
- Art. 50 obligations (AI interacting with people, synthetic content marking, and AI-generated text published on matters of public interest, among others) became applicable 2 Aug 2026. The Commission published non-binding Art. 50 guidelines on 20 Jul 2026. Sources disagree on which sub-paragraphs the Digital Omnibus deferred. — [Cooley, Aug 2026](https://cooley.com/news/insight/2026/2026-08-03-eu-ai-act-transparency-obligations-take-effect-2-august-2026); [DLA Piper, Aug 2026](https://www.dlapiper.com/en-nl/insights/publications/2026/08/the-eus-new-guidelines-on-ai-transparency); [artificialintelligenceact.eu Art. 50 guide](https://artificialintelligenceact.eu/it/transparency-rules-article-50/)

### Inferences
- The SCP and DSA overlap on five core per-decision elements: action, specific rule, facts, automation flag, and redress route. A small service that adopts these voluntarily would be aligned with the strictest regime, even though SafeWatch (Singapore-based, tiny) is almost certainly not legally bound by the DSA.
- The "partially vs fully automated" distinction matters. A pipeline where an LLM decides with no human review is "fully automated" in DSA terms and should be labelled honestly. The Meta/X mismatch shows that understating automation is the failure regulators and researchers notice.
- Accuracy disclosures need a defined metric (e.g. "% of AI decisions overturned on human audit of a random sample"). A vague claim of accuracy is the thing critics attack.

### Gaps
- I could not fetch the official SCP 2.0 text or the EUR-Lex DSA text. The SCP 2.0 wording above is from secondary summaries, and the DSA text is from reproductions.
- I found no Singapore-specific framework for automated-moderation notices. Singapore's Online Safety codes target large social platforms and were not researched in depth.

## 2. How platforms explain decisions to users, and what works or is criticised

### Takeaway
The best-regarded models are open and reproducible (X Community Notes: open algorithm, open data, explicit "why shown" status) and give explanations at the moment of action. Explanations measurably improve later behaviour, even when bots write them. Most criticism targets empty or boilerplate reasons, hidden automation, slow or perfunctory appeals, and self-reported numbers that do not match.

### Cited Findings
**X Community Notes**
- Raters judge whether a note is helpful. A matrix-factorisation "bridging" model shows a note only when raters who usually disagree both find it helpful; the "Helpful" status depends on the note intercept clearing a threshold (around 0.40 per one wiki). — [Asterisk: The Making of Community Notes](https://asteriskmag.com/issues/08/the-making-of-community-notes); [Kevin Liu wiki (secondary)](https://wiki.kevinliu.studio/wiki/architecture/x-community-notes-algorithm)
- "The Community Notes algorithm and all of the Community Notes data is open source." — [Asterisk](https://asteriskmag.com/issues/08/the-making-of-community-notes)
- Criticism: the bridging approach publishes only about 1 in 10 proposed notes, often hours after a post's peak engagement. Notes can also lose or regain helpful status over time. — [arXiv 2611.38330 "Needs More Ratings"](https://arxiv.org/pdf/2611.38330); [arXiv 2601.14002](https://arxiv.org/pdf/2601.14002v1)
- In X's AI note-writer pilot, LLMs draft notes but rating stays human. The authors warn that a flood of LLM notes could change rating dynamics. — [Scaling human judgment in Community Notes with LLMs (arXiv 2506.24118)](https://arxiv.org/html/2506.24118v1)

**Meta / Oversight Board**
- The Oversight Board recommended that Meta notify users when AI systems, not humans, were responsible for enforcement on their accounts. It also wanted notices to state when the violation occurred, which rule was violated, the sanction, and how to appeal (2025–26 coverage of the account-ban case). — [WION](https://www.wionews.com/technology/millions-of-lives-destroyed-meta-s-oversight-board-thinks-its-ai-rules-for-banning-accounts-are-baffling-1782663953589); [IMP.NEWS](https://imp.news/business/meta-faces-fresh-criticism-over-automated-account-suspensions-88508/) (secondary news)
- The Board also asked for an internal audit that continually analyses a statistically representative sample of automated removals, to reverse and learn from errors. It judged Meta's response incomplete. — [Oversight Board decision page (search extract)](https://www.oversightboard.com/decision/bun-aarz708q/)
- I found no specific evidence on how effective "Why am I seeing this" is (see Gaps).

**YouTube / Google**
- The Google Transparency Report publishes removals by detection source (automated vs human flag), appeals, and reinstatements. In Q3 2023, automated flagging accounted for 99.5% of comment removals. — [Google Transparency Report: YouTube policy](https://transparencyreport.google.com/youtube-policy/overview); [YouTube CA AB 587 report Q3 2023](https://oag.ca.gov/sites/default/files/YouTube_Q32023-Report_CA-AB-587.pdf/YouTube_Q32023-Report_CA-AB-587.pdf)
- First appeals disclosure (Q2 2020): 108,779 appeals and 23,471 reinstatements. YouTube said reinstatements rose from 25% of appeals in Q1 to 50% in Q2 2020, after it leaned more on automation during COVID. — [Engadget](https://www.engadget.com/2020-02-28-youtube-video-removal-appeal-process.html); [YouTube blog](https://blog.youtube/inside-youtube/responsible-policy-enforcement-during-covid-19)
- Appeals must be filed within 30 days. Reports of appeals rejected in under a minute have fuelled criticism of automated appeals; YouTube denied that automation was responsible (secondary). — [Google Transparency Report appeals](https://transparencyreport.google.com/youtube-policy/appeals); [itsfoss](https://itsfoss.com/news/youtubes-ai-mod-enshittification/)

**Wikipedia (ORES / LiftWing)**
- ORES scores every edit from 0 to 1 for likelihood of damage. Its predictions measurably influence whether edits get reverted. ORES-Inspect is an open tool that lets editors audit the model by surfacing cases where community behaviour disagrees with it. ORES is being replaced by LiftWing. — [MediaWiki ORES](https://www.mediawiki.org/wiki/ORES); [ORES paper arXiv 1909.05189](https://arxiv.org/pdf/1909.05189); [ORES-Inspect arXiv 2406.08453](https://arxiv.org/html/2406.08453v1)

**Reddit modlogs and removal reasons**
- In 204 subreddits with public modlogs (CSCW 2020), about 50% of annotated removals had no stated reason. Moderators were split: some saw public reasons as accountability and a counter to claims of favouritism, others thought they provoke incivility. — [Juneja, Subramanian & Mitra, "Through the Looking Glass", CSCW 2020](https://people.cs.vt.edu/tmitra/public/papers/group2020_Reddit_Transparency.pdf)
- Jhaver, Bruckman & Gilbert (CSCW 2019, 4.7M user–subreddit pairs): removal explanations reduced the odds of future removals. With explanations on 100% of removals, the odds of future removals would fall by an estimated 20.8%. Explanations from bots were about as effective as those from human moderators, and comment explanations beat flair. — [ACM CSCW Medium summary](https://medium.com/acm-cscw/does-transparency-in-moderation-really-matter-b86bab9b4810); [ACM DL](https://dl.acm.org/doi/pdf/10.1145/3359252)
- Only 0.6% of subreddits used removal-reason messages in one dataset. In 2025–26 modlog data, only 594K of 3.7M moderated comments had interpretable reasons. — [arXiv 2309.08361](https://arxiv.org/html/2309.08361v2); [The Gray Area, arXiv 2601.01620](https://arxiv.org/html/2601.01620v2)

### Inferences
- The Jhaver result is directly relevant. Automated (bot) explanations work about as well as human ones, so LLM-written reasons are a legitimate tool if they are specific.
- Community Notes shows what "explain the algorithm" looks like at its best: publish the rules, the scoring, the threshold, and the data. A small project can match this more cheaply than a big platform, e.g. by publishing its rubric prompt and thresholds.
- The recurring failure is a missing or generic reason. A reason field that just says "rejected" is the Reddit 50% problem again.

### Gaps
- I found no rigorous evaluation of Meta's "Why am I seeing this" effectiveness in this session.
- YouTube appeal figures found here are dated (2020–2023).

## 3. Should rejected items be publicly visible? Privacy and harm considerations

### Takeaway
Practice and evidence support publishing rejection counts by reason, plus short, sanitised reason text. They do not support republishing the raw text of rejected (or even accepted) crime posts. Crime-map practice snaps locations to block level and omits sensitive categories. Singapore's POHA doxxing offence and defamation law make naming or identifying people the main legal risk. Crowd-sourced crime apps are heavily criticised for profiling and vigilantism.

### Cited Findings
- The US NIJ guide on sharing crime maps treats privacy as the core concern: "if specific addresses can be identified, all privacy is essentially eliminated." — [NIJ, Privacy in the Information Age](https://www.ojp.gov/pdffiles1/nij/188739.pdf)
- Block-level geomasking is the norm:
  - Chicago shows block-level addresses and prohibits attempts to derive specific addresses;
  - Madison maps events to the nearest 100 block;
  - Madison omits sexual assaults, homicides and other serious violent crimes;
  - San Jose's CrimeMapping omits sexual assault and crimes involving children.
  — [Chicago data portal](https://data.cityofchicago.org/Public-Safety/Crimes-Map/dfnk-7re6?defaultRender=map); [Madison disclaimer](https://www.cityofmadison.com/police/data/DisclaimerDefinitions.cfm); [SJPD CrimeMapping](https://www.sjpd.org/records/crime-stats-maps/crimemapping-com)
- Standard crime-map disclaimers: data may be preliminary and unverified, locations may be wrong or missing, and the data should not be used for comparisons over time. — [Chicago](https://data.cityofchicago.org/Public-Safety/Crimes-Map/dfnk-7re6?defaultRender=map); [Madison](https://www.cityofmadison.com/police/data/DisclaimerDefinitions.cfm)
- Singapore POHA s.3, as amended (in force 1 Jan 2020), makes it an offence to publish a person's (or related person's) identity information intending to cause harassment, alarm or distress, where that results. A 2025 bill defines doxxing by what a reasonable person would conclude was likely intended. Commentators note the offence turns on intent and effect, not on whether the data was already public. — [SingaporeLegalAdvice](https://singaporelegaladvice.com/law-articles/laws-penalties-doxxing-singapore-examples/); [Government Gazette Bill 18/2025](https://sso.agc.gov.sg/Bills-Supp/18-2025/Published/20251015?DocDate=20251015&ViewType=Pdf&_=20251015205547); [Media Literacy Council](https://medialiteracycouncil.sg/laws/doxxing-laws-singapore/)
- Practical risk split: inaccurate posts raise defamation risk, and posts that invite abuse raise harassment risk. "Naming the wrong person" and "compiling personal details" are flagged as common risk points; an accurate post can still be harassment. — [Esqurine: Online shaming, doxxing and the law in Singapore](https://esqurine.com/research/online-shaming-doxxing-law-singapore)
- A secondary source claims Singapore's Online Safety Commission has handled doxxing reports since 29 Jun 2026; I could not verify this. — [Media Literacy Council](https://medialiteracycouncil.sg/laws/doxxing-laws-singapore/)
- Crime apps:
  - EFF calls crowd-sourced suspicion apps "a cesspool of racial profiling, cop-calling, gatekeeping, and fear-spreading" (2021);
  - Nextdoor dropped "Forward to Police" in 2020 over racial-profiling criticism;
  - Citizen (originally named "Vigilante") says it does not allow "unverified content or user-reported crime" until trained analysts review it.
  — [EFF](https://www.eff.org/deeplinks/2021/10/crowd-sourced-suspicion-apps-are-out-control); [Bloomberg](https://www.bloomberg.com/news/articles/2020-06-19/why-nextdoor-cut-its-forward-to-police-tool); [The Markup](https://themarkup.org/privacy/2021/09/08/the-downside-to-surveilling-your-neighbors); [KQED](https://www.kqed.org/forum/2010101885164/citizen-app-adds-24-7-safety-experts-raising-questions-about-disaster-voyeurism-vigilantism)
- The DSA database itself warns about personal data in free-text reasons, and its public light archive drops long free-text fields. — [Commission DSA-TDB FAQ](https://digital-strategy.ec.europa.eu/en/faqs/dsa-transparency-database-questions-and-answers)

### Inferences
- Rejected posts are by definition unverified, off-topic or overseas. Republishing their text would add exposure without adding public value, and it would recreate the "fear-spreading" dynamic critics attack. Counts by reason, plus a few redacted illustrative examples written by the team, give transparency without that harm.
- Even for accepted reports, a paraphrased AI summary with block or area-level location is safer than verbatim text. Reddit posts often contain descriptions of suspects (ethnicity, appearance), which feeds the profiling critique and POHA/defamation risk.
- Linking to the original post is common practice for attribution, but it can re-expose identifying content and the poster's username. A middle path is to link only for accepted posts, to strip usernames, and to remove a link on request.

### Gaps
- I found no Singapore case law on aggregators republishing crime allegations from social media. A Singapore lawyer should review this before launch.
- I did not verify current 2026 policies of Citizen and Nextdoor; the critiques cited are from 2019–2021.

## 4. Correction and appeal: "report a mistake" loops for small services

### Takeaway
The minimum, consistent across the frameworks, is an easy route to contest a decision. That route should let the user add information, give human review by someone other than the original decider (the AI counts as the original decider), return an outcome with a reason and say whether it is final, and state timelines. Reversals should be counted and published.

### Cited Findings
- SCP:
  - review by a person not involved in the initial decision;
  - the user can add information;
  - deadlines are stated;
  - the outcome is communicated, including whether it is final;
  - users can seek human review of automated decisions.
  — [SCP 1.0](https://santaclaraprinciples.org/scp1); [MediaNama SCP 2.0 summary](https://www.medianama.com/2021/12/223-summary-new-santa-clara-principles/)
- DSA Art. 17(3)(f) requires "clear and user-friendly information on the possibilities for redress". (Art. 20 internal complaint handling applies to online platforms; its text was not retrieved in this session.) — [limenia.eu](https://limenia.eu/en/guides/dsa-statement-of-reasons/)
- The Oversight Board recommended continual audits of a representative sample of automated removals, to reverse mistakes and learn from them. — [Oversight Board](https://www.oversightboard.com/decision/bun-aarz708q/)
- YouTube publishes appeal volumes and reinstatements and sets a 30-day appeal window. — [Google Transparency Report appeals](https://transparencyreport.google.com/youtube-policy/appeals)
- Crime maps commonly carry "may be inaccurate / not responsible for errors" disclaimers. — [Chicago](https://data.cityofchicago.org/Public-Safety/Crimes-Map/dfnk-7re6?defaultRender=map)

### Inferences
- SafeWatch has two kinds of affected party:
  - Reporters/posters, whose post was rejected or misrepresented. They are not users of SafeWatch, so they may never know. This makes a public "report a mistake" route and a takedown route more important than a notice to the poster.
  - People and places harmed by a published pin. Businesses, residents, or anyone identifiable need a fast takedown or correction path, with a stated response time.
- For a small team, a lightweight form is enough. It should take an incident ID, the issue type (wrong location, not a crime, overseas, duplicate, privacy or harm concern, should have been published), free text and an optional contact. It should get an acknowledgement and a human decision with a short reason, and its result should feed back into the rubric or prompts.

### Gaps
- I found no published benchmarks for appeal response times at small services.

## 5. Aggregate transparency dashboards

### Takeaway
The normal aggregate set is: volume processed, actions by reason or policy, share detected or decided by automation, appeals and reversals, and accuracy or error indicators with a defined method. The common failures are undefined accuracy metrics and inconsistent self-reporting.

### Cited Findings
- SCP Numbers: report actions by category, plus successful and unsuccessful appeals of automated decisions (SCP 2.0, per summary). — [MediaNama](https://www.medianama.com/2021/12/223-summary-new-santa-clara-principles/)
- DSA Art. 15(1)(e): report automated moderation purposes, accuracy indicators and possible error rate, and safeguards. — [prighter Art. 15](https://prighter.com/resources/laws/dsa/articles/article-15)
- "Accuracy" is undefined in the DSA, which allows flattering metrics. Precision and recall have been recommended since 2019 but are still not externally published by Meta (critique). — [arXiv 2305.09601](https://arxiv.org/pdf/2305.09601); [DSA Observatory](https://dsa-observatory.eu/?p=2400)
- Self-reported automation figures were inconsistent between platforms' transparency reports and the DSA database. — [arXiv 2312.10269](https://arxiv.org/pdf/2312.10269)
- YouTube's report breaks out removals by flag source (automated vs human) and publishes appeals and reinstatements. — [Google Transparency Report](https://transparencyreport.google.com/youtube-policy/flags?hl=en)
- Wikipedia's ORES-Inspect lets the community audit model disagreements. — [arXiv 2406.08453](https://arxiv.org/html/2406.08453v1)

### Inferences
- A credible small-scale version: posts scanned, posts relevant, published vs rejected by reason, human-review overrides, corrections and takedowns received and actioned, and a periodic human audit of a random sample of AI decisions, reporting agreement %. Each figure should say how it is computed and the time window.

### Gaps
- I found no public example of a small NGO or civic-tech crime map publishing AI moderation statistics.

## 6. Labelling AI involvement

### Takeaway
Regulators and the Oversight Board are converging on clearly stating when AI, not a human, made a decision (DSA "fully/partially automated", SCP, EU AI Act Art. 50 for AI-generated public-interest text). Evidence suggests AI labels slightly lower stated trust but do not make people judge content less accurate or more unfair. Disclosing sources and method reduces the trust penalty.

### Cited Findings
- DSA: statements of reasons disclose automated detection and decision. The database uses the categories fully, partially and not automated. — [Commission DSA-TDB FAQ](https://digital-strategy.ec.europa.eu/en/faqs/dsa-transparency-database-questions-and-answers)
- Oversight Board: tell users when AI systems were responsible for enforcement actions. — [WION](https://www.wionews.com/technology/millions-of-lives-destroyed-meta-s-oversight-board-thinks-its-ai-rules-for-banning-accounts-are-baffling-1782663953589)
- EU AI Act Art. 50 transparency duties applied from 2 Aug 2026, including disclosure for AI-generated or manipulated text published to inform the public on matters of public interest. Commission guidelines are dated 20 Jul 2026. — [Cooley](https://cooley.com/news/insight/2026/2026-08-03-eu-ai-act-transparency-obligations-take-effect-2-august-2026); [DLA Piper](https://www.dlapiper.com/en-nl/insights/publications/2026/08/the-eus-new-guidelines-on-ai-transparency)
- AI-labelled news was seen as less trustworthy but not less accurate or more unfair, and the effect was greatly diminished when the list of sources was disclosed. — [PNAS Nexus 2024](https://academic.oup.com/pnasnexus/article/3/10/pgae403/7795946)
- A review of 13 experiments found AI-use disclosure reduced trust in the discloser under both voluntary and mandatory disclosure. — [arXiv 2506.16202](https://arxiv.org/html/2506.16202v2)
- Label wording and presentation shape understanding. — [arXiv 2611.39021](https://arxiv.org/pdf/2611.39021)

### Inferences
- The trust cost of labelling is real but small, and pairing the label with sources (a link to the original post) and the rubric reduces it. Hiding the AI's role is not a viable option for a project whose whole premise is AI curation.

### Gaps
- I found no study isolating the effect of showing confidence scores in moderation explanations on perceived fairness.

## Implications for SafeWatch

**Behind the "AI decisions" button (project-level page)**
1. **Plain-language "How a report gets on the map".** Cover:
   - the source (public Reddit posts, which subreddits);
   - the pipeline steps (classify, check rubric, score authenticity and severity, decider agent);
   - the rubric criteria verbatim (specific location, time, concrete action, in Singapore, first-hand account);
   - thresholds.
   This is the Community Notes and SCP "key criteria" principle.
2. **Automation statement.** Say plainly that decisions are fully automated by an LLM with no human pre-review (or partially automated, if humans spot-check), using the DSA vocabulary. Name the model family and the date the prompt or rubric was last changed. Keep a short changelog of rubric changes.
3. **Aggregate stats, last 30 days and all time:**
   - posts scanned;
   - posts judged on-topic;
   - published;
   - rejected, broken down by reason (overseas, insufficient detail, not first-hand, not a crime, duplicate, privacy or harm);
   - human overrides;
   - correction and takedown requests received and actioned, with median response time.
4. **Accuracy and audit.** Run a periodic (e.g. monthly) human review of a random sample of published and rejected decisions, and report agreement % and the main error types. Define the metric explicitly; an undefined "accuracy" invites the DSA-era critique.
5. **Limitations and disclaimer.** State that this is a sample of social-media posts and not official police data, that it is unverified, that locations are approximate, that it is not suitable for comparing areas or trends over time, and that people should contact the police for emergencies or official reports. This follows crime-map practice.
6. **What we never publish.** List the policy openly: names, usernames, faces, suspect descriptions based on race or ethnicity, exact home addresses, and sensitive categories (sexual offences, anything involving minors).
7. **"Report a mistake" and takedown route.** A form keyed by incident ID, with issue types, an acknowledgement, human review, a stated response target, the outcome and reason communicated, and a note on whether the outcome is final.

**Per report (pin popup or detail panel)**
- A badge saying "Published by AI", with the decision date.
- The decision reason in one or two specific sentences that cite which rubric criteria were met. Specific reasons are what reduce future problems (Jhaver 2019); bot-written explanations work about as well as human ones.
- A rubric checklist with ✓ or ✗ for location, time, action, in Singapore, and first-hand account.
- Severity and authenticity shown as coarse bands (Low/Med/High). Do not show raw decimals: there is no evidence that raw confidence numbers help lay users, and they imply false precision.
- An AI-written paraphrased summary rather than the verbatim post. Location should be snapped to street, block or area level.
- A source link to the original post, without the username, and labelled "Source (user-generated, unverified)". It should be removable on request.
- A "Report a problem with this pin" link.

**Rejected posts**
- Show counts by reason only, plus optionally two or three team-written, fully redacted illustrative examples per reason.
- Do **not** list rejected posts, their raw text or their links publicly. They are unverified by definition, may be overseas, and may name or describe people. Keep them internally, with a retention limit, for audit.

**Do not expose**
- raw post text;
- Reddit usernames;
- precise geocodes or unit numbers;
- names or descriptions of alleged perpetrators or victims;
- photos;
- raw model scores, full prompts containing post content, and chain-of-thought;
- anything that would let a reader identify a private individual. This addresses POHA doxxing, defamation, and the profiling critiques of Citizen and Nextdoor.
