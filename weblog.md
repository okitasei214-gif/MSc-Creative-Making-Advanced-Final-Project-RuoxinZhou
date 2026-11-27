# Weblog

## Timeline

- **June 2026:** Project framing, research questions & UAL ethics pre-check approval
- **July – November 2026:** Public social-media thematic observation & coding
- **Early October 2026:** Literature review, conceptual framework
- **Later October 2026:** Researcher self reflection, Design Proposition derivation & Low-Fi walkthroughs
- **Early November 2026:** High-Fi iteration, follow-up walkthroughs & React/Vite engineering build
- **Late November 2026:** End-to-end testing, thesis finalisation, documentation & demo video

---

## Software & Tech Stack Used

- **Frontend & Build:** React 18, React Router v6, Vite 5, Tailwind CSS v4, `vite-plugin-singlefile` (offline single-file export)
- **Browser APIs (Zero-Backend Architecture):** `localStorage` (local-first persistence), Web Audio API (procedural ambient BGM), Web Speech API (`speechSynthesis` for multilingual inline TTS)
- **Optional External Model:** Google Gemini API (`gemini-flash-lite-latest`) via user-supplied BYOK key
- **Research & Analysis:** Structured Excel coding workbook (`research-data/forum-post-coding.xlsx`), anonymised logs (`interview-analysis.md`, `researcher-self-reflection.md`)

---

## Phase 1: Project Framing & Ethics Approval

### 15 June — Starting the project & Inspiration

I decided to start from my own life. I'm very interested in AI companion apps, and I'm also a heavy user of the AI companion app BIMOBIMO, having used it for almost a year now, during which there was a period when I quit and didn't want to play (it lasted about two or three months). Given this, I wanted to understand why I myself, or the users I represent, enjoy using AI companion apps? Or discuss why people return to these apps after quitting? Or explore other questions. My idea had roughly taken shape, but I wasn't yet sure of the specific research direction.

At the same time, I found that there are many different kinds of AI companion apps on the market, and I gained a systematic understanding of them. Through research I learned that they can be classified into: single-companion, character-platform, romance-oriented, voice/multimodal, life-partner, elderly-care, human-digital-twin, big-tech feature, underlying-model, and safety-compliance. The BIMOBIMO I use is a character-platform-oriented app, where users can create fan characters and chat freely with the various characters in it.

![902d49bbd12cc906b084b97467701928](https://git.arts.ac.uk/user-attachments/assets/72205146-63fb-4aa9-b859-960216725a2a)

*Figure 1: A summary of 102 AI companion apps in 2026, divided into 10 categories. Source: https://xhslink.cn/o/6I9q6atBN1H*

The research question I initially defined is: How do users negotiate emotional boundaries and trust when interacting with commercial AI companions (e.g., BIMOBIMO) in online communities?

### 17 June — Supervision 1: narrowing it down

I searched online for posts shared by other BIMOBIMO users to see what they were paying attention to. I noticed a topic that resonated widely: whether AI companion apps have a sense of "aliveness", and how users modify the settings themselves to make the model feel more like chatting with a real person.

This Red Note post shows BIMOBIMO users sharing their experiences and expressing a strong desire for their AI companions to have a stronger sense of "aliveness" and feel more human-like.

![4f2fce0244e933cec99ac12ba7b62174](https://git.arts.ac.uk/user-attachments/assets/210e848d-b689-4c3b-b32b-0b5c008d4b31)

*Figure 2: This screenshot shows a post titled "BIMOBIMO aliveness", with 1,407 likes, 592 saves and 5 comments. Source: https://www.xiaohongshu.com/discovery/item/695727b0000000001e006684?source=webshare&xhsshare=pc_web&xsec_token=ABob0EVzTVVo7xHfiLu1qit_qMzA6-xKv7gZzDBUyMdMw=&xsec_source=pc_share*

This post captures users actively exploring how to optimise BIMOBIMO as a functional tool, sharing tips on how to train the system to make their own AI companion more efficient or usable.

![41fbcb3e384f60eaf041e3565003adad](https://git.arts.ac.uk/user-attachments/assets/f1df187b-9aee-42a0-b2fb-22b9424595af)

*Figure 3: This screenshot shows a post titled "Personal ways to prevent BIMOBIMO from losing its memory", with 565 likes, 260 saves and 7 comments. Source: https://www.xiaohongshu.com/discovery/item/69cc7d17000000001f005aa2?source=webshare&xhsshare=pc_web&xsec_token=ABiVJQVL8J-v0yX0X8IEcRP0JsxyDN4f7J804kgykPjJg=&xsec_source=pc_share*

Today I also had a meeting with my supervisor. I shared my views with her and asked whether I should shift the research question from "how users negotiate boundaries and trust (more descriptive of behaviour)" to "why they do this (psychological/social motivations)" — whether the how-to-why shift is more valuable, and whether it is harder; I also attached two Rednote posts (users wanting "aliveness", and users optimising/training the tool).

My supervisor gave me the following key points:

- She covered the ethics pre-check points to watch out for.
- Either how or why is fine; choose the one I'm more interested in.
- I must define "emotional boundaries" myself; only a clear definition can focus the research scope, data collection and later framework.
- Methodology: qualitative interviews plus possibly questionnaires; going into psychological/social motivations raises the ethics risk but it is manageable. I must write clearly how data is collected, protected and handled after the study, how participants and their identities are protected, and how anonymisation works.
- Thematic analysis can be used, and web scraping of forum comments is possible, but both require explaining the data handling.
- Literature: there is already a large body of research on human-AI companionship and people projecting emotions onto objects, which I can compare with or even argue against.

- Action items: refine the RQ, decide the methodology (needed for the ethics pre-check), read forums extensively, and start the literature review.
- Significance: it established the logic of "defining the core construct myself, with ethics first".

---

## Phase 2: Public Empirical Research and Pain-Point Analysis

### July – September — Passive observation and collecting pain points

Over the summer, I kept reading public discussions on Rednotes (Xiaohongshu), X (Twitter) and the App Store around paywalls, model updates, out-of-character replies and the difficulty of leaving, while logging my own first-hand usage. I didn't contact anyone or record usernames — just read and take notes. The pain points settled into three groups: voice features moved behind paywalls (the subscription being too expensive to afford, the disappearance of "aliveness", and so on), the upgraded model feeling preachy and occasionally hallucinating, and poor information architecture (rigid search, unable to retrieve chat history). I then imagined improvements such as multimodal replies interleaving voice and text, improving the interface architecture, and drawing on otome games. But the thing that really interested me wasn't the failures themselves — it was that people, me included, still didn't want to leave because of the emotional investment. Even though the free model's features were cut, users still chose to use the app. That contradiction became the seed of the research question. However, to protect users' information, I cannot show the original comments or posts I read. Instead, I turned all the information I collected into codes, recording the source platform, user role, date posted, original comment excerpt (translated into English), the themes and pain points each piece of information corresponds to, and a note for each entry (for example, when many people liked, commented or resonated with it).

Link to the coding workbook:https://git.arts.ac.uk/r-zhou0220252/MSc-Creative-Making-Advanced-Final-Project-RuoxinZhou/blob/main/research-data/forum-post-coding.xlsx  

<img width="2161" height="890" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/18dae297-6538-479d-8b18-414dcdbd3793" />

*Figure 4: Partial screenshot of the coding workbook*

While searching for this material, I also gradually clarified what most users' pain points were, and formed a more developed idea: if, even when users know the ordinary model's features have been cut and the app's interface is dated, they still don't plan to leave the app because they've built an emotional bond with the AI in it, then is there any way to make the app's interaction interface give positive feedback to users' romantic experience?

Table:

| Core theme | Coded comments (n) | Share of 140 | Additional endorsements* | Indicative total (coded + endorsements) |
|---|---|---|---|---|
| Structural constraints: experience downgrade from commercialisation and model iteration | 96 | 68.6% | 167 | 263 |
| Interaction mediation: how feature presentation and operation logic shape experience | 12 | 8.6% | 0 | 12 |
| Fictoromantic experience: building emotional attachment and immersion | 21 | 15.0% | 2 | 23 |
| User negotiation: sustaining romantic relationships within a constrained system | 11 | 7.9% | 0 | 11 |

*\*Endorsements are recorded only where the coding notes contain explicit likes, saves or comments; they are indicative rather than a systematic tally. Views and follower counts (e.g. 16,000 views; 5,961 views; 13,414 followers) measure reach rather than agreement and are not added.*

Later, I will read the relevant literature to find solutions.

### 30 September — A concrete analysis of the dating mode of an existing AI companion app (using BIMOBIMO as the example)

App usage flow:

1. **Date map:** locations are presented as map cards, with a character switcher at the top; two main buttons — "Discover a heartbeat date" and "Date records".
2. **Mode selection:** a pop-up offers two choices — intimate romance / pure everyday romance.
3. **Scene list:** what's shown are all user-created date scenes, including the theme ID, date background setting, number of turns, relationship stage (ambiguous / friend / dating), and the acorn cost required; search is supported.
4. **Create a theme:** 6 required fields (theme, location, turns, stage, applicable character, whether public).
5. **Resume pop-up:** if the last date wasn't finished, a pop-up shows the partner/theme/location, with a choice of "Continue the date" or "Abandon the last date" (abandoning means losing progress).
6. **Loading page:** a progress bar plus a "membership benefits in effect" notice, with fixed text at the bottom: "Try to make your relationship closer during the date; it helps you get a higher date score".
7. **During the date:** a full-screen real-scene background image; the top shows the turn (1/6) and heartbeat points (xx/100); floating controls on the right — change background, turn off background sound; a dark semi-transparent background narration box plus the AI's dialogue bubbles (with avatar and a single voice speaker button; non-members can't hear the AI voice); the bottom input box placeholder reads "Enter your words and actions".
9. **Review page:** the full dialogue and narration log; heartbeat points change with turns (for example, 30→40).
10. **Date end/success page:** a three-star animation plus "Success" plus "Heartbeat points are 100".
11. **Date records:** status labels (paused / success), progress (such as 23/30, 6/6), and heartbeat points; you can continue, play again or review.

![96bcdf5ddd4a1d2c8283eb60d46641ba](https://git.arts.ac.uk/user-attachments/assets/053dddde-979d-447a-94ca-7c7db21805e6)
![97a54c2408b209859e65d32f8b7dd105](https://git.arts.ac.uk/user-attachments/assets/5b408ceb-fbea-4734-9bff-c0d08e389c4f)
*Image: Screenshots of some of the original BIMOBIMO features*

---

## Phase 3: Retrospective Self-Reflection & Design Propositions

### 3 October — Insider Research

I myself am a long-term paying user of AI companion apps. Combined with the above analysis of existing AI companion apps, I designed a structured self-interview form with 7 questions and conducted a self-interview on myself, systematically analysing my own in-depth usage experience, emotional reactions and so on in connection with theory, as part of the research data, not as a generalisable summary of the whole population of AI companion app users.

1. Below are the 7 research questions and the corresponding answers:

**Q1: Reaction to the loading screen prompt ("more intimacy leads to a higher score")**
- **Summary of Response:** The prompt broke immersion and made the date feel like completing a game task rather than having a romantic interaction.
- **Initial Codes:** `task-like framing`, `system exposure`, `magic circle disruption`.

**Q2: Voice availability and language settings**
- **Summary of Response:** In-date voice playback uses TTS to read out the character's replies and is unavailable without paid access. Even with access to the paid voice feature, changing the character's spoken or written language (for example, switching between Simplified and Traditional Chinese) cannot be done inside Date Mode; the user must exit to the main chat settings to adjust it, creating noticeable friction.
- **Initial Codes:** `voice paywall`, `fragmented settings`, `cross-context friction`.

**Q3: Learning and sustaining "dialogue + action" writing**
- **Summary of Response:** Combining spoken lines with written action descriptions was easy to learn initially because it increased feelings of closeness and immersion. Over longer use, however, repeatedly typing similar actions became tiring, leading to a wish that the system could infer simple actions without requiring manual input every turn.
- **Initial Codes:** `immersion labour`, `action fatigue`, `expectation of implicit inference`.

**Q4: Reason for pausing a 30-turn date at 23/30 turns**
- **Summary of Response:** By the later turns of a 30-turn date, replies were perceived as repetitive, with similar phrasing, actions, and scenarios that lacked human-like spontaneity. Once exited, the sense of connection had faded; forcing completion felt like a chore, so the date was permanently abandoned.
- **Initial Codes:** `repetition fatigue`, `connection erosion`, `return of task-like framing`, `permanent abandonment`.

**Q5: Purpose of changing the date background**
- **Summary of Response:** Uploaded photos matching the scenario and atmosphere specifically to strengthen the romantic setting and immersion rather than out of casual curiosity about the feature.
- **Initial Codes:** `personalised immersion`, `persona visual transfer`.

**Q6: Attitude toward the intimacy score and completion screen**
- **Summary of Response:** Generally indifferent to the score because the companion is not viewed as a game. Reaching full marks in 6-turn dates caused slight pressure, whereas longer dates made full scores easy to obtain. Seeing a full score triggered only a brief, mild sense of achievement before fading.
- **Initial Codes:** `score indifference`, `mild achievement`, `slight 6-turn pressure`.

**Q7: Feeling rushed or dragged along, and preferred turn length**
- **Summary of Response:** 30-turn dates felt dragged out and uncomfortable because the scenario stayed frozen in one location and time without progressing toward a natural ending (e.g., staying on a beach indefinitely instead of heading home in the evening). Conversely, 6-turn dates cut off abruptly mid-conversation. Personally, around 10+ turns felt more comfortable, though ideal length likely varies by individual and scenario.
- **Initial Codes:** `round mismatch`, `lack of temporal progression`, `missing narrative closure`, `individual and scenario variance`.

2. Through the above research, I also added some notes on the earlier page mechanisms:

1. **Win/Loss Task Pop-up:** Displays an explicit rule—"Reach 100 Heartbeat Points within 6 turns; if Heartbeat Points drop to 0, the date ends immediately"—framing the interaction as a pass/fail task.
2. **Per-Turn Score Pop-up:** Displays immediate numeric pop-ups after each turn (e.g., "+10 this turn").
3. **Tap-to-Accelerate vs. Voice Conflict:** Tapping the screen speeds up sequential text display, but the same gesture immediately cuts off ongoing voice playback.
4. **Date Polaroid Generation Flow:** Requires photo-album permission to select a user image (denying permission shows a "no permission" state and disables the button).
5. **External Sharing & Currency Loop:** Sharing the souvenir card to TikTok or Instagram rewards 6 free in-app tokens ("acorns", once per day), alongside a direct download option.
![8399c15c2dddcd2e2a2abff6a304d807](https://git.arts.ac.uk/user-attachments/assets/b534ab9e-49a8-4804-a911-6cdc4fcf42fe)
*Image: Screenshots of external sharing
---

3. Codes Summary

| Code | Definition | Related Prompts |
|:-- |:-- |:-- |
| **Task-like framing** | System prompts or rules make a romantic date feel like a game mission | Q1, Q4 |
| **Immersion labour** | Deliberate effort to write non-everyday dialogue and actions to sustain closeness | Q3 |
| **Action fatigue** | Cumulative burden of repeatedly writing manual action descriptions | Q3 |
| **Repetition fatigue** | Perceived loss of freshness as replies and actions become repetitive in later turns especially when there are too many in total | Q4 |
| **Connection erosion** | Fading immersion where the companion starts feeling mechanical rather than human-like | Q4 |
| **Personalised immersion** | Using personal or scenario-matching visuals to reinforce the romantic setting | Q5 |
| **Score indifference** | Disregard for numeric scoring due to a mismatch with the user's relational mental model | Q6 |
| **Round mismatch** | Fixed turn counts feeling either too long and tedious (30 turns) or too short and abrupt (6 turns) | Q7 |
| **Lack of temporal progression** | Static scene state with no passage of time or natural narrative closure | Q7 |
| **Privacy sensitivity** | Reluctance to grant device permissions (e.g., photo-album access) during intimate use | Background |

Based on the earlier user forum coding research, the in-depth analysis of the example app, and today's ethnographic research on myself, an initial idea came to me: could I, by developing a mobile-first website that simulates an app on mobile through Safari, modify the BIMOBIMO I research and use heavily? I'm still not sure about the feasibility of this approach, and I worry about how complete it can be.

### 5 October — Focusing the research scope and defining the RQ

I had a meeting with my supervisor. She guided me to narrow the research question so the scope was no longer vague. I also asked her whether a mobile-first Safari simulation of a native app as the deliverable was feasible and whether it would be too difficult. She didn't reject the direction, and reminded me not to merely optimise the BIMOBIMO app, but to arrive at research findings through my own research. This pulled me back from going off course just in time; I had almost turned into something like a product manager — listing the bugs users reported and then fixing the app — which is not what a researcher does.

So I organised my thinking, focused the research scope on the dating function of AI companion products, and finally defined the project's main research question:

How can interface and interaction design for AI dating companions respond to perceived degradation in commercial and free-tier models, and how do these interventions shape users' fictoromantic experiences?

I then threw myself into the literature reading phase. My research path was also settled: commercialisation downgrade → users' emotional peeling → design intervention → fictoromantic experience shaping (the result is to be observed; I do not assume it will definitely improve).

### Mid-October — Literature reading

I did two weeks of intensive reading, mapping each source onto the pain points I had previously found, while keeping the chain the project holds to: coded pain points → theoretical construction → design propositions.

<img width="1209" height="1083" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/7acbf936-5bd4-489a-929b-bd7e25616d83" />

*Image: Some of the literature I read*

### Later-October — Design propositions

After the long and rich user research above, the design propositions I arrived at are as follows:

| ID | Proposition | Cluster | Support strength | Evidence basis |
|---|---|---|---|---|
| DP1 | Scores do not drive accelerated intimacy; they only reflect the current state | De-quantification | Indirect | Pang, King |
| DP2 | The voice entry appears naturally rather than as an isolated button | Voice and action | Indirect | Pang, Brandtzaeg |
| DP3 | Lightweight templates and onboarding guidance for dialogue plus action | Voice and action | Direct | Liu, Pang |
| DP4 | Weaken system controls to reduce interruptions to immersion | Controls and narration | Direct | Pang, Liu, King |
| DP5 | Compress second-person narration to leave space for the user | Controls and narration | Indirect | Pang, King |
| DP6 | Parallel dates, pause and review, without losing progress | Pacing and exit | Direct | King, Pang |
| DP7 | Link background changes to narrative semantics | Scene and memento | Indirect | Pang, Yuan |
| DP8 | Remove failure conditions; relationship feedback with no win-lose | De-quantification | Indirect | Pang, King |
| DP9 | A polaroid alternative path that avoids album permission | Scene and memento | Provisional | Brandtzaeg, Liu |
| DP10 | Decouple text progression from voice; tapping does not interrupt | Pacing and exit | Provisional | Pang, Liu |
| DP11 | Temporal progression, natural endings, variable turns | Pacing and exit | Indirect | Pang, King |
| DP12 | Implicit action inference to reduce repetitive writing | Voice and action | Indirect | Pang, King, Brandtzaeg |

These propositions are hypotheses rather than conclusions: they show which problems users report and which interventions are worth trying, but cannot prove objective improvement. The next phase labels their true implementation status.

---

## Phase 4: Low-Fidelity Build, Exploratory Walkthroughs and High-Fidelity Iteration

### 5 November — Supervision 3: build the thing now

I booked two heavy users of AI companion apps for interviews this weekend, and the interview outline was already prepared. My supervisor advised me to finish my own low-fidelity output before the interviews, so that during the interviews I could let the two users experience it and get their feedback.

### 6 November — Low-fi v1, v2, v3

Combining the design propositions arrived at earlier, I carried out low-fidelity coding.

<img width="784" height="1128" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/0e712042-8b91-44bd-8809-057baec98055" />

*Image: Low-fi v2*

<img width="792" height="1134" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/2795d5a7-5852-4fac-b14a-3bbaf73649c4" />

*Image: Low-fi v3*

During coding, I made sure the interface navigation had no problems and there were no small detail bugs. In the v1–v3 iteration I also gradually added features users were inclined toward according to the user research, such as creating scenes themselves; I also avoided the scoring system users dislike. To avoid infringement, in the low-fi version I temporarily used my own name to refer to the AI in the app.

## 8 November — Low-fi v4

I built the main pages of the probe — home, discover, date chat, records, scenes and settings — plus the navigation and language data. Seeing the low-fi information architecture actually become clickable screens was a good moment.

<img width="820" height="1116" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/2161a026-516e-47e6-80c1-97b4e76c08ce" />

*Image: The main interface of low-fi v4*

This is the version I'd actually put in front of P1 and P2. In this version I added a settings function. Because the user base of AI companion apps is quite broad, I added two functions where users can switch the interface language and the language of the voice messages sent by the AI. Next, I added a chat mode switch, which can be action-description mode or dialogue-only mode. Users can also switch the relationship here, which can be friend or partner. In addition, there are date records, an entry for users to set up their own date scenes, and an entry for favouriting date scenes.

<img width="847" height="1135" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/e1458a29-1c52-4d25-a4d2-009598020191" />

*Image: The settings page of low-fi v4*

From the earlier user research I observed that some users found the action-description mode rather cumbersome and wanted an AI action-guessing feature, so I added this feature in v4 too, letting the two interviewees try it and give feedback.

<img width="829" height="1113" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/ff1d63be-0e0a-44ab-94fe-17f436fc8ffb" />

*Image: The date-in-progress interface of low-fi v4*

<img width="796" height="1128" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/f170f8e2-15ff-4311-b64f-66d8f9c75568" />
<img width="775" height="1118" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/7197f5d7-5d13-4f19-a9ea-74e127e748e4" />
<img width="810" height="1116" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/166719fc-2acf-45c0-8780-fa05a8c03755" />
<img width="792" height="1085" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/77652478-230f-4cf4-9d9d-cb3279377e80" />
<img width="808" height="1107" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/7d0b7a4c-c88a-4778-9fd7-1d0587f35b49" />

*Image: Other interfaces of low-fi v4*

I sent low-fi v4 to the two users for testing, and they both gave very useful suggestions. To comply with research ethics and prevent acquaintances from being identified in a two-person sample, this study does not show the original transcripts and conceals the participants' exact age, gender, employment status, specifically preferred characters and personal life details. The feedback on low-fi v4 is as follows:

- De-quantification and inline voice eased the "game feel".
- Two readings of the pause and parallel-date mechanism: P1 found being able to return to the date at any time convenient; P2 thought it felt like being a "time-management master".
- Trust concerns about a low-reliability AI model automatically guessing actions.
- The abruptness of fixed-turn endings and the lack of visual warmth: both users criticised the design that jumps straight to the date-end page based on a fixed number of dialogue turns.

Link to the two users' interview records: https://git.arts.ac.uk/r-zhou0220252/MSc-Creative-Making-Advanced-Final-Project-RuoxinZhou/blob/main/research-data/interview-analysis.md

The resulting table:

| Evaluation dimension / prototype feature | P1 feedback (former heavy user) | P2 feedback (continuing user) | Core insight and iteration direction |
|---|---|---|---|
| **De-quantified scoring and inline voice**<br>(removing score settlement; voice embedded in the bubble and playback not interrupting text) | The interface feels much cleaner, and there's no longer the pressure of being watched by a score, like undergoing a "KPI assessment". | Closer to an everyday instant-messaging experience; the whole atmosphere "became much gentler". | De-gamification and non-interrupting voice effectively relieved task pressure, validating the effectiveness of a gentle interaction rhythm. |
| **Parallel dates and status management**<br>(the records page offers an "in progress / paused" status switch) | Approved the convenience of not losing progress, but joked that having multiple "in progress" items at once looks like a "time-management master" and an "audition scene", weakening the pure feeling of romance. | Eased the anxiety of losing progress when interrupted by real-life matters, making the relationship feel more like a private space you can return to at any time. | Keep the "save and pause" mechanism for real-life interruptions, while balancing how multi-thread parallelism dilutes immersion in a single relationship. |
| **AI automatically guessing actions**<br>(the "lines / lines + actions" switch, where entering only lines lets the system infer actions) | Felt that when the model's understanding is limited it's like "opening a blind box"; once it misjudges the emotion of an ambiguous expression, the whole date atmosphere collapses. | *(P1 mainly provided the targeted feedback and co-creation suggestions on this item.)* | Automatic guessing under a low-reliability model is high-risk; the interface layer can provide a fallback mechanism for undoing an action or editing it manually. |
| **Fixed-turn endings and wireframe visuals**<br>(jumping to the natural-ending page based on a fixed number of turns) | Opposed being kicked out of the conversation suddenly while deeply invested, and called for a progress notice. | Described the hard switch as having "the phone unilaterally hung up"; suggested the AI first transition with in-character lines and only end after the user responds; also noted the grey-white wireframe lacked visual warmth, and hoped the review page could mark how interaction nodes relate to dialogue feedback. | The ending flow needs added progress awareness and should be changed to an in-character two-way farewell transition; the interface needs emotionally warm visuals and a clear node-feedback mapping. |

### Week of 9 November — High-fi v1 → v2, and user testing

This week, I carried out high-fidelity development on the basis of the earlier research.

<img width="836" height="1142" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/bf8c0286-afa1-4619-b75b-ae030116958f" />

*Image: The home page of high-fi v2*

You can see the interface hierarchy of high-fi v2 is clearer; the visual refinement is improved, so there's no longer the problem mentioned in the previous user interviews that the "black-and-white wireframe doesn't look like an app"; I added a function for users to create characters themselves; in the discover-date-scenes part, images show the relevant scenes, so users can choose more clearly and intuitively;

<img width="831" height="1141" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/86728f6a-50ab-4791-bf45-a80326f7293b" />

*Image: The discover-scenes page of high-fi v2*

<img width="794" height="1130" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/ac803a7f-e37e-48bc-b8b8-327a15750e25" />

*Image: The Date Records page of high-fi v2*

I again booked the two users (the earlier P1 and P2) and gave them the v2 high-fidelity version to test. I likewise got some feedback:

| Evaluation dimension / prototype feature | P1 feedback | P2 feedback | Core insights and subsequent design constraints |
|---|---|---|---|
| **Visual System, Qualitative Status & "Save and Pause"**<br>(Soft purple visual system; qualitative relationship status on home page; user-triggered "save and pause" bottom sheet) | Approved the visual completeness of the high-fidelity interface and the qualitative relationship wording, noting that "a relationship is a state in the first place, not levelling up in a game". Particularly valued the always-available "save and pause" mechanism for enabling a dignified exit without an awkward hard close when real-life matters interrupt. | Accepted the low pressure rhythm and dignified interruption mechanism (primarily evaluated by P1). | De-quantified qualitative status descriptions and user-led pause controls align well with real-life boundaries, effectively easing interruption anxiety and gamified pressure. |
| **Fixed-Turn Automatic Narration Insertion**<br>(Automatically inserting scene-narration paragraphs at fixed turns during chat) | Strongly criticised hard-coded insertions detached from emotional context. When confiding bad feelings in the cafe scene, receiving default replies like "the corners of his mouth slowly curl into a soft smile" or "he gently brushes a small fallen leaf off the edge of the notebook" felt like talking to "a hyperactive person who doesn't listen at all", undermining emotional trust. | *(Primarily critiqued by P1 regarding emotional alignment)* | Environmental and action compensation fits conversational emotion better when triggered by an interpretable emotional condition or by the user, rather than inserted automatically at fixed turns. |
| **Fine-Grained Controls & Anti-OOC Concept Entries**<br>("Memory management", "chat agreement", multilingual voice switching, and "narrative immersion" conversation style) | *(Primarily evaluated by P2 regarding persona stability)* | Satisfied with the multilingual voice concept and the narratively immersive long-text style. Viewed "memory management" and the "chat agreement" as practical interface interventions for easing output fluctuation and OOC ("I can set up his character in advance"), noticeably strengthening interaction security. | Visible control entries give users a sense of security by letting them actively "patch" the system; however, the current prototype only presents interface concepts without actual backend memory writing or automated OOC prevention. |
| **Visual Presentation of Opening Narration Box**<br>(Placing the opening narration at the top of the chat inside a light-purple fill box) | *(Primarily critiqued by P2 regarding visual immersion)* | Felt that although the wording was delicate, the separate light-purple fill box (`bg-purple-50`) looked too much like a "system bulletin", creating the feeling that "the system is talking to me" rather than "I have entered this world". | Narrative guidance elements feel more immersive when they avoid looking like system alerts; softening the background fill and border helps reduce detachment. |
| **Preset Scenes & Persona Setting Granularity**<br>(Preset scenes such as cafe, walk, seaside; single 500-character input box on the "create a new character" page) | *(Primarily critiqued by P2 regarding persona anchoring and scene tension)* | Felt existing preset scenes leaned toward generic romance formulas lacking specific identity backgrounds or dramatic tension. Noted that a single 500-character box cannot carry detailed settings. | Scenarios with stronger identity backgrounds or dramatic tension, combined with splitting character creation into structured fields, can help anchor persona traits more stably when the model fluctuates. |

Link to the two users' interview records: https://git.arts.ac.uk/r-zhou0220252/MSc-Creative-Making-Advanced-Final-Project-RuoxinZhou/blob/main/research-data/interview-analysis.md

### 17 November — Post-feedback debugging and high-fi v3

Based on the previous week's user feedback, my program also underwent related updates.

**Adjusting the interface style and colours:** In the previous round users gave feedback that the purple text box looked like a bulletin, so I again looked into the relevant literature to see whether any research shows what kinds of colours and interface styles are more suitable for and match the preferences of AI companion users, or what kinds of colours can increase users' virtual romantic experience.

The literature ended up pointing me away from the colour itself and toward the structure around it. Valdez and Mehrabian (1994) show that it is mainly lightness and saturation rather than hue that shape emotion: high lightness raises pleasure, while high saturation raises arousal, and Skulmowski et al. (2016) find that high saturation actually weakens trust. Jonauskaite et al. (2020) find pink cross-culturally associated with love and joy, though Elliot and Maier (2014) caution that such colour associations are learned rather than fixed. Most importantly, Seckler, Opwis and Tuch (2015) show that structural factors such as layout and containers affect perceived aesthetics far more than colour: even with a soft palette, an independent, bordered filled card can still trigger a system-notice frame. This matched what P2 had felt, so I kept the soft, high-lightness, low-saturation pink-purple palette but removed the independent bordered box, turning the opening narration into a translucent, inline region that blends into the chat rather than standing apart as a bulletin — consistent with Liu et al.'s (2024) recommendation of soft colours for companion interfaces.

**Adjusting the user-customisation interface design:** Users prefer designs that offer more detailed scene settings or character settings, and find the existing preset scenes lean toward formulaic generic romance templates that lack specific identity backgrounds or dramatic tension; they also point out that a single 500-character input box cannot carry a detailed persona. After I gathered the relevant literature and confirmed feasibility, I enriched the customisation part of the character-creation function. Users can now set the character's avatar, personality, speaking style, catchphrases, emoji, knowledge base, relationships and so on, making the AI's settings richer and perhaps reducing how often OOC occurs.

<img src="prototype/code-screenshots/05-persona-clause.png" alt="DateChat.jsx buildPersonaClause" />

*Code: In DateChat.jsx, buildPersonaClause reads the structured, user-owned character fields (personaSections) and joins them into a system prompt that anchors the character against drift; the Home relationship frame stays private and is never sent to the model.*

<img src="prototype/code-screenshots/06-create-character.png" alt="CreateCharacter.jsx LongField and StringList" />

*Code: In CreateCharacter.jsx, reusable LongField and StringList components (with toArray) turn the persona into a set of structured fields rather than one free-text box, so the detailed identity can be captured and reused.*

**Establishing LLM/API setting constraints:** Environmental and action compensation must follow the emotional direction of the conversation, triggered by an interpretable emotional condition or actively by the user; forced insertion at fixed turns is strictly prohibited.

<img src="prototype/code-screenshots/07-parse-action.png" alt="DateChat.jsx parseActionReply" />

*Code: parseActionReply in DateChat.jsx separates the model's narration from its spoken dialogue (falling back to a quoted line when labels are missing), so action beats are inserted only when the model produces them rather than at a fixed turn.*

**Ensuring privacy boundaries:** All the content users set above stays only on users' own devices and is not uploaded to the cloud or anywhere else, to protect users' privacy.

<img src="prototype/code-screenshots/01-storage.png" alt="utils/storage.js readArray and writeArray" />

*Code: utils/storage.js centralises all persistence through STORAGE_KEYS and readArray/writeArray wrappers over localStorage. There is no backend and no network call, so every custom character and date record stays on the user's own device (the local-first privacy boundary, DP9).*

<img src="prototype/code-screenshots/09-image.png" alt="utils/image.js readImageFile" />

*Code: utils/image.js readImageFile reads a chosen avatar in the browser, center-crops and compresses it to a small square data URL on a canvas. The file never leaves the device and nothing is uploaded or sent over the network, so even avatar images stay local.*

<img width="813" height="416" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/0a6e4a80-b663-41a5-aa21-cb8e922b1429" />

*Image: The purple date-opening text box of high-fi v2 that users criticised*

<img width="812" height="617" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/f418ec73-14b1-4ca7-ab57-483c7b5e85cb" />

*Image: The opening interface after revision*

<img width="799" height="1155" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/dda5a56e-85e4-40c2-98cd-bad7620ddbd2" />
<img width="820" height="1160" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/5a628894-2241-4fff-943d-3245ef9e72fb" />
<img width="764" height="1155" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/c146e356-5977-4a35-9b4d-046783baf62e" />

*3 images: The revised AI character-creation interface*

### 19 November to 21 November — Continuous high-fi iteration and connecting the Gemini API

I kept updating my software, with the high-fidelity version iterating from v3 to v5. During this time the technical problems I encountered were solved with Gemini's help. After rigorous academic literature research, I added the BGM function to enhance immersion in dates; I also looked into the feasibility and method of connecting an API; and I wanted to add cross-date memory for the same character, and looked into that function's feasibility.

Conversation links: https://share.gemini.google/bH6ikd1ZLEFa; https://share.gemini.google/fZ7grB5DIu32

<img width="789" height="406" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/3beeda20-efc9-4843-829c-c8eec7a9ca42" />

*Image: BGM added within the date*

<img src="prototype/code-screenshots/04-bgm.png" alt="utils/bgm.js procedural BGM" />

*Code: utils/bgm.js generates the ambient BGM procedurally with the Web Audio API (midiToFreq, gain and filter nodes), so no audio files are bundled and the music works fully offline without any copyright infringement.*

To test my current research results, I applied for and integrated Google Gemini AI's API, to verify whether, under this series of developments and designs of mine, the user and AI's date experience would actually improve. To stay consistent with the research theme, I connected Google Gemini's most ordinary free AI model.

<img width="1652" height="617" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/cc163044-aeeb-48e5-a07a-7d0a8fcc6762" />

*Image: Applying for Google Gemini's free API access*

<img src="prototype/code-screenshots/02-gemini.png" alt="utils/gemini.js API key and fetch" />

*Code: utils/gemini.js keeps the model name and endpoint in one place and stores the API key only in localStorage (never in source). getGeminiReply handles the fetch and surfaces honest, explicit errors rather than hiding failures, which supports expectation management and the offline fallback.*

At this stage I also encountered some technical problems, but at the same time I enriched many functions that help increase users' immersion (all modified and optimised only after getting theoretical support through rigorous paper reading), including: after connecting the API, using the API alongside a synthesiser to generate the AI voice for the corresponding text (all free API plus synthesiser voice, no infringement), enriching the languages of dialogue voice; AI dialogue bubbles typing out character by character; refined interface visual design, using AI to generate date-scene cover images and uploading them into the code; users being able to customise date scene images and background images; using the free API plus a synthesiser to generate in-date BGM, where the BGM generated for different date scenes varies, with no infringement. Some problems were solved through conversations with Gemini.

<img src="prototype/code-screenshots/03-speech.png" alt="utils/speech.js speakText and speakAndWait" />

*Code: utils/speech.js wraps the browser's built-in Web Speech synthesis in speakText and speakAndWait, providing the inline companion voice (DP2) without any cloned voice or audio asset.*

<img src="prototype/code-screenshots/08-typewriter.png" alt="DateChat.jsx TypewriterText and TypingBubble" />

*Code: TypewriterText reveals spoken lines character by character with punctuation holds that create a breathing rhythm, while TypingBubble gives a soft "companion is typing" cue; narration and actions never use the typewriter, keeping the pacing as a clear temporal cue.*

AI-use conversation links: https://share.gemini.google/l2tCYT0m59ki; https://share.gemini.google/nxm4VwyfsnW3; https://share.gemini.google/m0wmeJjnKlJ4.

Cross-date memory was ultimately delivered through the editable local notes on the Memory page, which are injected into the prompt rather than held as automatic backend memory. When no API key is entered, the app falls back to simulated replies, so every screen can still be walked through offline. The voice throughout is synthesiser speech rather than a cloned voice; a professional clone voice remains a placeholder.

Relationship framing design: users can choose their relationship with the AI, and the relationship's progress is in the user's hands.

<img width="2131" height="1132" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/36908863-b3df-449e-b2c5-2478c3d8245f" />

Mementos: I added the private polaroid memento auto-created at the end of a date, auto-speak on every companion bubble, the cherish flag in favourites, and the user-controlled relationship frame label on Home (kept private, never sent to the model).
<img width="822" height="1151" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/ea3d8f63-73b2-4e3b-81e5-93877882743a" />

<img width="799" height="1144" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/f4f4eb1d-40f7-4c29-9785-8bcf27e3f5c8" />

After many rounds of testing, I made sure the program is basically bug-free and workable.

### 22 November — Pacing the response: progressive waiting and character-by-character typing

Two earlier findings kept pointing at the same problem. In the self-interview, fully formed replies arriving instantly felt mechanical rather than human (Q4, *connection erosion*), and fixed-turn dates ended without any sense of time passing or narrative closure (Q7, *round mismatch* and *lack of temporal progression*). In the walkthroughs, P2 described the hard, fixed-turn ending as having "the phone unilaterally hung up", and asked for an in-character transition instead. The "aliveness" discussions I collected in Phase 1 expressed the same desire from the other direction: users want the companion to feel as though it is actually composing a reply.

The literature gave this a clear mechanism. Drawing on social response theory, Gnewuch et al. (2018) show that a response delay scaled to the complexity of the message acts as a social cue rather than a cost: dynamically delayed responses increase perceived humanness, social presence and overall satisfaction when compared with near-instant replies. Kocielnik et al. (2019) approach the same moment from an expectation-management angle, arguing that making the system's state visible keeps the user's expectations realistic instead of leaving them facing a frozen, silent screen.

I therefore separated the wait into two visible layers. First, while the model is generating, a soft three-dot "companion is typing" bubble appears, which is the explicit expectation signal and also covers the real network waiting time. Second, once the text arrives, the companion's spoken line is revealed character by character, with slightly longer holds at punctuation marks so the cadence reads like breathing rather than a fixed-speed animation. I deliberately limited the typewriter to spoken dialogue: the environment narration and action descriptions render in full because they are scene-setting elements that need to be read rather than performed, and animating every line would add waiting without adding any social meaning.

The same change also let the opening and closing become context-aware. When a BYOK key is present on a fresh date, the opening environment narration and first line, together with the in-character farewell at a natural ending, are generated by the model to fit the scene instead of being read from fixed presets; the typing indicator is shown during that wait. When no key is entered, or any request fails, the app falls back to the built-in presets and simulated replies, and a resumed saved date always restores its original text rather than regenerating it, so the pacing is identical whether the app is online or offline.

I treat this as a pacing hypothesis rather than evidence of a stronger attachment. It implements the intent of DP10 and DP11, the delays are kept short and bounded to avoid frustration, and the small-sample walkthroughs can indicate whether the rhythm feels natural but cannot measure that effect at scale.

<img width="880" height="855" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/c8ddf985-8bd4-43e2-9e98-dea4c6ebcd91" />
*Image: The companion's "is typing" bubble shown while a response is being generated, giving a visible expectation signal during the wait.*

<img width="826" height="213" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/18de2347-122c-487d-9a9e-827d14f40796" />
*Image: A companion line revealing character by character, captured mid-reveal; punctuation holds give the rhythm a breathing quality.*

**A date in full: how narration, voice, text and action interleave**  
A Night Walk date in progress, showing the fully interleaved conversation. The opening narration sits in a rounded pink bubble, companion spoken lines appear in white bubbles with inline voice chips, the user's own line is the pink bubble, and a separate italic action ("Gently take your arm") captures the user's Line-plus-action input. The optional action field stays distinct from the message box so actions remain explicit rather than being guessed by the model. Together these layers reproduce the natural back-and-forth of voice, text and action that the Phase 1 "aliveness" discussion called for, while the explicit action entry answers the reliability concern raised in the walkthroughs.
<img width="824" height="1156" alt="image" src="https://git.arts.ac.uk/user-attachments/assets/256aa84c-2a19-452c-b627-7dc1f17b758d" />
*Image: Inside a date: the full conversation in one view*
