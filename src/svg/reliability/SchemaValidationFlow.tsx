import { motion } from "framer-motion";
import { scrollRevealViewport } from "@/animations/transitions";

/** Raw LLM output -> Pydantic validation -> valid JSON continues, invalid triggers retry. */
export function SchemaValidationFlow() {
  return (
    <svg viewBox="0 0 240 80" className="w-full" role="img" aria-label="Schema validation gate before the pipeline accepts LLM output">
      <rect x="4" y="22" width="80" height="28" rx="6" fill="var(--color-surface)" stroke="var(--color-border-strong)" />
      <text x="44" y="40" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-fg)">Raw output</text>

      <motion.line
        x1="84" y1="36" x2="112" y2="36"
        stroke="var(--color-border-strong)"
        strokeWidth={2}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={scrollRevealViewport}
        transition={{ duration: 0.3 }}
      />

      <rect x="116" y="22" width="70" height="28" rx="6" fill="var(--color-surface)" stroke="var(--color-signal)" />
      <text x="151" y="40" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-signal)">Validate</text>

      <motion.path
        d="M 186 30 L 210 22"
        stroke="var(--color-success)"
        strokeWidth={1.5}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={scrollRevealViewport}
        transition={{ delay: 0.4 }}
      />
      <text x="214" y="20" fontSize="8" fontFamily="var(--font-mono)" fill="var(--color-success)">valid → continue</text>

      <motion.path
        d="M 186 42 L 151 62"
        stroke="var(--color-error)"
        strokeWidth={1.5}
        strokeDasharray="3 2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={scrollRevealViewport}
        transition={{ delay: 0.5 }}
      />
      <text x="105" y="72" fontSize="8" fontFamily="var(--font-mono)" fill="var(--color-error)">invalid → retry stage</text>
    </svg>
  );
}
