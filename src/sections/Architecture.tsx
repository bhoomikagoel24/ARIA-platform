import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { GitBranch, Split, Save, Database, FileCheck2, Repeat, ShieldOff } from "lucide-react";
import { PipelineDiagram } from "@/svg/architecture/PipelineDiagram";
import { LangGraphDiagram } from "@/svg/architecture/LangGraphDiagram";
import { NodeInspectorDialog, useNodeInspector } from "@/features/NodeInspector";
import { ExecutionSimulator } from "@/features/ExecutionSimulator";
import architecturePreview from "@/assets/images/architecture-preview.webp";

export function Architecture() {
  const inspector = useNodeInspector();

  return (
    <section id="architecture" className="container-page py-20 scroll-mt-20">
      <SectionHeader
        eyebrow="System Architecture"
        title="One execution graph, eleven stages, one state object."
        subtitle="A research topic enters as a single string and exits as a validated report."
      />

      <div className="mt-10 rounded-xl border border-border bg-surface p-4 shadow-panel">
        <img
          src={architecturePreview}
          alt="ARIA architecture preview: Research Query through Planner, Research, Filtering & Ranking, Summarizer, Advanced Synthesis, Critic, and Formatter agents to the final Research Intelligence Report, with Multi-Source Retrieval, Persistent Semantic Memory, LLM Layer fallback, and Checkpointer as connected systems, plus the Engineering and Reliability layers beneath."
          loading="lazy"
          decoding="async"
          className="w-full rounded-lg"
        />
        <p className="mt-3 px-2 text-body-sm text-fg-muted">
          Executive overview — the full interactive version, with hover
          detail and a live execution simulator, is directly below.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-border bg-surface p-6 shadow-panel lg:p-10">
          <p className="mb-4 text-caption font-mono uppercase tracking-wide text-fg-muted">
            Interactive — hover for a summary, click for full detail
          </p>
          <PipelineDiagram onNodeClick={inspector.open} />
        </div>
        <ExecutionSimulator />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Badge tone="signal"><GitBranch size={12} /> Stateful orchestration</Badge>
        <Badge tone="neutral"><Split size={12} /> Conditional routing</Badge>
        <Badge tone="neutral"><Save size={12} /> Checkpointed execution</Badge>
        <Badge tone="neutral"><Database size={12} /> Persistent semantic memory</Badge>
        <Badge tone="neutral"><FileCheck2 size={12} /> Structured outputs</Badge>
        <Badge tone="neutral"><Repeat size={12} /> Automatic LLM fallback</Badge>
        <Badge tone="neutral"><ShieldOff size={12} /> Circuit breaker</Badge>
      </div>

      <div className="mt-16">
        <h3 className="text-h2 font-semibold text-fg">Conditional routing at the Critic</h3>
        <p className="mt-2 max-w-2xl text-body-sm text-fg-secondary">
          The pipeline above is drawn as a straight line, but execution
          isn't strictly linear. The Critic node evaluates the Synthesis
          output and can route back for another pass instead of
          proceeding — this is what makes it a state graph rather than
          a fixed script.
        </p>
        <div className="mt-6 rounded-xl border border-border bg-surface p-6 shadow-panel">
          <LangGraphDiagram />
        </div>
      </div>

      <NodeInspectorDialog node={inspector.selected} onClose={inspector.close} />
    </section>
  );
}
