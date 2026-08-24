import { motion } from "framer-motion";
import { ArrowRight, Github } from "lucide-react";
import { Button, LinkButton } from "@/components/ui/Button";
import { MetricCard } from "@/components/ui/MetricCard";
import { PipelineDiagram } from "@/svg/architecture/PipelineDiagram";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { LINKS } from "@/constants/links";

/**
 * Metrics below are counted directly from the pipeline you specified
 * (6 agents, 10 pipeline stages, 2 external sources) — not invented.
 * Confirm these against the actual codebase before shipping; if the
 * real implementation has a different agent or stage count, update
 * here rather than trusting this default.
 */
const METRICS = [
  { value: "06", label: "AI Agents" },
  { value: "10", label: "Pipeline Stages" },
  { value: "02", label: "External Sources" },
  { value: "01", label: "Persistent Memory Layer" },
];

export function Hero() {
  return (
    <section className="container-page grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:py-32">
      <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
        <motion.p variants={fadeUp} className="font-mono text-caption uppercase tracking-wide text-signal">
          Autonomous Research Intelligence Agent
        </motion.p>

        <motion.h1 variants={fadeUp} className="mt-4 text-display font-semibold leading-[1.05] tracking-tight text-fg">
          ARIA
        </motion.h1>

        <motion.p variants={fadeUp} className="mt-6 max-w-lg text-body text-fg-secondary">
          A production-grade multi-agent AI platform that autonomously plans,
          retrieves, synthesizes, critiques, and organizes scientific
          knowledge into structured research intelligence.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
          <Button variant="primary" onClick={() => document.getElementById("architecture")?.scrollIntoView({ behavior: "smooth" })}>
            Explore Architecture <ArrowRight size={16} />
          </Button>
          <LinkButton variant="secondary" href={LINKS.githubProject} target="_blank" rel="noopener noreferrer">
            <Github size={16} /> View Source
          </LinkButton>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {METRICS.map((m) => (
            <MetricCard key={m.label} value={m.value} label={m.label} />
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-xl border border-border bg-surface p-6 shadow-panel"
      >
        <PipelineDiagram />
      </motion.div>
    </section>
  );
}
