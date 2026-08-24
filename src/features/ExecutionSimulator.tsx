import { Play, RotateCcw, Circle, Loader2, CheckCircle2 } from "lucide-react";
import { usePipelineStore } from "@/lib/stores/pipelineStore";
import { ARCHITECTURE_NODES } from "@/constants/architectureNodes";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const STATUS_ICON = {
  idle: Circle,
  running: Loader2,
  completed: CheckCircle2,
  waiting: Circle,
  failed: Circle,
  retrying: Loader2,
} as const;

const STATUS_COLOR = {
  idle: "text-fg-muted",
  running: "text-signal",
  completed: "text-success",
  waiting: "text-fg-muted",
  failed: "text-error",
  retrying: "text-warning",
} as const;

/**
 * This is a real client-side simulation of pipeline timing (each stage
 * takes ~550ms in sequence) — it is NOT a live connection to a running
 * ARIA backend. The copy below says so explicitly rather than implying
 * an operational claim this static site can't back up.
 */
export function ExecutionSimulator() {
  const { nodeStatus, activeNodeId, isRunning, hasRun, run, reset } = usePipelineStore();
  const completedCount = Object.values(nodeStatus).filter((s) => s === "completed").length;

  return (
    <div className="rounded-xl border border-border bg-surface p-6 shadow-panel">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-h3 font-semibold text-fg">Run the pipeline</p>
          <p className="mt-1 text-body-sm text-fg-muted">
            Simulated stage timing — not a connection to a live backend.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="primary" onClick={() => run()} disabled={isRunning}>
            <Play size={14} /> {isRunning ? "Running…" : "Run Pipeline"}
          </Button>
          {hasRun && !isRunning && (
            <Button variant="ghost" onClick={reset}>
              <RotateCcw size={14} /> Reset
            </Button>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg-secondary">
          <div
            className="h-full bg-signal transition-all duration-300"
            style={{ width: `${(completedCount / ARCHITECTURE_NODES.length) * 100}%` }}
          />
        </div>
        <span className="font-mono text-caption text-fg-muted">
          {completedCount}/{ARCHITECTURE_NODES.length}
        </span>
      </div>

      <ul className="mt-6 grid gap-1.5 sm:grid-cols-2">
        {ARCHITECTURE_NODES.map((node) => {
          const status = nodeStatus[node.id] ?? "idle";
          const Icon = STATUS_ICON[status];
          const isActive = activeNodeId === node.id;
          return (
            <li
              key={node.id}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-body-sm transition-colors duration-micro",
                isActive ? "bg-signal-muted" : "bg-transparent"
              )}
            >
              <Icon
                size={14}
                className={cn(STATUS_COLOR[status], status === "running" && "animate-spin")}
              />
              <span className={status === "completed" ? "text-fg" : "text-fg-secondary"}>
                {node.title}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
