import { Workflow, Database, GitBranch, ShieldCheck, FileCheck2, RefreshCcw } from "lucide-react";

const HIGHLIGHTS = [
  { icon: Workflow, label: "Stateful orchestration" },
  { icon: Database, label: "Persistent semantic memory" },
  { icon: GitBranch, label: "Cross-paper reasoning" },
  { icon: ShieldCheck, label: "Critique-guided refinement" },
  { icon: FileCheck2, label: "Structured, validated outputs" },
  { icon: RefreshCcw, label: "Fault-tolerant execution" },
];

/**
 * Deliberately restates capabilities already shown in detail earlier
 * on the page — this is a summary strip, not a place to introduce new
 * claims that haven't been demonstrated anywhere else.
 */
export function Highlights() {
  return (
    <section id="highlights" className="border-t border-border py-12">
      <div className="container-page flex flex-wrap justify-center gap-3">
        {HIGHLIGHTS.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2"
          >
            <Icon size={14} className="text-signal" />
            <span className="text-body-sm text-fg-secondary">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
