# ARIA Website — Full Engineering Review
Reviewed as: Staff SWE (OpenAI-caliber bar) · Research Scientist · Senior Product Designer · Technical Writer · Engineering Manager
Evaluated for: GitHub visitors, Recruiters, Senior SWEs, AI Researchers, PhD faculty, Conference reviewers

No code changed in this pass — review only, per instruction.

---

## 0. Site-Wide Scores (before section detail)

| Dimension | Score | Why |
|---|---|---|
| Technical Accuracy | 8/10 | Every claim traces to something actually built. No fabricated metrics, no fake screenshots, disclaimers where output isn't real (Performance Dashboard, Demo). |
| Engineering Communication | 7/10 | Architecture and Implementation sections communicate real trade-offs well. Several other sections (Workflow, Retrieval) restate the same "row of boxes" pattern without adding new information. |
| Research Presentation | 6.5/10 | Cross-paper network diagram is genuinely good research communication. Most other sections read as product/engineering, not research — fine for the SWE audience, weaker for PhD/conference reviewers. |
| Information Hierarchy | 6/10 | Two sections (Reasoning, Implementation) are doing 3-4 sub-jobs each with no internal wayfinding — real content is at risk of never being scrolled to. |
| Visual Hierarchy | 6.5/10 | Architecture is the strongest visual moment on the site. Several sections (Workflow, Retrieval, Highlights) look visually interchangeable. |
| Professionalism | 7.5/10 | Consistent honesty about limitations (Demo's abstract-only note, Dashboard's "not live" disclaimer) reads as unusually mature for this category of project. |
| Credibility | 7/10 | Architecture's live simulator + LangGraph branch diagram is the single biggest credibility asset. Developer section (100% placeholder) and dead "View Source"/GitHub links are the single biggest credibility liabilities. |

**Missing Engineering Signals (real capabilities, currently invisible to a reader):**
- Memory-first / adaptive retrieval is a headline capability (Module 3B) but isn't hinted at anywhere in the Intelligence agent cards — only visible if you separately visit Memory.
- The Critic → Synthesis refinement loop is a real, working conditional edge, but only shown inside Architecture's LangGraph diagram. A reader who lands on Reasoning directly (e.g., via a shared anchor link) never sees it.
- Retry/backoff logic on the Research agent is mentioned only in a click-to-expand tooltip — invisible unless you interact with the diagram.

**Suggested Improvements, by impact:**
- **High:** Fix the dead "View Source"/GitHub links (Footer, Hero, Demo) — for the Recruiter/GitHub-visitor persona this is checked almost immediately. Fill in the Developer section's real name/links.
- **High:** Add internal wayfinding (sub-headers, maybe a mini-nav) inside Reasoning and Implementation — both are too long and too flat right now.
- **Medium:** Differentiate Workflow/Retrieval visually from each other and from Architecture — three sections currently share the same "horizontal row of boxes" grammar.
- **Medium:** Surface the memory-first behavior directly on the Research agent card in Intelligence.
- **Low:** Give Highlights a one-line framing sentence so it doesn't read as decorative filler.

---

## 1. Overview (Hero + Problem + Why ARIA)

**Strengths:** States identity in one line; Problem section is framed as an engineering gap, not academic prose; Why ARIA's four pillars map directly onto sections built later, so the reader's mental model is set up correctly before Architecture arrives.

**Weaknesses:** No named tech badges (Gemini, Groq, ChromaDB) despite Module 2 explicitly asking for them — a technical visitor doesn't learn the actual stack until deep in Implementation. Background is functionally flat (dot-grid only) versus the "alive" ambition in the original spec. Hero metrics ("06 Agents," "10 Stages") have no visible link to where they're substantiated — a skeptical engineer may read them as marketing numbers on first glance.

**Engineering score:** 7.5 | **Research communication:** 6 | **UI:** 6.5

**Keep:** The one-line identity statement, the Problem framing, the pillar structure.
**Remove:** Nothing structurally.
**Add:** Tech badges row; a subtle "↓ see how" affordance linking metrics to Architecture.
**Revised Hero subtitle (example):** *"A multi-agent research pipeline — plans, retrieves, synthesizes, and critiques its own output before returning a structured report."* (More concrete verb chain than current copy; still one sentence.)
**UI improvement:** Move "View Source" to point at a real repo URL immediately — currently `href="#"`.
**Reasoning:** Metrics and a dead CTA sitting side-by-side is the fastest way to lose a Staff Engineer's trust in the first 10 seconds.

---

## 2. Architecture (interactive diagram + live simulator + LangGraph branch)

**Strengths:** The strongest section on the site. Click/hover on real node data (not decorative), a working execution simulator with live status colors, and a genuine conditional-routing diagram (Critic → Synthesis loop) — this is what proves orchestration logic exists rather than being claimed.

**Weaknesses:** No static, low-effort "executive" image exists before the interactive diagram — a GitHub-visitor/recruiter persona wants a 3-second mental model, not an interactive diagram to parse immediately. This is exactly the gap your uploaded **Architecture Preview** image should fill. Also: the Pipeline diagram and the LangGraph diagram use near-identical visual language (boxes, mono labels) — a first-time visitor may not register that the second diagram shows something structurally different (branching) rather than "the same thing again."

**Engineering score:** 9 | **Research communication:** 7 | **UI:** 7.5

**Keep:** Live simulator, node inspector, LangGraph branch diagram — do not touch these.
**Remove:** Nothing.
**Add:** The Architecture Preview image, placed *above* the interactive diagram, captioned as the executive overview — exactly as you specified. Keep the interactive diagram as the "go deeper" layer directly below it.
**UI improvement:** Give the LangGraph diagram a visually distinct treatment (e.g., rounded vs. sharp corners, or a different accent) so it doesn't read as a repeat of the pipeline diagram.
**Reasoning:** Serves both audiences explicitly named in your brief — recruiters get the static preview, engineers get the live one, in the same scroll position instead of forcing one persona through the other's content.

**On synchronization:** I can only recommend this in general terms without the Detailed Engineering Architecture file — verify the preview's stage count/names match the actual 11-stage pipeline (Planner → Research → Retrieval → Filtering → Ranking → Summarizer → Memory → Synthesis → Critic → Formatter → Report) and doesn't depict anything not yet implemented.

---

## 3. Workflow

**Strengths:** Each stage names its literal typed output (`ResearchPlan`, `PaperSummary[]`, etc.) — a real "typed data flowing through stages" signal, not just marketing language.

**Weaknesses:** Visually the plainest section on the site — a static row of cards with no connecting flow lines, right after Architecture already animated a very similar sequence. A Staff Engineer or PhD reviewer is likely to ask "why are there two representations of the same ~10-11 stages?"

**Engineering score:** 7 | **Research communication:** 5 | **UI:** 5

**Keep:** The per-stage typed-output labels — genuinely useful detail.
**Remove:** Consider merging into Architecture as a "data contract" toggle/tab rather than a fully separate section, OR keep separate but make the distinction explicit.
**Add:** One sentence clarifying the difference in purpose: *"Architecture shows control flow. This shows the data contract between stages."*
**UI improvement:** Add connecting arrows matching Architecture's visual grammar so it doesn't look like an unrelated, flatter component.
**Reasoning:** Redundancy without explanation reads as filler; redundancy with explanation reads as intentional depth.

---

## 4. Intelligence (Agent cards)

**Strengths:** Six cards, each with a real purpose + I/O type signature — the clearest single-responsibility-principle demonstration on the site.

**Weaknesses:** Flat grid implies strict linear execution; doesn't hint that Critic can loop back, even though that's shown elsewhere. Research agent's card doesn't mention memory-first behavior at all — a headline capability from Module 3B is invisible here.

**Engineering score:** 8 | **Research communication:** 6.5 | **UI:** 6.5

**Keep:** The purpose + I/O format for every card.
**Add:** A one-line memory-first note on the Research card: *"Checks semantic memory before querying external sources."* Add a small loop icon/badge on the Critic card referencing the refinement loop.
**Reasoning:** These are two real capabilities already built and already shown elsewhere — the fix is cross-referencing, not new engineering.

---

## 5. Retrieval

**Strengths:** Correctly distinct in purpose from Memory (external retrieval vs. cache reuse); real 7-stage strip.

**Weaknesses:** Uses the same "horizontal row of small cards" grammar as Workflow — three sections (Workflow, Retrieval, and Architecture's own timeline) now share a visual pattern that starts to blur together rather than feel deliberately varied.

**Engineering score:** 7.5 | **Research communication:** 6 | **UI:** 5.5

**Add:** A one-line cross-reference: *"Runs only after a memory miss — see Memory."*
**UI improvement:** Differentiate this section's visual grammar from Workflow's (e.g., a source-convergence diagram instead of another horizontal strip).

---

## 6. Memory

**Strengths:** The MemoryFlow diagram is a real decision branch (hit/miss + write-back loop) — conceptually correct and immediately recognizable to anyone who's built vector-memory systems.

**Weaknesses:** Diagram text is dense for a 3-box branch — legibility at typical viewport width is worth double-checking (I can't verify pixel rendering without a browser; flagging as open, not confirmed). Diagram only shows a binary hit/miss, but adaptive retrieval (per spec) also handles partial hits.

**Engineering score:** 8 | **Research communication:** 7 | **UI:** 7

**Add:** A third branch or annotation for partial-hit behavior, if that's actually implemented — only add if true.

---

## 7. Reasoning (Cross-Paper Intelligence + Reliability Engineering)

**Strengths:** The cross-paper network diagram (papers as nodes, agreement/contradiction edges converging into Synthesis) is the single best research-communication visual on the site — this is exactly the mental model a PhD/conference reviewer wants to see, since it shows relational reasoning, not independent per-paper summarization. All four reliability diagrams are now real and individually correct.

**Weaknesses:** This section does two full jobs (reasoning + reliability) stacked with only a plain `<h3>` between them — it's the longest section on the page, and a fast-scrolling recruiter is likely to bounce before reaching Schema Validation or Circuit Breaker, both genuinely strong content. The critic feedback loop — explicitly called out in Module 3C — has no diagram of its own here; it only exists inside Architecture's LangGraph diagram, invisible to a reader who lands on Reasoning directly.

**Engineering score:** 9 | **Research communication:** 8.5 | **UI:** 6.5

**Add:** A visual break (divider, or promote "Reliability Engineering" to its own sub-anchor) between the two halves. Consider a small critic-loop diagram here too, or an explicit link: *"See the routing logic in Architecture."*
**Reasoning:** Strong content that isn't reached is functionally the same as content that doesn't exist.

---

## 8. Implementation (Decisions + Challenges + Layered Stack + Code Dependency Graph)

**Strengths:** The Problem → Decision → Trade-off card format is the single most convincing engineering communication on the site for the Staff Engineer/EM personas — trade-offs are stated honestly (LangGraph's added complexity, ChromaDB's storage overhead), which reads as mature rather than promotional. The Engineering Challenges accordion (5 real challenge→cause→solution→impact entries) is exactly what a technical interviewer would want to probe. The dependency graph correctly identifies Agents as the central coupling point.

**Weaknesses:** Same problem as Reasoning, worse: this section stacks *four* distinct jobs vertically with only `<h3>` breaks, and it's arguably the most important section for the exact personas named in your brief. The dependency graph shows module relationships but not where the shared state object (`ResearchState`) actually flows — a Staff Engineer would likely ask that question and the current graph doesn't answer it.

**Engineering score:** 9 | **Research communication:** 7 | **UI:** 6

**Add:** Internal wayfinding — either a sub-nav, sticky mini-TOC, or visually distinct section breaks for Decisions / Challenges / Stack / Code Architecture. Consider annotating the dependency graph with where state flows, if that's accurate to the real implementation.
**Reasoning:** This section is currently your best evidence for the Staff Engineer audience and the easiest one to under-deliver by burying it.

---

## 9. Performance Dashboard

**Strengths:** The "illustrative values — not output from a live run" disclaimer is the single strongest credibility move on the entire site. Most comparable projects either fabricate metrics or omit them entirely; naming the schema without faking numbers will read as unusually trustworthy to a skeptical Staff Engineer or conference reviewer.

**Weaknesses:** Precisely because it's disclaimed as non-live, it risks being skimmed past without the disclaimer even registering — a fast reader might mistake the bars for real results (the exact truthfulness risk this project has otherwise guarded against), or dismiss the section as filler once they do read it. The lazy-loading engineering work behind it (keeping Recharts out of the main bundle) is real, but completely invisible to a reader — effort with no visible return.

**Engineering score:** 7 (accurate as documentation, weak as a "dashboard") | **Research communication:** 6 | **UI:** 6.5

**Add:** A one-line pointer to where in the codebase `CritiqueOutput` is actually produced, so the section connects to something concrete rather than floating as an abstract example.

---

## 10. Highlights

**Strengths:** Doesn't introduce new unsupported claims — correctly restates only what's already been demonstrated.

**Weaknesses:** No framing sentence — reads as a decorative badge row dropped between two unrelated sections. Currently the single section on the site that could be deleted with zero information loss.

**Engineering score:** 8 (nothing wrong) | **Research communication:** 4 | **UI:** 6

**Add:** A one-line header: *"What this adds up to."* If that one line doesn't make it earn its place, cut it.

---

## 11. Demo

**Strengths:** Uses honest labeled placeholders instead of fabricated screenshots. The abstract-only-synthesis disclosure is genuinely rare and valuable — it demonstrates the author understands the system's current limitations rather than overselling, which is exactly what an OpenAI/Anthropic engineer reviewing a portfolio project would respect.

**Weaknesses:** As a "demo" it currently demonstrates nothing interactive — two static placeholder frames, positioned right before GitHub/Developer. The contrast with Architecture's real live simulator is itself noticeable: a careful reviewer will register that the team can clearly build interactivity, just didn't here.

**Engineering score:** 7 (accurate about its own limits) | **Research communication:** 5 | **UI:** 5

**Add:** If a real hosted demo or walkthrough video exists, link it here — that would do more for credibility than any further diagram work.

---

## 12. Developer

**Strengths:** Correctly minimal — doesn't compete with the project for attention. Honest placeholder rather than a fabricated persona.

**Weaknesses:** 100% placeholder content right now (`[ your name ]`, dead links). For the Recruiter/GitHub-visitor personas explicitly named in your brief, "who built this" is one of the first things checked — this is the one section that would look obviously unfinished if shipped today.

**This is the only item on this entire review that isn't a design or engineering fix — it's information only you can supply.**

---

## Overall Website Review

**Would this appear professional to OpenAI engineers, Anthropic researchers, LangChain maintainers, Stripe engineering, Vercel engineering, PhD reviewers?**

**Close, but not yet — and here's precisely what's stopping it, not a vague "needs polish":**

1. **Dead links** (GitHub/Source CTAs, Developer section) are the single fastest credibility break for the Recruiter/GitHub-visitor personas — this is checked in the first 30 seconds, before anything else on this list matters.
2. **Two sections (Reasoning, Implementation) each carry 3-4 sub-jobs with no internal wayfinding** — your strongest engineering content (trade-offs, challenges, dependency graph) is at real risk of never being scrolled to by a time-pressed Staff Engineer.
3. **Three sections share nearly identical visual grammar** (Workflow, Retrieval, and to a lesser extent Architecture's timeline) — a Senior Product Designer reviewer would flag this as insufficient visual differentiation for a site this content-rich.
4. **No executive-level architecture image exists yet** — the interactive diagram is excellent for engineers but asks too much of a recruiter/GitHub-visitor in the first few seconds. This is precisely what your Architecture Preview image should fix.

None of these are "add more content" problems — they're organization, linking, and one missing visual asset. That's a meaningfully smaller gap than where this project started.

---

## Prioritized Implementation Roadmap

**Priority 1 (credibility-breaking, fix first):**
- Wire real GitHub/Source links everywhere they currently point to `#`
- Fill in the Developer section with real name/links
- Place the Architecture Preview image above the interactive diagram in Architecture, captioned as the executive overview

**Priority 2 (content organization — nothing new to build, just structure):**
- Add internal wayfinding to Reasoning and Implementation (sub-headers or a mini-TOC)
- Add the one-line cross-references identified above (Research↔Memory, Retrieval↔Memory, Reasoning↔Architecture's loop)
- Differentiate Workflow/Retrieval's visual grammar from each other

**Priority 3 (polish, once 1-2 are done):**
- Add a framing line to Highlights or consider cutting it
- Add tech badges to Hero
- Resolve the two conflicts flagged at the top of this review (reading-flow ordering, Future Work vs. Module 0's ban) before touching Home.tsx's section order
