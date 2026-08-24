import { motion } from "framer-motion";
import { Layers, Clock, GitBranch } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { scrollRevealViewport } from "@/animations/transitions";

const PROBLEMS = [
  {
    icon: Layers,
    title: "Volume outpaces reading speed",
    body: "Relevant papers on a single topic routinely number in the hundreds. Read them sequentially and the review is out of date before it's finished — the bottleneck isn't finding papers anymore, it's making time to read them.",
  },
  {
    icon: GitBranch,
    title: "Summarization isn't synthesis",
    body: "Most AI reading tools summarize one paper at a time, which just moves the comparison work back onto the reader. Knowing what fifty papers each say individually isn't the same as knowing where they agree, where they contradict, or what none of them have tested yet.",
  },
  {
    icon: Clock,
    title: "Retrieval work repeats itself",
    body: "Two overlapping topics searched a week apart re-run the same queries and re-pay the same API and reasoning cost, because nothing persists between sessions — every research question starts from zero, even the ones already answered.",
  },
];

export function Problem() {
  return (
    <section className="container-page py-20">
      <SectionHeader
        eyebrow="Research Problem"
        title="Reading doesn't scale. Reasoning across sources has to."
        subtitle="ARIA exists to close the gap between collecting papers and actually synthesizing knowledge from them. Specifically, here's where the tools researchers already use fall short:"
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={scrollRevealViewport}
        variants={staggerContainer}
        className="mt-10 grid gap-4 sm:grid-cols-3"
      >
        {PROBLEMS.map(({ icon: Icon, title, body }) => (
          <motion.div key={title} variants={fadeUp}>
            <Card className="h-full">
              <Icon size={20} className="text-signal" strokeWidth={1.75} />
              <h3 className="mt-4 text-h3 font-semibold text-fg">{title}</h3>
              <p className="mt-2 text-body-sm text-fg-secondary">{body}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
