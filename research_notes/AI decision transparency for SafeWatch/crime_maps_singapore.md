# Transparency for crime maps and AI-processed reports: product precedents and Singapore rules (for SafeWatch)

*Research notes compiled 19 Dec 2026. This is not legal advice. Points marked ⚖️ should be confirmed by a Singapore-qualified lawyer. Method note: web search only. Direct page fetches to 404media.co, kbia.org and pdpc.gov.sg were blocked by this session's network, so some findings rely on search-result extracts rather than the full text. They are flagged where that matters.*

## How comparable products show verification status, source, recency and disclaimers

### Takeaway
Comparable products use three main signals: a **binary or ternary verification state** ("unconfirmed" until police confirm, or verified/unverified), a **named data origin** (police feed, user, analyst), and **time-decay** (rolling windows, or reports expiring unless reconfirmed). Official-data maps add blanket accuracy disclaimers and generalise location to block level. Crowd and OSINT tools default new items to "unverified" and say they prefer leaving uncertainty labelled over guessing.

### Cited Findings
**Citizen (US)**
- Citizen says it labels incidents as "unconfirmed" unless law enforcement confirms them. Communication analysts review and verify information before writing a short alert, which is pushed to users within a set radius. — [NBC News, "Inside Citizen"](https://www.nbcnews.com/tech/tech-news/citizen-public-safety-app-pushing-surveillance-boundaries-rcna1058); [Pittsburgh Post-Gazette, Jun 2025](https://www.post-gazette.com/news/crime-courts/2025/06/01/citizen-crime-tracking-app-pittsburgh/stories/202505300068)
- Staff often relay information straight from police scanners, which NBC calls "a notoriously unverified source." — [NBC News](https://www.nbcnews.com/tech/tech-news/citizen-public-safety-app-pushing-surveillance-boundaries-rcna1058)
- A Pittsburgh-area resident told the Post-Gazette they wished the app carried more disclaimers about unverified information. — [Post-Gazette, 2025](https://www.post-gazette.com/news/crime-courts/2025/06/01/citizen-crime-tracking-app-pittsburgh/stories/202505300068)
- In 2025, 404 Media reported that Citizen uses AI to write alerts that go live **without prior human review**, and that this causes factual errors. One example: "motor vehicle accident" was rendered as "murder vehicle accident." — [404 Media](https://www.404media.co/citizen-is-using-ai-to-generate-crime-alerts-with-no-human-review-its-making-a-lot-of-mistakes/); dated to 2025 via [Futurism, "Radio Slop"](https://futurism.com/artificial-intelligence/ai-mangling-police-radio-chatter-misinformation). (Full article could not be fetched; details come from search extracts.)

**CrimeMapping.com (CentralSquare, official police data; LexisNexis Community Crime Map is a comparable product but was not researched separately)**
- Agency-hosted disclaimer: "CrimeMapping.com compiles crime data using automated processes that are susceptible to error. No warranty is made or implied by any party regarding the accuracy, timeliness, or completeness of any data provided." — [Westminster CO PD page](https://westminsterco.gov/PublicSafety/PoliceDepartment/CrimeMapping)
- The FAQ says the site hosts data received from law-enforcement agencies, is "not responsible for the content," and tells users to contact the agency for details. — [CrimeMapping FAQ](https://crimemapping.com/FAQ)
- The operator says it does not scrape information from other sites. — [CrimeMapping About](https://crimemapping.com/about)
- San Jose PD says the data is verified for accuracy and that "all address information is generalized by block." Most agencies show a rolling 180 days of data. — [SJPD](https://www.sjpd.org/records/crime-stats-maps/crimemapping-com); [Westminster CO](https://westminsterco.gov/PublicSafety/PoliceDepartment/CrimeMapping)

**SpotCrime**
- I found no formal disclaimer. Its own blog advises users to "verify our data with other sources." It obtains public data partly through FOIA requests. — [SpotCrime blog, 2011](https://blog.spotcrime.com/2011/10/crime-maps-are-good-but-open.html); [Wikipedia](https://www.Wikipedia.org/wiki/SpotCrime.com)

**Ring Neighbors**
- Ring's help centre says Neighbors moderators review posts and comments **before** publication. It admits that a violating post is occasionally approved by mistake, and offers an appeal by replying to the removal email. — [Ring Neighbors Community Guidelines](https://ring.com/support/articles/q2p3w/Neighbors-by-Ring-Community-Guidelines)
- The guidelines say that mentioning race is "rarely appropriate," that race alone does not meaningfully identify a person, and that it can imply race is the reason someone is a concern. — [Ring guidelines](https://ring.com/support/verified-help/articles/8xckk/neighbors-community-guidelines)

**Waze**
- Users confirm or dismiss live reports. Tapping "Not there" shortens how long a report stays on the map rather than deleting it. — [Waze Help: Report police sightings](https://support.google.com/waze/answer/13739289)
- An unverified community answer says reports are also weighted by each reporter's trustworthiness. A fan wiki says reports show for about 60 minutes unless someone marks them "Not there." BGR (2026) says several "not there" taps are needed. — [Waze help forum](https://support.google.com/waze/topic/6270840); [Wazeopedia](https://wazeopedia.waze.com/wiki/Commons/User:Imper1um/Overhaul/User_Manual/Waze_Client/Waze_Map/Reporting_Live_Issues); [BGR](https://www.bgr.com/2259383/biggest-issues-with-waze-police-sighting-feature/?zsource=aol)

**Singapore official apps**
- **Police@SG** offers "latest crime news, police appeals and events," a nearest-police-station locator, and tip submission through i-Witness, which can be anonymous. — [App Store listing](https://apps.apple.com/us/app/police-sg/id472603758); [GovInsider](https://govinsider.asia/security/singapore-crowdsources-crime-evidence-via-app/)
- Community Watch Scheme alerts arrive as in-app notifications with crime information and advisories. — [SPF SaferSG Together](https://www.police.gov.sg/community-engagement/safersg-together/individuals)
- **SGSecure** sends alerts during major emergencies and lets users call 999 or send an SMS alert to police. It points users to Police@SG for crime news. — [SGSecure app page](https://www.sgsecure.gov.sg/resources/app)
- **ScamShield** "Scam Trend Alerts" (beta) send at most one alert a week, and "all alerts are based on official police advisories from the Singapore Police Force." — [Ask.gov.sg](https://ask.gov.sg/scamshield/questions/cmpdwskxm005b2y01933t4jtq); [ScamShield guide](https://guide.scamshield.gov.sg/using-scamshield/beta-get-alerts-for-new-scam-trends)
- The SPF has directed the public to scamalert.sg for scam information (2021). — [SPF news, 2021](https://www.police.gov.sg/media-hub/news/2021/20210529_scamshield_application_aids_in_scam_prevention_efforts)
- SPF contact numbers: 999 (emergency), 70999 (emergency SMS), 1800 255 0000 (Police Hotline for crime information). — [SPF site, via search extract](https://police.gov.sg/Contact-Us)

**OSINT and crowd-map methodology**
- **Ushahidi** (Uchaguzi deployment guides): "Verified" means checked by ground observers or corroborated by mainstream media or trusted sources. New posts are marked unverified unless a trusted reporter submitted them. The guides say: "It is always better to leave uncertainty as 'unverified', and indicate that you were unable to verify." Publishers are told to prioritise verified posts. — [Ushahidi docs: verification](https://docs.ushahidi.com/uchaguzi-support/digital-response-teams/verification); [survey & category classification](https://docs.ushahidi.com/uchaguzi-support/guidelines/survey-and-category-classification); [publishing](https://docs.ushahidi.com/uchaguzi-support/digital-response-teams/publishing)
- Critique: when items defaulted to "unverified," users could not tell "checked and unconfirmed" apart from "not reviewed yet." — [CJR, "The challenge of verifying crowdsourced information"](https://www.cjr.org/behind_the_news/the_challenge_of_verifying_cro.php)
- **ACLED** does **not** crowdsource or scrape social media broadly, "given sources of such information cannot be verified." It verifies by triangulation (source review, then coding and sourcing review, then event reporting review). It keeps unconfirmed accounts on file until they are corroborated. It notes data limitations in a notes column. It states that "neither the number of sources nor the specific types of sources will guarantee that the data are more reliable." — [ACLED sourcing methodology](https://acleddata.com/methodology/sourcing); [ACLED quality review](https://acleddata.com/methodology/how-does-acled-code-and-review-data-ensure-quality)

### Inferences
- SafeWatch's sources (Reddit posts plus LLM triage) are weaker than any of these comparators. Citizen uses scanner audio plus analysts, CrimeMapping uses police records, and ACLED explicitly refuses social-media scraping. SafeWatch should therefore lead with a **stronger** default uncertainty label than they do, and should never describe an AI-accepted post as "verified."
- The Ushahidi critique applies directly. The label for "AI-published" must be distinguishable from "human-reviewed" and "officially confirmed." A three-tier scheme avoids that ambiguity.
- Block-level generalisation and rolling time windows are standard practice. SafeWatch's planning-area granularity already matches this. Adding a clear recency window and visible decay would bring it in line with peers.
- Citizen's 2025 AI-alert errors are the closest analogue to SafeWatch's pipeline and the most likely press angle. Disclosing that AI makes the publish decision, and showing the reason, is a defensive necessity.

### Gaps
- I did not retrieve Citizen's current in-app label wording or icons, or its help-centre text. The dates of the "unconfirmed" quote are uncertain.
- I did not separately research the LexisNexis Community Crime Map disclaimer.
- I could not confirm scamalert.sg's current content or how it labels user-submitted scam stories.
- I did not check Nextdoor's current verification labels (if any).

## Criticisms and harms, and the design changes made in response

### Takeaway
The recurring harms are racial profiling, vigilantism and wrong-person accusations, fear amplification, and false alarms that waste police effort. The documented mitigations are friction at the moment of posting (Nextdoor), moderation before publication (Ring), removing police mass-request tools (Ring 2024), and "unconfirmed" labels plus human analysts (Citizen). Removing humans from the loop (Citizen's AI alerts) brought errors back.

### Cited Findings
- **Citizen's origin as "Vigilante":** Apple removed the predecessor app in 2016 for encouraging physical harm. It relaunched as Citizen and said it would pull its "report incident" feature. — [TechCrunch, Mar 2017](https://techcrunch.com/2017/03/10/banned-crime-reporting-app-vigilante-returns-as-citizen-says-its-report-incident-feature-will-be-pulled)
- **Wrong-person bounty (2021):** Citizen's CEO ordered a US$30,000 reward for a man he wrongly believed had started an LA brushfire. — [EFF, Oct 2021](https://www.eff.org/deeplinks/2021/10/crowd-sourced-suspicion-apps-are-out-control); [Slate, Jun 2021](https://slate.com/technology/2021/06/citizen-arson-suspect-interview.html)
- A former Citizen employee said the app "fuels public insanity and fear." A Ross Township deputy police chief warned that users act on incidents that are "unverified or untrue." — [NBC News](https://www.nbcnews.com/tech/tech-news/citizen-public-safety-app-pushing-surveillance-boundaries-rcna1058); [CBS Pittsburgh](https://www.cbsnews.com/pittsburgh/news/citizen-crowdsourcing-app-law-enforcement-concerns)
- The EFF urged caution about "crowd-sourced suspicion" apps (Citizen, Nextdoor, Neighbors) and their unverified claims. — [EFF, 2021](https://www.eff.org/deeplinks/2021/10/crowd-sourced-suspicion-apps-are-out-control)
- **AI-generated false alerts (2025):** Officials in Longmont, Boulder and Frederick (Colorado) said AI-powered scanner apps sent out false fire, injury and shooting reports. A Missouri outlet reported an AI crime app spreading a false report of a downtown shooting (Dec 2025). — [Firehouse](https://www.firehouse.com/technology/artificial-intelligence/news/55360775/ai-powered-alert-apps-issue-inaccurate-incident-notifications-in-colorado); [KBIA, 11 Dec 2025](https://www.kbia.org/missouri-news-network/2025-12-11/ai-crime-app-spreads-false-report-of-downtown-shooting) (KBIA known from headline only; the page could not be fetched)
- **Nextdoor (2016):** Nextdoor added a racial-profiling flag, updated its guidelines, and put a mandatory warning screen before Crime & Safety posts. The posting form prompts users to describe more than race and asks: "Is what I saw actually suspicious, especially if I take race or ethnicity out of the equation?" A test group was asked whether they were reporting an actual crime or just "suspicious activity." Nextdoor says the best form variant cut profiling posts by 75% in test markets (a self-reported figure). Critics such as Neighbors for Racial Justice called the changes insufficient. — [Nextdoor blog, Aug 2016](https://blog.nextdoor.com/2016/08/24/reducing-racial-profiling-on-nextdoor); [NPR, Aug 2016](https://www.npr.org/sections/alltechconsidered/2016/08/23/490950267/social-network-nextdoor-moves-to-block-racial-profiling-online); [Fortune](https://fortune.com/2016/08/30/raceahead-how-nextdoor-reduced-racist-postings-using-empathy/)
- **Ring Neighbors:** In 2021, police footage requests became public posts instead of private emails. In January 2024, Ring retired the "Request for Assistance" tool. Fight for the Future said mass footage requests had "a documented effect of exacerbating racial profiling." — [NPR, 25 Jan 2024](https://www.npr.org/2024/01/25/1226942087/ring-will-no-longer-allow-police-to-request-doorbell-camera-footage); [TechRadar](https://www.techradar.com/home/smart-home/ring-removes-request-for-assistance-from-neighbors-app-in-a-further-shift-away-from-law-enforcement-assistance)
- The Markup covered "the downside to surveilling your neighbors" (Sep 2021). This is a general critique of neighbourhood-surveillance feeds; I did not review its details. — [The Markup](https://themarkup.org/privacy/2021/09/08/the-downside-to-surveilling-your-neighbors)

### Inferences
- **Explanation design implications:**
  1. Explanations should **lower** perceived certainty and alarm rather than add authority. "AI found this credible" can read as an endorsement, so the wording should be phrased as reasons and caveats.
  2. Descriptions of suspects (race, ethnicity, nationality, appearance) are the main channel for profiling harm. SafeWatch's LLM should strip or neutralise them before display, and the explanation can state that this was done.
  3. Never show content that enables vigilantism: names, handles, faces, plate numbers, exact addresses.
  4. Distinguish "crime occurred" from "suspicious activity." Nextdoor's prompt shows that this distinction alone changes behaviour, and it maps naturally onto SafeWatch's classifier.
  5. A visible "report an error / this is wrong" path is common to every mitigation story (Ring appeals, Waze "Not there").
- Fear amplification is a product-level harm, not just a per-report one. Map colour intensity and density, plus push alerts, can overstate risk. Normalising or contextualising counts (for example, "N reports in 30 days from social media; not official statistics") reduces this.

### Gaps
- I found no independent audit of Nextdoor's 75% claim.
- I did not research Nextdoor's later (2020+) "anti-racism notification" / "Kindness Reminder" features in this pass.
- I found no Singapore-specific press on harms from crime-map apps (CNA/Straits Times searches were not run, for lack of tool budget).

## Singapore: AI governance guidance, PDPA, POFMA

### Takeaway
Singapore's AI guidance is **voluntary** but explicit. AI-assisted decisions should be "explainable, transparent and fair," users should be told AI is involved, and content provenance matters for generative AI. Hard-law risks for SafeWatch come mainly from **POFMA** (the Minister can direct corrections or takedowns of false statements of fact on public-interest grounds, which include public safety), the **PDPA** (displaying personal data from posts; the "publicly available" exception applies but is fact-specific), and defamation (not researched here). ⚖️

### Cited Findings
**Model AI Governance Framework, 2nd ed. (IMDA/PDPC, 21 Jan 2020)**
- The framework rests on two guiding principles: (1) decisions made by or with the assistance of AI should be **explainable, transparent and fair**; (2) AI solutions should be **human-centric**. The second edition added considerations such as robustness and reproducibility. It is voluntary. — [IMDA factsheet, 2020](https://www.imda.gov.sg/-/media/imda/files/about/media-releases/2020/cos2020/annex-g-cos-2020---factsheet---ai-governance-initiatives.pdf); [PDPC PDF of the framework](https://www.pdpc.gov.sg/-/media/files/pdpc/pdf-files/resource-for-organisation/ai/sgmodelaigovframework2.pdf); [IMDA AI page](https://www.imda.gov.sg/ai)
- (From the framework's structure, not re-verified line by line in this pass.) It has four areas: internal governance, the level of human involvement in AI-augmented decisions (human-in, over or out of the loop, chosen by probability and severity of harm), operations management, and **stakeholder interaction and communication**. The last covers disclosing AI use, explaining decisions in plain language, and offering feedback and review channels. — [PDPC PDF](https://www.pdpc.gov.sg/-/media/files/pdpc/pdf-files/resource-for-organisation/ai/sgmodelaigovframework2.pdf) ⚠️ confirm exact wording in the PDF.

**Model AI Governance Framework for Generative AI (IMDA & AI Verify Foundation; proposed Jan 2024, finalised 30 May 2024)**
- Nine dimensions: accountability, data, trusted development and deployment, incident reporting, testing and assurance, security, **content provenance**, safety and alignment R&D, and AI for public good. The framework raises concerns that generated content spreads misinformation, says provenance disclosure helps people decide what to trust, and discusses watermarking and cryptographic provenance "in the right context." — [MGF-GenAI PDF, 6 Jun 2024](https://aiverifyfoundation.sg/wp-content/uploads/2024/06/Model-AI-Governance-Framework-for-Generative-AI-6-June-2024.pdf); [NTU DTC summary](https://ntu.edu.sg/dtc/news-events/news/detail/singapore-also-released-the-finalised-model-governance-framework-for-generative-artificial-intelligence-(genai))
- (Not re-verified in this pass.) The "trusted development and deployment" dimension calls for disclosure ("food label") about models and data. The "incident reporting" dimension calls for mechanisms to report and fix AI errors. — [MGF-GenAI PDF](https://aiverifyfoundation.sg/wp-content/uploads/2024/06/Model-AI-Governance-Framework-for-Generative-AI-6-June-2024.pdf) ⚠️

**AI Verify Testing Framework (updated 29 May 2025 to cover generative AI)**
- It has 11 principles: transparency, explainability, repeatability/reproducibility, safety, security, robustness, fairness, data governance, accountability, human agency and oversight, and inclusive growth / societal and environmental well-being. Transparency means telling affected people that AI is in use. Explainability means decisions are understandable and interpretable. Technical tests cover fairness, explainability and robustness. Process checks apply to all 11 principles. — [AI Verify Foundation: What is AI Verify](https://aiverifyfoundation.sg/what-is-ai-verify/); [AI Verify Testing Framework PDF](https://file.go.gov.sg/aivtf-pdf.pdf); [MIT AI Risk Repository summary](https://airisk.mit.edu/blog/ai-verify-testing-framework)

**PDPA**
- Under s17 and the Fourth Schedule, organisations may collect, use and disclose **publicly available** personal data without consent. "Publicly available" means generally available to the public. — [PDPA 2012](https://sso.agc.gov.sg/Act/PDPA2012?WholeDoc=1); [PDPC Key Concepts guidelines (rev. 17 May 2022)](https://www.pdpc.gov.sg/-/media/files/pdpc/pdf-files/advisory-guidelines/ag-on-key-concepts/%20advisory-guidelines-on-key-concepts-in-the-pdpa-17-may-2022.pdf)
- PDPC guidance lists websites with content generally open to the public as examples. Where social networking sources are publicly available, the PDPA does not bar collection without consent. — [PDPC Selected Topics guidelines](https://www.pdpc.gov.sg/-/media/Files/PDPC/PDF-Files/Advisory-Guidelines/AG-on-Selected-Topics/Advisory-Guidelines-on-PDPA-for-Selected-Topics-310322.ashx?la=en)
- Whether data is "publicly available" depends on the facts. PDPC guidance says a digital barrier (for example, a restricted group) does not by itself end public availability, but organisations must assess each case. — [Stephenson Harwood on PDPC GenAI guidance](https://www.stephensonharwood.com/insights/singapores-pdpc-issues-new-advisory-guidance-on-use-of-personal-data-in-generative-ai/)
- PDPC enforcement decisions show that excessive disclosure of personal data in social-media posts written "in the heat of the moment" is not excused by that context (*Big Bubble Centre*, 2018). In *My Digital Lock* (2016), the PDPC rejected the publicly-available exception for a Facebook disclosure. — [Big Bubble Centre GD](https://pdpc.gov.sg/-/media/files/pdpc/pdf-files/commissions-decisions/grounds-of-decision---big-bubble-centre---281118.pdf); [My Digital Lock GD](https://pdpc.gov.sg/-/media/Files/PDPC/PDF-Files/Commissions-Decisions/Grounds_of_Decision---My_Digital_Lock_Pte_Ltd-(201604).pdf)
- The PDPC also issued *Advisory Guidelines on use of Personal Data in AI Recommendation and Decision Systems* (2024), which the search index lists. I could not fetch its content. — [PDPC page](https://www.pdpc.gov.sg/organisations/regulations-decisions/regulatory-guidance/advisory-guidelines-on-use-of-personal-data-in-ai-recommendation-and-decision-systems)

**POFMA (2019)**
- A direction can be issued where there is a **false statement of fact** communicated in Singapore and the Minister considers it in the **public interest** to act. Public interest is defined in the Act and, per the statute, includes public safety. The decision is fact-specific and made by the Minister responsible for the relevant domain. — [POFMA Act](https://sso.agc.gov.sg/Act/POFMA2019); [MDDI PQ on criteria](https://www.mddi.gov.sg/newsroom/pq-on-criteria-used-in-issuance-of-correction-directions-under-pofma/)
- The main tools are Correction Directions (publish a correction notice next to the content), Stop Communication / Disabling Directions in serious cases, and Targeted Correction Directions to internet intermediaries. Correction notices themselves "do not impose criminal liability." Failing to comply with a direction is an offence under the Act (see statute). — [POFMA Office](https://www.pofmaoffice.gov.sg/regulations/protection-from-online-falsehoods-and-manipulation-act); [MinLaw POFMA brochure](https://mlaw.gov.sg/files/news/others/POFMABrochure.pdf); [MDDI on Meta/X TCDs](https://www.mddi.gov.sg/newsroom/minister-for-digital-development-and-information-instructs-pofma-office-to-issue-targeted-correction-directions-to-meta-platforms--inc--and-x-corp-/)
- Directions continue to be issued in 2026, for example a 23 March 2026 Correction Direction requiring a correction notice in The Straits Times. — [MDDI PQ response, 2026](https://www.mddi.gov.sg/newsroom/mddi-s-response-to-pq-on-rationale-for-correction-direction-issued-on-23-march-2026-for-correction-notice-to-be-published-in-the-straits-times/)
- Of 14 applications to cancel POFMA directions, one succeeded (per Singapore Law Watch coverage). — [Singapore Law Watch](https://singaporelawwatch.sg/Headlines/govt-to-continue-studying-if-levers-beyond-pofma-are-needed-to-tackle-deepfakes-online-fake-news)

### Inferences
- SafeWatch republishes **assertions of fact** ("a theft happened at X"). If a post is false, for example a fabricated scam story about a named business or estate, SafeWatch could be the communicator or intermediary named in a POFMA direction. ⚖️ A lawyer should confirm whether SafeWatch would be treated as the communicator or as an "internet intermediary," and what compliance obligations follow, such as the ability to append correction notices quickly.
- Engineering implication: build a **correction/annotation capability** at report and area level now (a pinned notice on a report, the ability to unpublish quickly, and an audit log). This doubles as POFMA readiness and as the "incident reporting" dimension of MGF-GenAI.
- Framing every item as **"reported on social media, not verified"** (attribution rather than assertion) is the standard risk-reduction posture. It may not be a full defence under POFMA or defamation law. ⚖️
- PDPA: Reddit posts are likely "publicly available," but SafeWatch should still minimise personal data. Do not display usernames, names, faces, plates or unit numbers, and paraphrase or excerpt rather than reproduce full text. The PDPC decisions show that heated public posts can still involve excessive disclosure. ⚖️
- The 2020 framework's human-involvement matrix suggests that publishing accusatory or high-severity content (harassment, named locations) is a higher-harm case that warrants **human-over-the-loop** review or automatic holds.

### Gaps
- I did not read the exact POFMA s.4 "public interest" wording and the penalty provisions directly (sso.agc.gov.sg was only searched, not fetched). ⚖️
- Not researched: defamation (Defamation Act, common-law risks for republishing allegations about identifiable businesses or persons), the Online Safety (Relief and Accountability) Act 2025, the Online Criminal Harms Act 2023, and Reddit API / terms-of-service constraints on display.
- I could not retrieve the text of the PDPC 2024 AI Advisory Guidelines, which are directly relevant (notification and explanation to consumers about AI decision systems).
- I found no Singapore government guidance specific to third-party public-safety or crime maps.

## Implications for SafeWatch

**1. Three-tier status label on every pin, list row and detail card** (never call an AI-accepted post "verified"):
- `Social media report · Unverified` (default for anything the AI published)
- `Reviewed by SafeWatch team` (only if a human checked it)
- `Matches official source` (only when linked to an SPF/ScamShield advisory or a news report, with the link shown)

Use neutral iconography rather than green checkmarks for the AI tier. This avoids the Ushahidi problem, where users could not tell "unreviewed" from "checked."

**2. Per-report "Why is this shown?" panel** (an expandable chip on the detail card). Cover:
- **Source:** platform + subreddit + post date + link. Do not show the username (PDPA minimisation).
- **What the AI decided:** category, severity and authenticity in plain words (for example "Likely a genuine first-hand account"), not raw scores alone. Show scores as coarse bands.
- **Reasons:** 2–3 bullet reasons drawn from the pipeline's stated reason.
- **Limitations:** "Not confirmed by police. Location is approximate (planning area). Details may be wrong."
- **Actions:** "Report a problem with this post" and "Not accurate / outdated" (Waze-style decay). Add an SPF link for real incidents: 999 emergency, Police@SG / i-Witness or 1800 255 0000 for information. For scams, ScamShield.

**3. "AI decisions" button / page** (the planned dedicated entry point). Content, in line with MGF 2020 stakeholder communication, MGF-GenAI transparency and incident reporting, and AI Verify transparency/explainability:
- Plain-language pipeline: scrape → classify → score authenticity and severity → publish or reject. State that **no human reviews each post** (or say which ones are reviewed).
- What gets rejected and why, with aggregate counts (for example, "Last 30 days: X published, Y rejected: not a crime, not in Singapore, duplicate, unverifiable"). A sample of rejected reasons is useful.
- Severity definitions and colour legend, with an explanation of what the colour does **not** mean ("not a measure of how dangerous an area is; reflects reported posts only").
- Known biases: Reddit's user demographics, English-only, over-representation of some areas, LLM errors (cite the Citizen 2025 example as the type of failure being guarded against).
- Model and version, last updated date, and a changelog.
- Corrections policy and contact. Commit to an unpublish timeline and to appending correction notices (POFMA readiness).

**4. Map-level disclaimer** (persistent, small, on first load and in the footer). Suggested wording:
> "SafeWatch shows reports posted on social media and sorted by AI. They are unverified and are not official crime statistics. For emergencies call 999. For official crime information see SPF / Police@SG."

Pair this with a one-time onboarding modal that the user acknowledges (as CrimeMapping does with its disclaimer).

**5. Recency and decay:** show "x days ago" on every item. Default to a rolling window (for example 30 days, with a selectable 90 or 180). Fade older pins. Show the post date and the date ingested separately.

**6. Anti-profiling and anti-vigilantism rules in the pipeline and in the explanation:**
- The LLM removes or neutralises race, nationality and appearance descriptors, and all names, handles, plates and unit numbers.
- Separate "crime reported" from "suspicious activity" (Nextdoor lesson). Consider not publishing "suspicious person" posts at all.
- No precise geolocation below planning-area or street level.
- State these rules on the AI decisions page.

**7. Avoid amplifying fear:** do not use red heat for low counts. Show counts with a "from N social posts" qualifier. Avoid push alerts based on unverified items. This responds to the Citizen criticism that the app "fuels... fear."

**8. Human-in-the-loop by risk tier** (MGF 2020 probability × severity): hold for human review any post that names a business or identifiable place, alleges a serious offence, or has low authenticity combined with high severity. Record reviewer decisions so the "Reviewed" tier is truthful.

**9. Items to take to a lawyer ⚖️:** POFMA exposure (communicator vs. intermediary), defamation exposure for posts about identifiable businesses or premises, PDPA analysis of displaying Reddit excerpts, Reddit API terms, and whether the 2024 PDPC AI advisory guidelines impose notification expectations for this use.
