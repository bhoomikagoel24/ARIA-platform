import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { scrollRevealViewport } from "@/animations/transitions";

const DECISIONS = [
  {
    tech: "LangGraph",
    problem: "Sequential scripts become unmaintainable as pipeline stages grow.",
    decision: "State-based workflow engine with conditional routing.",
    tradeoff: "More implementation complexity than a linear script.",
  },
  {
    tech: "ChromaDB",
    problem: "Repeated retrieval wastes API calls and adds latency.",
    decision: "Persistent vector memory for knowledge reuse.",
    tradeoff: "Ongoing storage and index management.",
  },
  {
    tech: "Sentence Transformers",
    problem: "Keyword matching misses semantically similar queries.",
    decision: "Embedding-based similarity search.",
    tradeoff: "Embedding computation adds latency per write.",
  },
  {
    tech: "Pydantic Schemas",
    problem: "LLM output is occasionally malformed or inconsistent.",
    decision: "Typed, validated structured outputs at every stage boundary.",
    tradeoff: "Stricter prompts required to hit the schema reliably.",
  },
  {
    tech: "Retry + Exponential Backoff",
    problem: "External APIs fail transiently — a single failed call shouldn't end the run.",
    decision: "Bounded retry with exponentially increasing delay before surfacing an error.",
    tradeoff: "Adds latency to the failure path specifically, in exchange for not failing at all on transient errors.",
  },
  {
    tech: "Circuit Breaker",
    problem: "A rate-limited source can waste an entire run's execution time if retried indefinitely.",
    decision: "Temporarily disable a failing source and continue with the sources still healthy.",
    tradeoff: "A source under a broken circuit contributes nothing to that run, even once it recovers mid-execution.",
  },
  {
    tech: "Automatic LLM Fallback",
    problem: "A single-provider dependency means one outage stops the whole pipeline.",
    decision: "Gemini 2.5 Flash as primary, automatic routing to Groq Llama 3.3 70B on failure.",
    tradeoff: "Output style can vary slightly between the two models.",
  },
  {
    tech: "Docker Deployment",
    problem: "A multi-service app (API + UI) needs consistent startup ordering and isolated environments.",
    decision: "Separate containers per service, orchestrated with Compose, gated by health checks.",
    tradeoff: "More operational surface area than running both processes directly on one machine.",
  },
];

const CHALLENGES = [
  {
    title: "External API rate limits",
    rootCause: "Semantic Scholar enforces request limits that a research burst can hit quickly.",
    solution: "Retry with exponential backoff, circuit breaker to isolate the failing source, cached results for repeat queries.",
    impact: "Pipeline keeps running on remaining sources instead of failing outright.",
  },
  {
    title: "Repeated summarization of the same papers",
    rootCause: "Overlapping research topics kept re-summarizing identical papers from scratch.",
    solution: "Hash-based cache keyed on paper identity; memory reuse across sessions.",
    impact: "Lower latency and lower LLM cost on any topic with prior overlap.",
  },
  {
    title: "Malformed LLM JSON output",
    rootCause: "LLMs occasionally return output that doesn't match the expected schema.",
    solution: "Pydantic schema validation with a bounded retry before failing the stage.",
    impact: "Downstream stages never receive an unvalidated object.",
  },
  {
    title: "Redundant retrieval across similar topics",
    rootCause: "Two differently-worded topics can be the same underlying research question.",
    solution: "Embedding similarity search against memory before triggering external retrieval.",
    impact: "Adaptive retrieval — external calls only happen for genuinely new information.",
  },
  {
    title: "Growing pipeline complexity",
    rootCause: "Adding stages to a linear script made execution harder to reason about and test.",
    solution: "Migrated to a StateGraph with typed state and independently testable nodes.",
    impact: "Each stage can be modified or replaced without touching the others.",
  },
];

/**
 * Framing per the latest review: this section exists to answer
 * "why should I trust this implementation," not just to list tech.
 */
export function EngineeringExcellence() {
  return (
    <section id="implementation" className="bg-bg-secondary py-20 scroll-mt-20">
      <div className="container-page">
        <SectionHeader
          eyebrow="Engineering Excellence"
          title="Every technology choice traces back to a specific constraint."
          subtitle="None of these were adopted because they're popular — each solves a problem the previous approach hit, and each came with a real trade-off, not just a benefit."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollRevealViewport}
          variants={staggerContainer}
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {DECISIONS.map((d) => (
            <motion.div key={d.tech} variants={fadeUp}>
              <Card className="h-full bg-surface">
                <h3 className="text-h3 font-semibold text-fg">{d.tech}</h3>
                <p className="mt-3 text-body-sm text-fg-muted">Problem: {d.problem}</p>
                <p className="mt-1 text-body-sm text-fg-secondary">Decision: {d.decision}</p>
                <p className="mt-1 text-body-sm text-warning">Trade-off: {d.tradeoff}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16">
          <h3 className="text-h2 font-semibold text-fg">Engineering challenges</h3>
          <p className="mt-2 max-w-2xl text-body-sm text-fg-secondary">
            Real failure modes encountered while building the pipeline, and what fixed them.
          </p>
          <div className="mt-6">
            <Accordion>
              {CHALLENGES.map((c) => (
                <AccordionItem key={c.title} value={c.title} trigger={c.title}>
                  <p className="mt-1"><span className="text-fg-muted">Root cause:</span> {c.rootCause}</p>
                  <p className="mt-1"><span className="text-fg-muted">Solution:</span> {c.solution}</p>
                  <p className="mt-1"><span className="text-fg-muted">Impact:</span> {c.impact}</p>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
