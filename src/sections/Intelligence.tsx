import { motion } from "framer-motion";
import { Compass, Search, FileText, Sparkles, ShieldCheck, LayoutTemplate } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { scrollRevealViewport } from "@/animations/transitions";

const AGENTS = [
  {
    icon: Compass,
    name: "Planner",
    purpose: "Decomposes a topic into sub-questions and search queries before anything is retrieved — so retrieval starts targeted instead of broad.",
    io: "Topic → ResearchPlan",
  },
  {
    icon: Search,
    name: "Research",
    purpose: "Checks memory first, and only queries arXiv and Semantic Scholar for whatever memory doesn't already cover.",
    io: "ResearchPlan → Retrieved Papers",
  },
  {
    icon: FileText,
    name: "Summarizer",
    purpose: "Converts each paper into a structured summary — problem, method, findings, limitations — so Synthesis has something comparable to reason over, not raw text to re-read.",
    io: "Papers → PaperSummary[]",
  },
  {
    icon: Sparkles,
    name: "Synthesis",
    purpose: "Reasons across every summary at once to find trends, agreement, contradiction, and gaps no single paper would reveal on its own.",
    io: "PaperSummary[] → SynthesisOutput",
  },
  {
    icon: ShieldCheck,
    name: "Critic",
    purpose: "Scores grounding and hallucination risk before the report ships, and can send weak output back to Synthesis instead of letting it through.",
    io: "SynthesisOutput → CritiqueOutput",
  },
  {
    icon: LayoutTemplate,
    name: "Formatter",
    purpose: "Only runs once the Critic stops requesting revisions — assembles the approved output into the final report structure.",
    io: "CritiqueOutput → Final Report",
  },
];

export function Intelligence() {
  return (
    <section id="intelligence" className="container-page py-20 scroll-mt-20">
      <SectionHeader
        eyebrow="Multi-Agent Intelligence"
        title="Six specialized agents, one shared state."
        subtitle="Each agent has exactly one responsibility. None of them call an LLM to decide what another agent should have done."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={scrollRevealViewport}
        variants={staggerContainer}
        className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {AGENTS.map(({ icon: Icon, name, purpose, io }) => (
          <motion.div key={name} variants={fadeUp}>
            <Card className="h-full">
              <div className="flex items-center gap-2">
                <Icon size={18} className="text-signal" strokeWidth={1.75} />
                <h3 className="text-h3 font-semibold text-fg">{name}</h3>
              </div>
              <p className="mt-3 text-body-sm text-fg-secondary">{purpose}</p>
              <Badge tone="neutral" className="mt-4">
                {io}
              </Badge>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
