import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { MemoryFlow } from "@/svg/memory/MemoryFlow";

export function Memory() {
  return (
    <section id="memory" className="bg-bg-secondary py-20 scroll-mt-20">
      <div className="container-page">
        <SectionHeader
          eyebrow="Persistent Semantic Memory"
          title="Retrieval checks memory before it checks the internet."
          subtitle="Before retrieving new papers, ARIA first searches its own semantic memory. Previously summarized research is reused whenever it matches closely enough — reducing redundant API calls and cutting latency on any topic with prior overlap."
        />

        <div className="mt-10 rounded-xl border border-border bg-surface p-6 shadow-panel lg:p-10">
          <MemoryFlow />
        </div>

        <Card className="mt-8 bg-surface">
          <p className="text-body-sm text-fg-secondary">
            <span className="font-medium text-fg">Engineering trade-off:</span> persistent
            vector storage adds disk and index-management overhead in
            exchange for avoiding repeated retrieval and summarization
            cost on overlapping topics.
          </p>
        </Card>
      </div>
    </section>
  );
}
