import { motion } from "framer-motion";
import { scrollRevealViewport } from "@/animations/transitions";

/**
 * Real deployment topology: Compose orchestrates two separate images
 * (FastAPI backend, Streamlit frontend), gated by health checks, both
 * writing to persistent named volumes. Matches the actual Docker Compose
 * setup described — not a generic "containers" illustration.
 */
export function DeploymentDiagram() {
  return (
    <svg viewBox="0 0 460 200" className="w-full" role="img" aria-label="Docker Compose orchestrating the FastAPI backend and Streamlit frontend with persistent volumes">
      <motion.rect
        x={10} y={10} width={440} height={110} rx={10}
        fill="none" stroke="var(--color-border-strong)" strokeDasharray="4 3"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={scrollRevealViewport}
      />
      <text x={20} y={26} fontSize="9" fontFamily="var(--font-mono)" fill="var(--color-fg-muted)">docker-compose</text>

      <Box x={30} y={40} w={150} h={50} label="Streamlit" sub="frontend · non-root" tone="signal" />
      <Box x={280} y={40} w={150} h={50} label="FastAPI" sub="backend · multi-stage build · non-root" tone="signal" />

      <motion.line
        x1={180} y1={65} x2={280} y2={65}
        stroke="var(--color-success)" strokeWidth={1.5}
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={scrollRevealViewport}
        transition={{ delay: 0.3 }}
      />
      <text x={195} y="60" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--color-success)">healthcheck-gated</text>

      <motion.line x1={105} y1={90} x2={105} y2={140} stroke="var(--color-border-strong)" strokeWidth={1.5}
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={scrollRevealViewport} transition={{ delay: 0.4 }} />
      <motion.line x1={355} y1={90} x2={355} y2={140} stroke="var(--color-border-strong)" strokeWidth={1.5}
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={scrollRevealViewport} transition={{ delay: 0.4 }} />

      <Box x={70} y={144} w={320} h={40} label="Persistent named volumes" sub="ChromaDB data · cache · logs" tone="neutral" />
    </svg>
  );
}

function Box({ x, y, w, h, label, sub, tone }: { x: number; y: number; w: number; h: number; label: string; sub: string; tone: "signal" | "neutral" }) {
  const stroke = tone === "signal" ? "var(--color-signal)" : "var(--color-border-strong)";
  return (
    <motion.g initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={scrollRevealViewport} transition={{ duration: 0.3 }}>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="var(--color-surface)" stroke={stroke} strokeWidth={tone === "signal" ? 1.5 : 1} />
      <text x={x + w / 2} y={y + h / 2 - 2} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill={tone === "signal" ? "var(--color-signal)" : "var(--color-fg)"}>{label}</text>
      <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--color-fg-muted)">{sub}</text>
    </motion.g>
  );
}
