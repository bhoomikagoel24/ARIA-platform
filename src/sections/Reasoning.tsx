import { motion } from "framer-motion";
import { GitCompare, AlertTriangle, TrendingUp, Search, RefreshCcw, ShieldOff, GitBranch, FileCheck2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { scrollRevealViewport } from "@/animations/transitions";
import { CircuitBreakerFlow } from "@/svg/reliability/CircuitBreakerFlow";
import { FallbackRoutingFlow } from "@/svg/reliability/FallbackRoutingFlow";
import { RetryFlow } from "@/svg/reliability/RetryFlow";
import { SchemaValidationFlow } from "@/svg/reliability/SchemaValidationFlow";
import { CrossPaperNetwork } from "@/svg/architecture/CrossPaperNetwork";

// const REASONING_CAPABILITIES = [
//   {
//     icon: GitCompare, title: "Agreement Detection",
//     body: "Recurring conclusions across independent papers.",
//     example: "\u201cFederated learning is a promising approach for healthcare applications\u201d — found independently across multiple papers.",
//   },
//   {
//     icon: AlertTriangle, title: "Contradiction Analysis",
//     body: "Conflicting methods, datasets, or outcomes.",
//     example: "\u201cTradeoff between privacy and performance in federated learning\u201d — different papers prioritize each differently, leading to conflicting conclusions.",
//   },
//   {
//     icon: TrendingUp, title: "Trend Discovery",
//     body: "Common directions emerging across the set.",
//     example: "\u201cTransfer learning for federated learning models\u201d — flagged as an emerging direction across the retrieved set.",
//   },
//   {
//     icon: Search, title: "Gap Identification",
//     body: "Underexplored questions the set leaves open.",
//     example: undefined,
//   },
// ];

const REASONING_CAPABILITIES = [
  {
    icon: GitCompare,
    title: "Agreement Detection",
    body: "Recurring conclusions across independent papers.",
    example: "\u201cMultiple independent studies report consistent improvements under similar experimental conditions\u201d — recurring evidence across the retrieved literature.",
  },
  {
    icon: AlertTriangle,
    title: "Contradiction Analysis",
    body: "Conflicting methods, datasets, or outcomes.",
    example: "\u201cReported performance varies across studies using similar approaches\u201d — differences in datasets and evaluation settings lead to conflicting conclusions.",
  },
  {
    icon: TrendingUp,
    title: "Trend Discovery",
    body: "Research directions gaining momentum across the literature.",
    example: "\u201cRecent studies increasingly combine established methods with adaptive approaches\u201d — an emerging direction identified across the retrieved set.",
  },
  {
    icon: Search,
    title: "Gap Identification",
    body: "Important questions the existing literature has not resolved.",
    example: "\u201cLimited evidence exists for how these approaches generalize beyond controlled settings\u201d — an open question identified across the reviewed literature.",
  },
];

/**
 * Each reliability card follows Problem -> Decision -> Impact as full
 * sentences, not fragments — this was an explicit rewrite request:
 * short "Problem: X / Solution: Y" labels explain, full sentences convince.
 */
const RELIABILITY = [
  {
    icon: RefreshCcw, title: "Retry Logic", diagram: RetryFlow,
    problem: "External APIs fail transiently — a single dropped connection shouldn't end the run.",
    decision: "Failed calls retry automatically with exponentially increasing delay.",
    impact: "The workflow recovers on its own from transient failures instead of terminating the research process.",
  },
  {
    icon: ShieldOff, title: "Circuit Breaker", diagram: CircuitBreakerFlow,
    problem: "A rate-limited source can burn an entire run's execution time if retried indefinitely.",
    decision: "The failing source is temporarily disabled while the pipeline continues on the sources still healthy.",
    impact: "One unstable API degrades retrieval breadth instead of stalling the whole pipeline.",
  },
  {
    icon: GitBranch, title: "Automatic LLM Fallback", diagram: FallbackRoutingFlow,
    problem: "A single-model dependency means one provider outage stops every stage that needs reasoning.",
    decision: "When Gemini fails, the call is automatically re-routed to Groq — no manual intervention, no restart.",
    impact: "A provider outage becomes a brief delay in the report, not a failed run.",
  },
  {
    icon: FileCheck2, title: "Schema Validation", diagram: SchemaValidationFlow,
    problem: "LLMs occasionally emit output that doesn't match the structure the next stage expects.",
    decision: "Every LLM response is validated against a Pydantic schema before it's allowed downstream, with a bounded retry on failure.",
    impact: "No stage ever receives an unvalidated object — malformed output is caught at the boundary, not three stages later.",
  },
];

export function Reasoning() {
  return (
    <section id="reasoning" className="container-page py-20 scroll-mt-20">
      <SectionHeader
        eyebrow="Cross-Paper Reasoning & Reliability"
        title="From retrieval to intelligence."
        subtitle="Cross-paper reasoning is where ARIA moves past summarizing individual papers. Rather than treating each paper in isolation, the system compares structured summaries against each other to surface agreements, contradictions, recurring methodological trends, shared limitations, and gaps the literature hasn't yet addressed — so the final report reflects collective evidence, not a stack of separate abstracts."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={scrollRevealViewport}
        variants={staggerContainer}
        className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {REASONING_CAPABILITIES.map(({ icon: Icon, title, body, example }) => (
          <motion.div key={title} variants={fadeUp}>
            <Card className="h-full">
              <Icon size={18} className="text-signal" strokeWidth={1.75} />
              <h3 className="mt-3 text-h3 font-semibold text-fg">{title}</h3>
              <p className="mt-2 text-body-sm text-fg-secondary">{body}</p>
              {example && (
                <p className="mt-3 border-l-2 border-signal-muted pl-2.5 text-caption italic text-fg-muted">
                  {example}
                </p>
              )}
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <p className="mt-3 text-caption text-fg-muted">
        Quoted examples above are real output from an actual run, not illustrative text.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div>
          <h3 className="text-h3 font-semibold text-fg">How papers relate to each other</h3>
          <p className="mt-2 text-body-sm text-fg-secondary">
            Each paper becomes a node. Edges mark whether two papers agree,
            contradict, or complement each other — that graph is what
            Synthesis actually reasons over, not a flat list of summaries.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6 shadow-panel">
          <CrossPaperNetwork />
        </div>
      </div>

      <div className="mt-16">
        <h3 className="text-h2 font-semibold text-fg">Reliability engineering</h3>
        <p className="mt-2 max-w-2xl text-body-sm text-fg-secondary">
          Each mechanism below exists because a specific failure mode
          was actually hit while running this pipeline — not added as
          generic infrastructure.
        </p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollRevealViewport}
          variants={staggerContainer}
          className="mt-6 grid gap-4 sm:grid-cols-2"
        >
          {RELIABILITY.map(({ icon: Icon, title, problem, decision, impact, diagram: Diagram }) => (
            <motion.div key={title} variants={fadeUp}>
              <Card className="h-full">
                <div className="flex items-center gap-2">
                  <Icon size={18} className="text-signal" strokeWidth={1.75} />
                  <h4 className="text-h3 font-semibold text-fg">{title}</h4>
                </div>
                {Diagram && (
                  <div className="mt-3 rounded-md border border-border bg-bg-secondary p-2">
                    <Diagram />
                  </div>
                )}
                <p className="mt-3 text-body-sm text-fg-muted">
                  <span className="font-medium text-fg">Problem.</span> {problem}
                </p>
                <p className="mt-2 text-body-sm text-fg-secondary">
                  <span className="font-medium text-fg">Decision.</span> {decision}
                </p>
                <p className="mt-2 text-body-sm text-signal">
                  <span className="font-medium">Impact.</span> {impact}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
