import { motion } from "framer-motion";
import { Compass, GitBranch, Wrench, Database, FileJson, Settings } from "lucide-react";
import { scrollRevealViewport } from "@/animations/transitions";

const CENTER = { x: 230, y: 190 };
const RADIUS = 145;

const SATELLITES = [
  { id: "workflow", label: "workflow/", icon: GitBranch, angle: -90 },
  { id: "tools", label: "tools/", icon: Wrench, angle: -18 },
  { id: "memory", label: "memory/", icon: Database, angle: 54 },
  { id: "schemas", label: "schemas/", icon: FileJson, angle: 126 },
  { id: "config", label: "config/", icon: Settings, angle: 198 },
];

function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}

/**
 * Star topology, not a scattered graph — agents sit at the center with
 * a single spoke to each module they depend on. This replaced a version
 * with 8 crossing edges between loosely-positioned boxes, which read as
 * a messy folder map rather than communicating the actual point: agents
 * are the one layer that touches everything else directly.
 */
export function ModuleDependencyGraph() {
  return (
    <svg viewBox="0 0 460 380" className="w-full" role="img" aria-label="Module dependency graph — agents at the center, connected to workflow, tools, memory, schemas, and config">
      {SATELLITES.map((sat, i) => {
        const x = CENTER.x + RADIUS * Math.cos(toRad(sat.angle));
        const y = CENTER.y + RADIUS * Math.sin(toRad(sat.angle));
        return (
          <motion.line
            key={`spoke-${sat.id}`}
            x1={CENTER.x} y1={CENTER.y} x2={x} y2={y}
            stroke="var(--color-border-strong)" strokeWidth={1.3}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={scrollRevealViewport}
            transition={{ duration: 0.35, delay: i * 0.08 }}
          />
        );
      })}

      {SATELLITES.map((sat, i) => {
        const x = CENTER.x + RADIUS * Math.cos(toRad(sat.angle));
        const y = CENTER.y + RADIUS * Math.sin(toRad(sat.angle));
        const Icon = sat.icon;
        return (
          <motion.g
            key={sat.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={scrollRevealViewport}
            transition={{ duration: 0.3, delay: 0.3 + i * 0.08 }}
          >
            <circle cx={x} cy={y} r={34} fill="var(--color-surface)" stroke="var(--color-border-strong)" strokeWidth={1.3} />
            <g transform={`translate(${x - 9}, ${y - 20})`}>
              <Icon size={18} color="var(--color-fg-secondary)" strokeWidth={1.75} />
            </g>
            <text x={x} y={y + 20} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--color-fg)">
              {sat.label}
            </text>
          </motion.g>
        );
      })}

      <motion.g
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={scrollRevealViewport}
        transition={{ duration: 0.35 }}
      >
        <circle cx={CENTER.x} cy={CENTER.y} r={52} fill="var(--color-signal-muted)" stroke="var(--color-signal)" strokeWidth={2} />
        <g transform={`translate(${CENTER.x - 12}, ${CENTER.y - 30})`}>
          <Compass size={24} color="var(--color-signal)" strokeWidth={1.75} />
        </g>
        <text x={CENTER.x} y={CENTER.y + 18} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--color-signal)">
          agents/
        </text>
      </motion.g>
    </svg>
  );
}
