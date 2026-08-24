import { useState } from "react";
import {
  Compass, Search, Globe, Filter, ArrowUpDown, FileText,
  Database, Sparkles, ShieldCheck, LayoutTemplate, CheckCircle2,
  Check, Lightbulb, ArrowRight,
} from "lucide-react";
import type { ArchitectureNode } from "@/types";
import { Dialog } from "@/components/ui/Dialog";

const ICONS: Record<string, typeof Compass> = {
  planner: Compass, research: Search, retrieval: Globe, filtering: Filter,
  ranking: ArrowUpDown, summarizer: FileText, memory: Database,
  synthesis: Sparkles, critic: ShieldCheck, formatter: LayoutTemplate, report: CheckCircle2,
};

/**
 * Owns the "click a node → see full engineering detail" behavior
 * required by Module 3A/3D. PipelineDiagram calls onNodeClick; this
 * renders the Dialog. Kept in features/ (not sections/) because it's
 * reusable state+behavior, not a fixed page slice.
 */
export function useNodeInspector() {
  const [selected, setSelected] = useState<ArchitectureNode | null>(null);
  return {
    selected,
    open: (node: ArchitectureNode) => setSelected(node),
    close: () => setSelected(null),
  };
}

export function NodeInspectorDialog({
  node,
  onClose,
}: {
  node: ArchitectureNode | null;
  onClose: () => void;
}) {
  const Icon = node ? ICONS[node.id] : null;

  return (
    <Dialog open={node !== null} onOpenChange={(open) => !open && onClose()} title={node?.title ?? ""} hideTitle>
      {node && Icon && (
        <div className="space-y-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-signal-muted">
              <Icon size={20} className="text-signal" strokeWidth={1.75} />
            </div>
            <div>
              <h3 className="text-h3 font-semibold text-fg font-mono">{node.title}</h3>
              <p className="mt-1 text-body-sm text-fg-secondary">{node.purpose}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-md border border-border bg-bg-secondary p-3 font-mono text-caption">
            <span className="flex-1 truncate text-fg-muted">{node.input}</span>
            <ArrowRight size={14} className="flex-shrink-0 text-signal" />
            <span className="flex-shrink-0 rounded bg-signal px-2 py-0.5 text-signal-fg">{node.title}</span>
            <ArrowRight size={14} className="flex-shrink-0 text-signal" />
            <span className="flex-1 truncate text-fg-muted">{node.output}</span>
          </div>

          <div>
            <p className="font-mono text-caption uppercase tracking-wide text-fg-muted">Responsibilities</p>
            <ul className="mt-2 space-y-1.5">
              {node.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-2 text-body-sm text-fg">
                  <Check size={14} className="mt-0.5 flex-shrink-0 text-success" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start gap-2 rounded-md border border-signal-muted bg-signal-muted p-3">
            <Lightbulb size={16} className="mt-0.5 flex-shrink-0 text-signal" />
            <p className="text-body-sm text-fg-secondary">{node.engineeringNotes}</p>
          </div>
        </div>
      )}
    </Dialog>
  );
}
