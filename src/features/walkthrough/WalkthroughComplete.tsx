import { CheckCircle2, Github, PlayCircle, FileTerminal } from "lucide-react";
import { LinkButton, Button } from "@/components/ui/Button";
import { LINKS } from "@/constants/links";

/**
 * These four numbers are read directly off a real completed-run
 * screenshot of the app (Papers / Summaries / Avg Quality / High
 * Confidence, with a "Complete" status badge) — not invented. Field
 * names match exactly what the app itself displays, rather than the
 * previously-guessed label set. "Processing Time" was dropped
 * entirely rather than kept as a placeholder dash, since no
 * screenshot has shown it — four real numbers beats three real
 * numbers plus one fake-looking gap.
 */
const METRICS = [
  { label: "Papers Retrieved", value: "5" },
  { label: "Summaries Generated", value: "4" },
  { label: "Avg Quality Score", value: "9.0/10" },
  { label: "High-Confidence Summaries", value: "4" },
];

/**
 * CTAs: GitHub, the demo video, and the execution evidence page are
 * all real and wired. The evidence page is labeled "View Execution
 * Evidence," not "Try Live Demo" — it's a static page of real logs
 * and terminal output from actual runs, not something a visitor
 * submits a query to. Paper stays disabled — no confirmed URL exists.
 */
export function WalkthroughComplete() {
  return (
    <div className="mt-16 rounded-xl border border-signal-muted bg-signal-muted/30 p-8 text-center">
      <div className="flex justify-center">
        <CheckCircle2 size={32} className="text-success" />
      </div>
      <h3 className="mt-4 text-h2 font-semibold text-fg">Pipeline Complete</h3>
      <p className="mt-2 text-body-sm text-fg-secondary">
        Numbers below are from a real completed run, not illustrative placeholders.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {METRICS.map((m) => (
          <div key={m.label} className="rounded-md border border-border bg-surface px-3 py-3">
            <div className="font-mono text-h3 font-semibold text-fg">{m.value}</div>
            <div className="mt-1 text-caption text-fg-muted">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <LinkButton variant="primary" href={LINKS.githubProject} target="_blank" rel="noopener noreferrer">
          <Github size={16} /> View GitHub
        </LinkButton>
        <LinkButton variant="secondary" href={LINKS.demoVideo} target="_blank" rel="noopener noreferrer">
          <PlayCircle size={16} /> Watch Demo Video
        </LinkButton>
        <LinkButton variant="secondary" href={LINKS.executionEvidence} target="_blank" rel="noopener noreferrer">
          <FileTerminal size={16} /> View Execution Evidence
        </LinkButton>
        <Button variant="ghost" disabled title="No paper URL confirmed yet">
          Read Research Paper
        </Button>
      </div>
    </div>
  );
}
