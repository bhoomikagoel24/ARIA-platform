import { lazy, Suspense } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const MetricsBarChart = lazy(() => import("@/features/MetricsBarChart"));

/**
 * The chart component is dynamically imported — Recharts alone adds
 * ~500KB to a bundle for a chart that appears far below the fold. This
 * keeps the initial page load light while the dashboard still works
 * the moment someone scrolls to it.
 *
 * Values shown are illustrative structure, not live output — see
 * MetricsBarChart.tsx and the notice below.
 */
export function PerformanceDashboard() {
  return (
    <section id="performance" className="bg-bg-secondary py-20 scroll-mt-20">
      <div className="container-page">
        <SectionHeader
          eyebrow="Reasoning Metrics"
          title="What the Critic actually scores."
          subtitle="CritiqueOutput exposes these fields for every run. The bars below illustrate the structure, not a specific result."
        />

        <div className="mt-4 flex items-start gap-2 rounded-md border border-border bg-surface px-4 py-3">
          <AlertCircle size={16} className="mt-0.5 flex-shrink-0 text-warning" />
          <p className="text-body-sm text-fg-secondary">
            Illustrative values — not output from a live run. Replace with
            real CritiqueOutput data once available.
          </p>
        </div>

        <div className="mt-6 h-64 rounded-xl border border-border bg-surface p-4 shadow-panel">
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center text-fg-muted">
                <Loader2 size={20} className="animate-spin" />
              </div>
            }
          >
            <MetricsBarChart />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
