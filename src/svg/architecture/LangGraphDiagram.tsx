import { motion } from "framer-motion";
import { scrollRevealViewport } from "@/animations/transitions";

/**
 * This is the diagram Module 3A explicitly calls out and the first
 * build skipped entirely: START -> Planner -> Research -> Summarizer
 * -> Synthesis -> Critic -> [conditional] -> Refine (back to Synthesis)
 * or Formatter -> END. The branch is the whole point — it's what makes
 * this a state graph rather than a straight-line script.
 */
export function LangGraphDiagram() {
  return (
    <svg viewBox="0 0 520 220" className="w-full" role="img" aria-label="LangGraph execution graph with conditional Critic routing">
      {/* main spine */}
      {["START", "Planner", "Research", "Summarizer", "Synthesis", "Critic"].map((label, i) => {
        const x = 10 + i * 90;
        return (
          <g key={label}>
            {i > 0 && (
              <motion.line
                x1={x - 90 + 70}
                y1={40}
                x2={x}
                y2={40}
                stroke="var(--color-border-strong)"
                strokeWidth={1.5}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={scrollRevealViewport}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              />
            )}
            <motion.rect
              x={x}
              y={20}
              width={70}
              height={36}
              rx={8}
              fill="var(--color-surface)"
              stroke="var(--color-border-strong)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={scrollRevealViewport}
              transition={{ delay: i * 0.1 }}
            />
            <text x={x + 35} y={42} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--color-fg)">
              {label}
            </text>
          </g>
        );
      })}

      {/* conditional branch from Critic */}
      <motion.path
        d="M 475 56 C 475 100, 400 100, 340 56"
        fill="none"
        stroke="var(--color-warning)"
        strokeDasharray="4 3"
        strokeWidth={1.5}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={scrollRevealViewport}
        transition={{ duration: 0.4, delay: 0.7 }}
      />
      <text x={407} y="96" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-warning)">
        needs_improvement → refine
      </text>

      <motion.line
        x1={475}
        y1={38}
        x2={470}
        y2={38}
        stroke="var(--color-signal)"
        strokeWidth={1.5}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={scrollRevealViewport}
        transition={{ delay: 0.8 }}
      />

      {/* Formatter + END, reached only when critic approves */}
      <motion.rect
        x={430}
        y={140}
        width={70}
        height={36}
        rx={8}
        fill="var(--color-surface)"
        stroke="var(--color-signal)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={scrollRevealViewport}
        transition={{ delay: 0.9 }}
      />
      <text x={465} y="162" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--color-signal)">
        Formatter
      </text>

      <motion.path
        d="M 475 56 C 475 100, 475 120, 465 140"
        fill="none"
        stroke="var(--color-success)"
        strokeWidth={1.5}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={scrollRevealViewport}
        transition={{ duration: 0.4, delay: 0.9 }}
      />
      <text x={500} y="110" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-success)">
        approved
      </text>

      <motion.text
        x={465}
        y={198}
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-mono)"
        fill="var(--color-fg-muted)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={scrollRevealViewport}
        transition={{ delay: 1.1 }}
      >
        END
      </motion.text>
    </svg>
  );
}
