import { motion } from "framer-motion";
import { scrollRevealViewport } from "@/animations/transitions";

/** Failed call -> backoff wait -> retry -> success, shown as a real loop. */
export function RetryFlow() {
  return (
    <svg viewBox="0 0 240 80" className="w-full" role="img" aria-label="Retry with exponential backoff on transient failure">
      <rect x="4" y="22" width="80" height="28" rx="6" fill="var(--color-surface)" stroke="var(--color-error)" />
      <text x="44" y="40" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-error)">Call fails</text>

      <motion.path
        d="M 84 36 L 116 36"
        stroke="var(--color-warning)"
        strokeWidth={2}
        strokeDasharray="4 3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={scrollRevealViewport}
        transition={{ duration: 0.4 }}
      />
      <rect x="120" y="22" width="70" height="28" rx="6" fill="var(--color-surface)" stroke="var(--color-warning)" />
      <text x="155" y="40" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-warning)">backoff</text>

      <motion.path
        d="M 155 50 C 155 66, 44 66, 44 50"
        fill="none"
        stroke="var(--color-fg-muted)"
        strokeWidth={1.5}
        markerEnd="url(#retry-arrow)"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={scrollRevealViewport}
        transition={{ duration: 0.5, delay: 0.4 }}
      />
      <text x="99" y="72" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--color-fg-muted)">retry</text>

      <motion.g
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={scrollRevealViewport}
        transition={{ delay: 0.8 }}
      >
        <rect x="195" y="22" width="42" height="28" rx="6" fill="var(--color-surface)" stroke="var(--color-success)" />
        <text x="216" y="40" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-success)">OK</text>
      </motion.g>
    </svg>
  );
}
