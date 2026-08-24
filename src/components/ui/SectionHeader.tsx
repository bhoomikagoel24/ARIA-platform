import { motion } from "framer-motion";
import { fadeUp } from "@/animations/variants";
import { scrollRevealViewport } from "@/animations/transitions";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({ eyebrow, title, subtitle, align = "left" }: SectionHeaderProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={scrollRevealViewport}
      variants={fadeUp}
      className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}
    >
      {eyebrow && (
        <p className="mb-3 font-mono text-caption uppercase tracking-wide text-signal">{eyebrow}</p>
      )}
      <h2 className="text-h1 font-semibold tracking-tight text-fg">{title}</h2>
      {subtitle && <p className="mt-4 text-body text-fg-secondary">{subtitle}</p>}
    </motion.div>
  );
}
