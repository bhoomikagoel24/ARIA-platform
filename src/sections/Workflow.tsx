import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { scrollRevealViewport } from "@/animations/transitions";

const STAGES = [
  { title: "Planning", output: "Structured research plan + search queries" },
  { title: "Retrieval", output: "Raw paper metadata from arXiv / Semantic Scholar" },
  { title: "Filtering", output: "De-duplicated, quality-checked candidates" },
  { title: "Ranking", output: "Papers ordered by relevance, recency, confidence" },
  { title: "Summarization", output: "Structured PaperSummary objects" },
  { title: "Memory Update", output: "Embeddings written to persistent vector store" },
  { title: "Cross-Paper Reasoning", output: "Trends, agreements, contradictions, gaps" },
  { title: "Critique", output: "Grounding + hallucination-risk assessment" },
  { title: "Formatting", output: "Structured report sections" },
  { title: "Report Generation", output: "Final research intelligence report" },
];

export function Workflow() {
  return (
    <section id="workflow" className="container-page py-20 scroll-mt-20">
      <SectionHeader
        eyebrow="End-to-End Workflow"
        title="What happens after a topic is submitted"
        subtitle="Each stage consumes the previous stage's typed output — nothing downstream operates on raw, unvalidated text."
      />

      <div className="mt-10 overflow-x-auto">
        <div className="flex min-w-max gap-4 pb-4">
          {STAGES.map((stage, i) => (
            <motion.div
              key={stage.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={scrollRevealViewport}
              transition={{ duration: 0.36, delay: i * 0.05 }}
              className="w-56 flex-shrink-0 rounded-lg border border-border bg-surface p-4"
            >
              <div className="font-mono text-caption text-fg-muted">{String(i + 1).padStart(2, "0")}</div>
              <div className="mt-2 text-h3 font-semibold text-fg">{stage.title}</div>
              <div className="mt-2 text-body-sm text-fg-secondary">{stage.output}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
