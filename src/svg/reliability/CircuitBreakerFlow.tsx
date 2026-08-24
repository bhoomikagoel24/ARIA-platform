import { motion } from "framer-motion";
import { scrollRevealViewport } from "@/animations/transitions";

/** Semantic Scholar disconnected while arXiv continues — per Module 3C spec. */
export function CircuitBreakerFlow() {
  return (
    <svg viewBox="0 0 240 80" className="w-full" role="img" aria-label="Circuit breaker isolating a failing source while the pipeline continues">
      <rect x="4" y="8" width="90" height="28" rx="6" fill="var(--color-surface)" stroke="var(--color-error)" strokeDasharray="3 2" />
      <text x="49" y="26" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-error)">Semantic Scholar</text>
      <text x="49" y="52" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--color-fg-muted)">circuit open</text>

      <rect x="4" y="60" width="0" height="0" />
      <rect x="4" y="8" width="90" height="0" />

      <line x1="94" y1="22" x2="130" y2="22" stroke="var(--color-error)" strokeWidth="2" />
      <line x1="105" y1="14" x2="119" y2="30" stroke="var(--color-error)" strokeWidth="2" />

      <rect x="4" y="44" width="90" height="28" rx="6" fill="var(--color-surface)" stroke="var(--color-success)" />
      <text x="49" y="62" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-success)">arXiv</text>

      <motion.line
        x1="94"
        y1="58"
        x2="146"
        y2="58"
        stroke="var(--color-success)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={scrollRevealViewport}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.6 }}
      />

      <rect x="150" y="30" width="86" height="28" rx="6" fill="var(--color-surface)" stroke="var(--color-border-strong)" />
      <text x="193" y="48" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-fg)">Pipeline</text>
    </svg>
  );
}
