import { Container, Layers, HeartPulse, Database, User, Server } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { DeploymentDiagram } from "@/svg/architecture/DeploymentDiagram";

const CAPABILITIES = [
  { icon: Container, title: "Separate service images", body: "FastAPI backend and Streamlit frontend each ship as their own Docker image." },
  { icon: Layers, title: "Multi-stage builds", body: "The FastAPI image separates the dependency-builder stage from the runtime stage, keeping the deployed image lean." },
  { icon: HeartPulse, title: "Health-check-gated startup", body: "Compose waits for the API's health endpoint before starting dependent services." },
  { icon: Database, title: "Persistent named volumes", body: "ChromaDB data, cache, and logs survive container restarts." },
  { icon: User, title: "Non-root containers", body: "Both services run as a dedicated aria user, not root." },
  { icon: Server, title: "Restart policies", body: "Containers restart automatically on failure, configured at the Compose level." },
];

/**
 * Every claim here was explicitly confirmed as implemented before this
 * section was written — nothing here is inferred or aspirational.
 * LangGraph checkpointing is deliberately worded as workflow-level
 * state persistence via MemorySaver, not distributed/durable storage.
 */
export function ProductionEngineering() {
  return (
    <section id="production" className="container-page py-20 scroll-mt-20">
      <SectionHeader
        eyebrow="Production Engineering"
        title="Deployment is treated as part of the system, not an afterthought."
        subtitle="Two independently built containers, orchestrated by Compose, with the startup ordering and persistence a multi-service pipeline actually needs."
      />

      <div className="mt-10 rounded-xl border border-border bg-surface p-6 shadow-panel lg:p-10">
        <DeploymentDiagram />
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map(({ icon: Icon, title, body }) => (
          <Card key={title}>
            <Icon size={18} className="text-signal" strokeWidth={1.75} />
            <h3 className="mt-3 text-h3 font-semibold text-fg">{title}</h3>
            <p className="mt-2 text-body-sm text-fg-secondary">{body}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-6 bg-bg-secondary">
        <p className="text-body-sm text-fg-secondary">
          <span className="font-medium text-fg">Workflow checkpointing:</span>{" "}
          LangGraph's <code className="font-mono text-caption text-signal">MemorySaver</code> persists
          execution state during a run, allowing it to resume — this is
          workflow-level state persistence, not distributed or durable
          long-term storage.
        </p>
      </Card>
    </section>
  );
}
