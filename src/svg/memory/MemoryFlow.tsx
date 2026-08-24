import { motion } from "framer-motion";
import { scrollRevealViewport } from "@/animations/transitions";

/**
 * Replaces the numbered text list that was standing in for a diagram.
 * Shows the actual decision branch: memory checked first, external
 * retrieval only on a miss, then a write-back closing the loop.
 */
export function MemoryFlow() {
  return (
    <svg viewBox="0 0 460 200" className="w-full" role="img" aria-label="Memory-first retrieval flow with branch on cache hit or miss">
      <Box x={10} y={10} w={110} h={36} label="New Topic" tone="neutral" />
      <Arrow x1={120} y1={28} x2={160} y2={28} />

      <Box x={165} y={10} w={110} h={36} label="Vector Search" tone="signal" />

      <motion.path
        d="M 220 46 C 220 80, 100 90, 60 110"
        fill="none"
        stroke="var(--color-success)"
        strokeWidth={1.5}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={scrollRevealViewport}
        transition={{ duration: 0.5, delay: 0.3 }}
      />
      <text x={90} y="100" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-success)">hit</text>
      <Box x={10} y={112} w={140} h={36} label="Reuse — skip retrieval" tone="success" />

      <motion.path
        d="M 220 46 C 220 80, 330 90, 350 110"
        fill="none"
        stroke="var(--color-warning)"
        strokeWidth={1.5}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={scrollRevealViewport}
        transition={{ duration: 0.5, delay: 0.3 }}
      />
      <text x={330} y="100" fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-warning)">miss</text>
      <Box x={290} y={112} w={140} h={36} label="External Retrieval" tone="warning" />

      <Arrow x1={360} y1={148} x2={360} y2={170} vertical />
      <Box x={220} y={172} w={220} h={26} label="Write embeddings back to memory" tone="neutral" small />
    </svg>
  );
}

function Box({
  x, y, w, h, label, tone, small,
}: { x: number; y: number; w: number; h: number; label: string; tone: "neutral" | "signal" | "success" | "warning"; small?: boolean }) {
  const colors: Record<string, string> = {
    neutral: "var(--color-border-strong)",
    signal: "var(--color-signal)",
    success: "var(--color-success)",
    warning: "var(--color-warning)",
  };
  return (
    <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={scrollRevealViewport} transition={{ duration: 0.3 }}>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="var(--color-surface)" stroke={colors[tone]} />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize={small ? 8 : 9.5} fontFamily="var(--font-mono)" fill={colors[tone]}>
        {label}
      </text>
    </motion.g>
  );
}

function Arrow({ x1, y1, x2, y2, vertical }: { x1: number; y1: number; x2: number; y2: number; vertical?: boolean }) {
  return (
    <motion.line
      x1={x1} y1={y1} x2={x2} y2={y2}
      stroke="var(--color-border-strong)"
      strokeWidth={1.5}
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={scrollRevealViewport}
      transition={{ duration: 0.3 }}
      markerEnd={vertical ? undefined : undefined}
    />
  );
}
