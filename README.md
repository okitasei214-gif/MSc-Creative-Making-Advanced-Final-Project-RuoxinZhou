# Fictoromantic: Exploring Whether Interface Redesign Can Improve the User Experience of AI Dating Companions without Modifying the Underlying Model

- Weblog: https://git.arts.ac.uk/r-zhou0220252/MSc-Creative-Making-Advanced-Final-Project-RuoxinZhou/blob/main/weblog.md
- Demo video: https://youtu.be/AuHYtA_2v1E?si=4GdtEBVcju0zUFGO  

---

## How to assess / How to run (please read first)

This project is fully local-first and needs no server, network or account to evaluate.

### Option 1 — Open the built single-file prototype (recommended for assessment)

The main deliverable is the single-file build produced by `vite-plugin-singlefile`, committed at **`prototype/Fictoromantic-Prototype.html`** (the identical build output also appears locally at `prototype/app/dist/index.html` after `npm run build`; that folder is gitignored). Simply **double-click `prototype/Fictoromantic-Prototype.html` and it opens in Chrome / Safari**. It requires **no server, no internet connection and no API key**; in the default **simulated mode** you can walk through every screen of the interface.

### Option 2 — Test the live model (optional)

If you would like to test the real language model, you can enter your own Gemini API key on the **API key** page (bring your own key, BYOK). This is entirely optional; the prototype can be assessed in full without a key.

---

## Introduction

The project investigates how the interface and interaction layer of an AI dating companion can respond to the **perceived degradation** of commercial and free-tier models (paywalls, model iteration, out-of-character replies) and how these interventions shape users' **fictoromantic** experiences. It does not attempt to repair the underlying model. Instead, the mobile-first web prototype is treated as a research probe: it rearranges friction at the interface layer and documents which interventions users understand, accept or experience as problematic.

The main research question is:

> How can interface and interaction design for AI dating companions respond to perceived degradation in commercial and free-tier models, and how do these interventions shape users' fictoromantic experiences?

## Related work

The project draws on the CASA paradigm (people treating machines as social actors), research on anthropomorphism and emotional projection, the magic circle and frame-breaking, colour psychology, and human–AI interaction guidelines on error support, user control and expectation management. Existing work largely assumes stable model capability and overlooks perceived model degradation; this study fills this gap by investigating the affordances and limitations of the interface layer under conditions where designers cannot control the model, and analysing how such interface practices shape, rather than enhance, fictoromantic experiences.

## Development process

The work followed a traceable chain: **coded pain point → theoretical construct → design proposition**.

1. **Project framing and ethics approval (June):** defined the scope and completed the UAL ethics pre-check.
2. **Public empirical research and pain-point analysis (July – November):** passive thematic observation and coding of public discussion (140 coded comments) without contacting users or recording usernames.
3. **First-person self-reflection and design propositions (October):** a structured self-interview and the derivation of twelve evidence-labelled design propositions (DP1–DP12).
4. **Low-fidelity build, exploratory walkthroughs and high-fidelity iteration (November):** low-fi versions, two rounds of walkthroughs with the same two participants, and the React/Vite engineering build.

## Final version

The prototype is a mobile-first web application built from bottom tabs and secondary pages: Home presents a qualitative relationship status, Discover browses date scenes, the Date page carries the dialogue, and Records manage paused and completed dates, with separate Memory, Mementos and Settings entries. Customisation is central rather than optional: users can create and design their own AI companions and date scenes — including personality, speaking style, appearance and background — instead of choosing only from built-in presets.

Key interventions include de-quantification (no scores or win-lose conditions), inline voice, editable local memory notes, structured character fields, procedural ambient BGM, a permission-light memento, and user-controlled relationship framing. Replies are paced rather than instant: a three-dot typing indicator buffers each companion line, which is then revealed character by character, while narration and actions appear in full. A date can also be ended naturally — without an API key this uses built-in farewell lines, but with a connected key the model writes a context-aware goodbye that follows the actual development of the date.

These interventions are **hypotheses rather than conclusions**: they show which problems users report and which interventions are worth trying, but they cannot prove objective improvement. The voice is synthesiser speech, and a professional clone voice remains a placeholder.

## Evaluation

Evaluation used two rounds of walkthroughs with the same two participants (P1, P2), whose exact personal details are concealed to protect identity in a two-person sample. De-quantification and inline voice were read as gentle and low-pressure; the save-and-pause mechanism drew two readings (convenient versus "time-management"); automatic action guessing under a low-reliability model raised trust concerns; and fixed-turn endings were criticised as abrupt. The findings show the interface can rearrange friction but cannot repair the model's semantics.

## Reflection

The process repeatedly required distinguishing the researcher role from a product-manager role: the goal is not to fix every reported bug but to trace a closed, evidence-labelled loop from public failures and first-person reflection, through design propositions, to a local-first prototype and examined outcomes.

## Repository structure and running

```
prototype/
  app/                   High-fi source (React + Vite + Tailwind)
  Fictoromantic-Prototype.html  Built single-file prototype (offline, no setup)
research-data/
  forum-post-coding.xlsx   Structured coding workbook (140 comments)
  interview-analysis.md    Anonymised walkthrough analysis
  researcher-self-reflection.md
README.md
weblog.md
```

`prototype/app/dist/` is a local build output (gitignored); `prototype/Fictoromantic-Prototype.html` is the committed copy of the same single file.

### Option 1: Open the built prototype (no install)

Open `prototype/Fictoromantic-Prototype.html` in any modern browser. It is a single self-contained file and works offline.

### Option 2: Run from source

Requirements: Node.js 18 or newer.

```
cd prototype/app
npm install
npm run dev
```

Open the address shown in the terminal (default `http://localhost:5173`). To refresh the ready-to-open file, run `npm run build`; it updates both `prototype/app/dist` and `prototype/Fictoromantic-Prototype.html`.

### Option 3: Connect the live model (optional API key)

The prototype runs fully offline on built-in simulated replies by default. To use the real language model:

1. Obtain a Google Gemini API key from Google AI Studio (https://aistudio.google.com/apikey).
2. Open the prototype, go to the **Settings** tab, and open the **LLM API Key** entry.
3. Paste the key and press **Save**; the Settings row then reads **Connected**. Leave the field empty to stay on simulated replies.
4. Start a date as usual. With a key stored, companion replies, scene openings and farewells are generated by the `gemini-flash-lite-latest` model and sent only to Google's `generativelanguage.googleapis.com` endpoint.
5. The key is kept solely in this browser's `localStorage` (`gemini_api_key`); it is never written into the source code or uploaded anywhere else. Clearing the field returns the app to offline mode.
6. If a request fails or the network is unavailable, the app automatically falls back to the built-in simulated replies, so every screen remains usable without a key.

### Using the prototype

- On the home card, use **Switch** to choose the active companion (the built-in Sora or a character you create).
- Open **Discover** to choose a scene, then chat; narration appears as the conversation develops.
- Inside a date, use the menu to manage memory, read the guidelines, review the conversation, or change the background and BGM.
- Pause to continue later, or end the date naturally. Progress is saved in the browser.
- When the date ends, a cherished photo will appear, featuring a conversation from the date or a sentence written by the AI companion.

## Use of AI tools

### 1. In-Prototype Model Integration

The prototype optionally connects to the Google Gemini API (`gemini-flash-lite-latest`) using a user-supplied API key stored locally in browser `localStorage`. It is used solely to generate live companion replies during testing; when no key is provided or a request fails, the app falls back to built-in simulated replies and runs offline.

### 2. AI-Assisted Prototyping, Exploration and Debugging

Google Gemini was used as a technical and design collaborator during high-fidelity prototyping, feature exploration, and troubleshooting. Conversation logs are shared below for transparency:

- **High-fidelity iterations (v3–v5) and API integration trade-offs:** [Gemini log](https://share.gemini.google/bH6ikd1ZLEFa)
- **Cross-date memory architecture and local prompt injection:** [Gemini log](https://share.gemini.google/fZ7grB5DIu32)
- **Exploring synchronised voice playback alongside text replies:** [Gemini log](https://share.gemini.google/nxm4VwyfsnW3)
- **Debugging Gemini API errors and fallback behaviour:** [Gemini log](https://share.gemini.google/l2tCYT0m59ki)
- **Exploring and generating static scene cover visuals:** [Gemini log](https://share.gemini.google/AaZRuJ3jl5wT)
- **Enhancing immersion with scene-specific Web Audio BGM and typewriter pacing:** [Gemini log](https://share.gemini.google/m0wmeJjnKlJ4)

### 3. Authorship and Academic Integrity Statement

Generative AI tools were also used for React/Vite code scaffolding and English language editing. All research questions, empirical data collection, thematic coding, participant walkthroughs, design decisions, and critical interpretations were conceived, verified, and authored by the researcher.

## References

The list below uses UAL Harvard referencing and matches the thesis. Entries are ordered alphabetically by author.

Amershi, S., Weld, D., Vorvoreanu, M., Fourney, A., Nushi, B., Collisson, P., Suh, J., Iqbal, S., Bennett, P.N., Inkpen, K., Teevan, J., Kikin-Gil, R. and Horvitz, E. (2019) 'Guidelines for human-AI interaction', *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems*, paper no. 3, pp. 1-13. doi:10.1145/3290605.3300233.

Brandtzaeg, P.B., Skjuve, M. and Følstad, A. (2022) 'My AI Friend: How Users of a Social Chatbot Understand Their Human–AI Friendship', *Human Communication Research*, 48(3), pp. 404-429. doi:10.1093/hcr/hqac008.

Brown, E. and Cairns, P. (2004) 'A grounded investigation of game immersion', *CHI '04 Extended Abstracts on Human Factors in Computing Systems*, pp. 1297-1300. doi:10.1145/985921.986048.

Elliot, A.J. and Maier, M.A. (2014) 'Color psychology: effects on perceiving, feeling, and behaving', *Annual Review of Psychology*, 65, pp. 95-120. doi:10.1146/annurev-psych-010213-115035.

Gnewuch, U., Morana, S., Adam, M.T.P. and Maedche, A. (2018) 'Faster is not always better: understanding the effect of dynamic response delays in human-chatbot interaction', *Proceedings of the 26th European Conference on Information Systems (ECIS)*, Portsmouth, UK.

Gray, C.M., Kou, Y., Battles, B., Hoggatt, J. and Toombs, A.L. (2018) 'The dark (patterns) side of UX design', *Proceedings of the 2018 CHI Conference on Human Factors in Computing Systems*, pp. 1-14. doi:10.1145/3173574.3174108.

Jonauskaite, D. et al. (2020) 'Universal patterns in color-emotion associations are further shaped by linguistic and geographic proximity', *Psychological Science*, 31(10), pp. 1245-1260. doi:10.1177/0956797620948810.

Juul, J. (2008) 'The magic circle and the puzzle piece', in *The Philosophy of Computer Games Conference*, Potsdam, Germany.

King, E.X. (2026) 'They Love You — the App Needs You: Reflective Pause and Design Conditions in AI-Mediated Fictoromantic Relationships', master's thesis, University of Lapland, Faculty of Art and Design, spring 2026.

Kocielnik, R., Amershi, S. and Bennett, P.N. (2019) 'Will you accept an imperfect AI? Exploring designs for adjusting end-user expectations of AI systems', *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems*, pp. 1-14. doi:10.1145/3290605.3300641.

Lai, H. and Cheon, E. (2026) 'Fast-food intimacy: how Chinese women navigate Soul's AI boyfriend', *Proceedings of the ACM Designing Interactive Systems Conference (DIS)*, arXiv:2605.08650.

Liu, T., Sun, Y., Wei, Z.-Q. and Lo, T.-Y. (2026) 'Factors influencing single young adults' intentions to accept AI virtual companion apps based on the theory of emotional design', *Frontiers in Psychology*, 17, 1827571. doi:10.3389/fpsyg.2026.1827571.

Liu, Y.-X., Ting, I.-H., Liberona, D. and Hsu, M.-Y. (2024) 'Personalized User Interface Design for Psychological Counseling Chatbots: A Pilot Study', *Proceedings of the 11th Multidisciplinary Social Networks Conference (MISNC 2024)*, Bali, Indonesia. doi:10.1145/3675669.3675683.

Luger, E. and Sellen, A. (2016) 'Like having a really bad PA: the gulf between user expectation and experience of conversational agents', *Proceedings of the 2016 CHI Conference on Human Factors in Computing Systems*, pp. 5286-5297.

Nass, C. and Moon, Y. (2000) 'Machines and mindlessness: social responses to computers', *Journal of Social Issues*, 56(1), pp. 81-103. doi:10.1111/0022-4537.00153.

Pang, C.C., Gao, Y., Wang, X. and Hui, P. (2026) 'The AI Amplifier Effect: Defining Human-AI Intimacy and Romantic Relationships with Conversational AI', arXiv:2603.08084.

Pentina, I., Hancock, T. and Xie, T. (2023) 'Exploring relationship development with social chatbots: a mixed-method study of Replika users', *Computers in Human Behavior*, 140, 107600.

Seckler, M., Opwis, K. and Tuch, A.N. (2015) 'Linking objective design factors with subjective aesthetics: an experimental study on how structure and color of a website affect the facets of users' visual aesthetic perception', *Computers in Human Behavior*, 49, pp. 375-389. doi:10.1016/j.chb.2015.02.056.

Skulmowski, A., Augustin, Y., Pradel, S., Nebel, S., Schneider, S. and Rey, G.D. (2016) 'The negative impact of saturation on website trustworthiness and appeal: a temporal model of aesthetic website perception', *Computers in Human Behavior*, 61, pp. 386-393. doi:10.1016/j.chb.2016.03.054.

Ta, V., Griffith, C., Boatfield, C., Wang, X., Civitello, M., Bader, H., DeCero, E. and Loggarakis, A. (2020) 'User experiences of social support from chatbots: thematic analysis', *Journal of Medical Internet Research*, 22(3), e16235. doi:10.2196/16235.

Tang, Q., Yirmiya, K. and Fonagy, P. (2026) OSF preregistration (no completed results). doi:10.17605/OSF.IO/T463H.

Valdez, P. and Mehrabian, A. (1994) 'Effects of color on emotions', *Journal of Experimental Psychology: General*, 123(4), pp. 394-409. doi:10.1037/0096-3445.123.4.394.

Wheatley Institute (2025) *Counterfeit connections: the rise of AI romance and declining relationship quality in America*, Wheatley Institute, Brigham Young University.

Yuan, K., Wang, T.K., Du, J., Zhang, Y., Pan, Z. and Ma, X. (2026) 'AI Clone Companions and "Dream Girl" Fans: How Idol-Based Agents Reshape Parasocial Relationships Across Real and Virtual Domains', *Proceedings of the 2026 CHI Conference Extended Abstracts*, Barcelona, Spain. doi:10.1145/3772363.3798482.

Zagal, J.P., Björk, S. and Lewis, C. (2013) 'Dark patterns in the design of games', *Proceedings of the Foundations of Digital Games (FDG) Conference*, pp. 39-46.

### Public Xiaohongshu (Rednotes) sources referenced in the weblog

These are the public posts cited as Figures 1–3 in the weblog. They are observational sources rather than academic references.

1. Summary of 102 AI companion apps in 10 categories — https://xhslink.cn/o/6I9q6atBN1H
2. 'BIMOBIMO aliveness' discussion (1,407 likes, 592 saves, 5 comments) — https://www.xiaohongshu.com/discovery/item/695727b0000000001e006684?source=webshare&xhsshare=pc_web&xsec_token=ABob0EVzTVVo7xHfiLu1qit_qMzA6-xKv7gZzDBUyMdMw=&xsec_source=pc_share
3. 'Personal ways to prevent BIMOBIMO from losing its memory' (565 likes, 260 saves, 7 comments) — https://www.xiaohongshu.com/discovery/item/69cc7d17000000001f005aa2?source=webshare&xhsshare=pc_web&xsec_token=ABiVJQVL8J-v0yX0X8IEcRP0JsxyDN4f7gZzDBUyMdMw=&xsec_source=pc_share
