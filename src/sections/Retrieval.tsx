import { motion } from "framer-motion";
import { scrollRevealViewport } from "@/animations/transitions";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";

const STAGES = [
  { label: "Planner queries", detail: "Search terms derived from the research plan" },
  { label: "arXiv", detail: "Preprint metadata" },
  { label: "Semantic Scholar", detail: "Citation + venue metadata" },
  { label: "De-duplication", detail: "Same paper from multiple sources collapsed" },
  { label: "Filtering", detail: "Abstract validation, quality checks" },
  { label: "Ranking", detail: "Relevance, recency, confidence" },
  { label: "Top-K selection", detail: "Only the strongest candidates proceed" },
];

/**
 * Distinct from Memory: this is what happens once memory has already
 * been checked and missed (see Memory section) — retrieval against
 * live external sources, then narrowed down before summarization.
 */
export function Retrieval() {
  return (
    <section id="retrieval" className="container-page py-20 scroll-mt-20">
      <SectionHeader
        eyebrow="Intelligent Retrieval Engine"
        title="Two sources in, one ranked shortlist out."
        subtitle="Retrieval only runs on a memory miss. From there, results are merged, de-duplicated, filtered, and ranked before a single paper reaches the Summarizer."
      />

      <div className="mt-10 overflow-x-auto">
        <div className="flex min-w-max gap-3 pb-4">
          {STAGES.map((stage, i) => (
            <motion.div
              key={stage.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={scrollRevealViewport}
              transition={{ duration: 0.32, delay: i * 0.06 }}
              className="w-44 flex-shrink-0 rounded-md border border-border bg-surface p-3"
            >
              <p className="text-body-sm font-medium text-fg">{stage.label}</p>
              <p className="mt-1 text-caption text-fg-muted">{stage.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Badge tone="signal">Memory-first</Badge>
        <Badge tone="neutral">Multi-source</Badge>
        <Badge tone="neutral">Ranked before summarization</Badge>
      </div>
    </section>
  );
}
