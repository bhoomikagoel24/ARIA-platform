import { motion } from "framer-motion";
import { scrollRevealViewport } from "@/animations/transitions";

const PAPERS = [
  { x: 30, y: 20 }, { x: 30, y: 80 }, { x: 30, y: 140 },
  { x: 30, y: 200 },
];

const EDGES: { from: number; to: number; kind: "agreement" | "contradiction" }[] = [
  { from: 0, to: 1, kind: "agreement" },
  { from: 1, to: 2, kind: "contradiction" },
  { from: 2, to: 3, kind: "agreement" },
];

/**
 * Papers as nodes, edges labeled by relationship type, all converging
 * into one Synthesis node — this is the diagram Module 3C explicitly
 * asked for and the first pass replaced with four icon cards instead.
 */
export function CrossPaperNetwork() {
  const synthesisX = 240;
  const synthesisY = 110;

  return (
    <svg viewBox="0 0 340 220" className="w-full" role="img" aria-label="Papers connected by agreement and contradiction relationships, converging into synthesis">
      {EDGES.map((edge, i) => {
        const from = PAPERS[edge.from];
        const to = PAPERS[edge.to];
        return (
          <motion.line
            key={i}
            x1={from.x + 16}
            y1={from.y + 10}
            x2={to.x + 16}
            y2={to.y - 10}
            stroke={edge.kind === "agreement" ? "var(--color-success)" : "var(--color-error)"}
            strokeWidth={1.5}
            strokeDasharray={edge.kind === "contradiction" ? "3 2" : undefined}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={scrollRevealViewport}
            transition={{ duration: 0.35, delay: i * 0.15 }}
          />
        );
      })}

      {PAPERS.map((p, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={scrollRevealViewport}
          transition={{ duration: 0.28, delay: i * 0.1 }}
        >
          <circle cx={p.x} cy={p.y} r={16} fill="var(--color-surface)" stroke="var(--color-border-strong)" strokeWidth={1.5} />
          <text x={p.x} y={p.y + 3} textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--color-fg)">
            P{i + 1}
          </text>
          <motion.line
            x1={p.x + 16}
            y1={p.y}
            x2={synthesisX - 40}
            y2={synthesisY}
            stroke="var(--color-border)"
            strokeWidth={1}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={scrollRevealViewport}
            transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
          />
        </motion.g>
      ))}

      <motion.g
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={scrollRevealViewport}
        transition={{ duration: 0.3, delay: 0.9 }}
      >
        <rect x={synthesisX - 38} y={synthesisY - 22} width={96} height={44} rx={10} fill="var(--color-surface)" stroke="var(--color-signal)" strokeWidth={1.5} />
        <text x={synthesisX + 10} y={synthesisY - 4} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--color-signal)">Synthesis</text>
        <text x={synthesisX + 10} y={synthesisY + 12} textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--color-fg-muted)">trends · gaps</text>
      </motion.g>

      <text x="30" y="16" fontSize="7" fontFamily="var(--font-mono)" fill="var(--color-success)">— agreement</text>
      <text x="30" y="216" fontSize="7" fontFamily="var(--font-mono)" fill="var(--color-error)">-- contradiction</text>
    </svg>
  );
}
