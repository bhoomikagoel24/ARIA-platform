import { motion } from "framer-motion";
import { scrollRevealViewport } from "@/animations/transitions";

/** Gemini fails -> automatic routing to Groq -> pipeline continues. */
export function FallbackRoutingFlow() {
  return (
    <svg viewBox="0 0 240 80" className="w-full" role="img" aria-label="Automatic fallback from primary to secondary model on failure">
      <rect x="4" y="8" width="86" height="28" rx="6" fill="var(--color-surface)" stroke="var(--color-error)" />
      <text x="47" y="26" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-error)">Gemini · fail</text>

      <motion.path
        d="M 47 36 Q 47 56 90 56"
        fill="none"
        stroke="var(--color-warning)"
        strokeWidth="2"
        strokeDasharray="4 3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={scrollRevealViewport}
        transition={{ duration: 0.5 }}
      />

      <rect x="94" y="42" width="86" height="28" rx="6" fill="var(--color-surface)" stroke="var(--color-success)" />
      <text x="137" y="60" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-success)">Groq · active</text>

      <motion.line
        x1="180"
        y1="56"
        x2="216"
        y2="56"
        stroke="var(--color-success)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={scrollRevealViewport}
        transition={{ duration: 0.4, delay: 0.5 }}
      />
      <text x="222" y="60" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-fg-muted)">→</text>
    </svg>
  );
}
