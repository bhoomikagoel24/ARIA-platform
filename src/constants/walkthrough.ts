import queryScreenshot from "@/assets/images/walkthrough/step-01-query.webp";
import plannerScreenshot from "@/assets/images/walkthrough/step-02-planner.webp";
import researchScreenshot from "@/assets/images/walkthrough/step-03-research.webp";
import filteringScreenshot from "@/assets/images/walkthrough/step-04-filtering.webp";
import summariesScreenshot from "@/assets/images/walkthrough/step-05-summaries.webp";
import synthesisScreenshot from "@/assets/images/walkthrough/step-06-synthesis.webp";
import criticScreenshot from "@/assets/images/walkthrough/step-07-critic.webp";
import reportScreenshot from "@/assets/images/walkthrough/step-08-report.webp";

export interface WalkthroughStep {
  id: string;
  stepNumber: number;
  title: string;
  sentence: string;
  input: string;
  output: string;
  purpose: string;
  screenshot: string;
  /** Shown under the screenshot when it needs honest context — e.g.
   * a crop taken from the completed-run screen rather than a live
   * in-progress view of that specific stage. */
  screenshotNote?: string;
}

export const WALKTHROUGH_STEPS: WalkthroughStep[] = [
  {
    id: "query",
    stepNumber: 1,
    title: "User enters a research topic",
    sentence: "The walkthrough starts with one real question, typed as free text — no structured form, no dropdowns.",
    input: "Free-text research topic",
    output: "Raw query string",
    purpose: "Everything downstream exists to turn this one sentence into a structured report.",
    screenshot: queryScreenshot,
  },
  {
    id: "planner",
    stepNumber: 2,
    title: "Planner Agent",
    sentence: "The topic is decomposed into concrete research questions and search queries before anything is retrieved.",
    input: "Raw query string",
    output: "ResearchPlan — sub-questions + search queries",
    purpose: "Retrieval starts targeted instead of broad, because the search strategy already exists.",
    screenshot: plannerScreenshot,
  },
  {
    id: "research",
    stepNumber: 3,
    title: "Research Agent",
    sentence: "The plan's queries run against arXiv and Semantic Scholar — after memory is checked first for anything already covered.",
    input: "ResearchPlan",
    output: "Raw paper metadata from both sources",
    purpose: "Two independent sources reduce the chance of missing directly relevant work.",
    screenshot: researchScreenshot,
    screenshotNote: "Retrieved Papers panel from a completed run — not a live in-progress capture of this exact stage.",
  },
  {
    id: "filtering",
    stepNumber: 4,
    title: "Filtering",
    sentence: "Duplicates are removed, low-quality candidates are dropped, and what's left is ranked by relevance, recency, and confidence.",
    input: "Raw paper metadata",
    output: "Ranked, de-duplicated paper set",
    purpose: "Cheap filtering happens before the expensive summarization step, not after.",
    screenshot: filteringScreenshot,
    screenshotNote: "The relevance/quality metrics this stage produces, from a completed run's summary — not a live in-progress capture.",
  },
  {
    id: "summaries",
    stepNumber: 5,
    title: "Summaries",
    sentence: "Each remaining paper is converted into a structured extraction — problem, method, findings, limitations — not a free-text blurb.",
    input: "Ranked paper set",
    output: "PaperSummary[] — structured per paper",
    purpose: "Structured summaries are what make cross-paper comparison possible in the next step.",
    screenshot: summariesScreenshot,
  },
  {
    id: "synthesis",
    stepNumber: 6,
    title: "Cross-paper Synthesis",
    sentence: "Every summary is reasoned over together to find trends, agreements, contradictions, and gaps no single paper reveals alone.",
    input: "PaperSummary[]",
    output: "SynthesisOutput — trends, agreements, contradictions, gaps",
    purpose: "This is where the system moves from summarizing papers to reasoning across them.",
    screenshot: synthesisScreenshot,
  },
  {
    id: "critic",
    stepNumber: 7,
    title: "Critic",
    sentence: "The synthesis is scored for grounding and hallucination risk before it's allowed to become a report.",
    input: "SynthesisOutput",
    output: "CritiqueOutput — grounding, confidence, hallucination risk",
    purpose: "Weak synthesis gets sent back for another pass instead of shipping as-is.",
    screenshot: criticScreenshot,
  },
  {
    id: "report",
    stepNumber: 8,
    title: "Final Report",
    sentence: "Once the Critic stops requesting revisions, the approved output is assembled into the final structured, cited report.",
    input: "CritiqueOutput",
    output: "Structured, cited research report",
    purpose: "Everything upstream exists to make this object trustworthy, not just present.",
    screenshot: reportScreenshot,
  },
];

/**
 * All 8 steps now have a real screenshot. Two (Research, Filtering)
 * are honest crops taken from the same completed-run screen rather
 * than a distinct live capture of that exact moment — screenshotNote
 * says so directly under each, rather than letting them pass as
 * something they're not.
 */
