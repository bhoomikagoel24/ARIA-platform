import { motion } from "framer-motion";
import {
  Compass, Search, Globe, Filter, ArrowUpDown, FileText,
  Database, Sparkles, ShieldCheck, LayoutTemplate, CheckCircle2,
} from "lucide-react";
import { scrollRevealViewport } from "@/animations/transitions";
import { ARCHITECTURE_NODES } from "@/constants/architectureNodes";
import { Tooltip, TooltipProvider } from "@/components/ui/Tooltip";
import { usePipelineStore } from "@/lib/stores/pipelineStore";
import type { ArchitectureNode } from "@/types";

const NODE_W = 128;
const NODE_H = 52;
const GAP_X = 32;
const GAP_Y = 40;
const COLS = 4;

const ICONS: Record<string, typeof Compass> = {
  planner: Compass, research: Search, retrieval: Globe, filtering: Filter,
  ranking: ArrowUpDown, summarizer: FileText, memory: Database,
  synthesis: Sparkles, critic: ShieldCheck, formatter: LayoutTemplate, report: CheckCircle2,
};

const STATUS_STROKE: Record<string, string> = {
  idle: "var(--color-border-strong)", running: "var(--color-signal)",
  completed: "var(--color-success)", waiting: "var(--color-border)",
  failed: "var(--color-error)", retrying: "var(--color-warning)",
};

/**
 * Boustrophedon (snake) layout: even rows run left-to-right, odd rows
 * run right-to-left, so the connector between rows is always a short
 * vertical line in the same column — no more long diagonal skips from
 * the previous flat-grid layout, which read as visually arbitrary.
 */
function getPosition(i: number) {
  const row = Math.floor(i / COLS);
  const indexInRow = i % COLS;
  const reversed = row % 2 === 1;
  const col = reversed ? COLS - 1 - indexInRow : indexInRow;
  return {
    x: col * (NODE_W + GAP_X),
    y: row * (NODE_H + GAP_Y),
    row,
  };
}

export function PipelineDiagram({
  onNodeClick = () => {},
}: {
  onNodeClick?: (node: ArchitectureNode) => void;
}) {
  const nodeStatus = usePipelineStore((s) => s.nodeStatus);
  const rows = Math.ceil(ARCHITECTURE_NODES.length / COLS);
  const width = COLS * NODE_W + (COLS - 1) * GAP_X;
  const height = rows * NODE_H + (rows - 1) * GAP_Y;

  return (
    <TooltipProvider>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        role="img"
        aria-label="ARIA execution pipeline — click any stage for engineering detail"
      >
        <defs>
          <marker id="flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-border-strong)" />
          </marker>
        </defs>

        {ARCHITECTURE_NODES.map((node, i) => {
          if (i === ARCHITECTURE_NODES.length - 1) return null;
          const from = getPosition(i);
          const to = getPosition(i + 1);
          const sameRow = from.row === to.row;

          if (sameRow) {
            const goingRight = to.x > from.x;
            const x1 = goingRight ? from.x + NODE_W : from.x;
            const x2 = goingRight ? to.x : to.x + NODE_W;
            return (
              <motion.line
                key={`edge-${node.id}`}
                x1={x1} y1={from.y + NODE_H / 2} x2={x2} y2={to.y + NODE_H / 2}
                stroke="var(--color-border-strong)" strokeWidth={1.5}
                markerEnd="url(#flow-arrow)"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={scrollRevealViewport}
                transition={{ duration: 0.35, delay: i * 0.08 }}
              />
            );
          }

          const x = from.x + NODE_W / 2;
          return (
            <motion.line
              key={`edge-${node.id}`}
              x1={x} y1={from.y + NODE_H} x2={x} y2={to.y}
              stroke="var(--color-border-strong)" strokeWidth={1.5}
              markerEnd="url(#flow-arrow)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={scrollRevealViewport}
              transition={{ duration: 0.3, delay: i * 0.08 }}
            />
          );
        })}

        {ARCHITECTURE_NODES.map((node, i) => {
          const { x, y } = getPosition(i);
          const status = nodeStatus[node.id] ?? "idle";
          const stroke = STATUS_STROKE[status];
          const Icon = ICONS[node.id];
          const isTerminal = node.id === "report";

          return (
            <motion.g
              key={node.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={scrollRevealViewport}
              animate={status === "running" ? { scale: [1, 1.04, 1] } : { scale: 1 }}
              transition={
                status === "running"
                  ? { duration: 0.9, repeat: Infinity }
                  : { duration: 0.3, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }
              }
              onClick={() => onNodeClick(node)}
              className="cursor-pointer focus:outline-none"
              tabIndex={0}
              role="button"
              aria-label={`${node.title} — open detail — status ${status}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") onNodeClick(node);
              }}
            >
              <Tooltip content={<TooltipBody node={node} />}>
                <g>
                  <rect
                    x={x} y={y} width={NODE_W} height={NODE_H} rx={12}
                    fill="var(--color-surface)"
                    stroke={isTerminal ? "var(--color-signal)" : stroke}
                    strokeWidth={status === "idle" && !isTerminal ? 1 : 1.5}
                    className="transition-all duration-micro hover:stroke-[var(--color-signal)]"
                  />
                  <g transform={`translate(${x + 12}, ${y + NODE_H / 2 - 8})`}>
                    <Icon size={16} color={isTerminal ? "var(--color-signal)" : "var(--color-signal)"} strokeWidth={1.75} />
                  </g>
                  <text
                    x={x + 38} y={y + NODE_H / 2 + 4}
                    fontSize="11.5" fontFamily="var(--font-mono)"
                    fill={isTerminal ? "var(--color-signal)" : "var(--color-fg)"}
                  >
                    {node.title}
                  </text>
                </g>
              </Tooltip>
            </motion.g>
          );
        })}
      </svg>
    </TooltipProvider>
  );
}

function TooltipBody({ node }: { node: ArchitectureNode }) {
  return (
    <div>
      <p className="font-medium text-fg">{node.title}</p>
      <p className="mt-1 text-fg-secondary">{node.purpose}</p>
      <p className="mt-2 font-mono text-caption text-fg-muted">Click for full detail →</p>
    </div>
  );
}
