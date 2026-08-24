import { motion } from "framer-motion";
import { Brain, Database, Workflow, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { scrollRevealViewport } from "@/animations/transitions";

const PILLARS = [
  {
    icon: Workflow,
    title: "Autonomous Planning",
    body: "A dedicated planning stage decomposes the topic into sub-questions and search strategies before any retrieval happens — so the system searches for the right things once, instead of iterating toward relevance after the fact.",
  },
  {
    icon: Database,
    title: "Persistent Semantic Memory",
    body: "Research plans, retrieved papers, and summaries are embedded and stored, so a related question next week reuses what was already learned instead of re-deriving it from zero.",
  },
  {
    icon: Brain,
    title: "Cross-Paper Reasoning",
    body: "Synthesis operates across structured summaries, not raw abstracts — the difference between reading fifty papers and actually knowing where they agree, contradict, or leave a gap unaddressed.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability Engineering",
    body: "Retry logic, circuit breaking, fallback model routing, and schema validation mean a single failed API call degrades one stage's output, not the entire run.",
  },
];

export function WhyAria() {
  return (
    <section className="bg-bg-secondary py-20">
      <div className="container-page">
        <SectionHeader
          eyebrow="Why ARIA"
          title="An engineered platform, not a prompt wrapper."
          subtitle="Four structural decisions separate ARIA from a single-shot LLM call — each one is a direct response to the problem above."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={scrollRevealViewport}
          variants={staggerContainer}
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {PILLARS.map(({ icon: Icon, title, body }) => (
            <motion.div key={title} variants={fadeUp}>
              <Card className="h-full bg-surface">
                <Icon size={20} className="text-signal" strokeWidth={1.75} />
                <h3 className="mt-4 text-h3 font-semibold text-fg">{title}</h3>
                <p className="mt-2 text-body-sm text-fg-secondary">{body}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
