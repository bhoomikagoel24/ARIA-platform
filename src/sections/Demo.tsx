import { Info } from "lucide-react";
import { WALKTHROUGH_STEPS } from "@/constants/walkthrough";
import { WalkthroughStepCard } from "@/features/walkthrough/WalkthroughStep";
import { WalkthroughProgress } from "@/features/walkthrough/WalkthroughProgress";
import { WalkthroughComplete } from "@/features/walkthrough/WalkthroughComplete";
import demoLead from "@/assets/images/walkthrough/demo-lead.webp";

const CONTAINER_ID = "walkthrough";

/**
 * Replaces the "App screenshots — pending" placeholder with a scroll-
 * driven walkthrough of one query through all 8 pipeline stages.
 * All 8 steps now show a real screenshot of the actual app. Two
 * (Research, Filtering) are honest crops from a completed-run screen
 * rather than a distinct live capture of that exact moment — each
 * carries a screenshotNote saying so directly, per constants/walkthrough.ts.
 */
export function Demo() {
  return (
    <section id="demo" className="container-page py-20 scroll-mt-20">
      <p className="font-mono text-caption uppercase tracking-wide text-signal">Interactive Demo</p>
      <h2 className="mt-3 text-h1 font-semibold tracking-tight text-fg">
        Follow one research request from topic to final report.
      </h2>
      <p className="mt-4 max-w-2xl text-body text-fg-secondary">
        Every stage below is the same pipeline shown in Architecture —
        walked through once, end to end, for a single query.
      </p>

      <div className="mt-8 overflow-hidden rounded-xl border border-border shadow-panel">
        <img src={demoLead} alt="ARIA application running — topic submitted, pipeline in progress" loading="lazy" decoding="async" className="w-full" />
      </div>

      <div className="mt-6 flex items-start gap-2 rounded-md border border-border bg-bg-secondary px-4 py-3">
        <Info size={16} className="mt-0.5 flex-shrink-0 text-fg-muted" />
        <p className="text-body-sm text-fg-secondary">
          Synthesis currently runs on paper abstracts, not full text —
          report depth will improve as full-text ingestion is added.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[180px_1fr]">
        <WalkthroughProgress containerId={CONTAINER_ID} />

        <div className="divide-y divide-border">
          {WALKTHROUGH_STEPS.map((step, i) => (
            <WalkthroughStepCard
              key={step.id}
              step={step}
              containerId={CONTAINER_ID}
              reversed={i % 2 === 1}
            />
          ))}
        </div>
      </div>

      <WalkthroughComplete />
    </section>
  );
}
