import { SectionHeader } from "@/components/ui/SectionHeader";
import { LayeredStackDiagram } from "@/svg/architecture/LayeredStackDiagram";
import { ModuleDependencyGraph } from "@/svg/architecture/ModuleDependencyGraph";

export function ImplementationDetails() {
  return (
    <section id="implementation-details" className="container-page py-20 scroll-mt-20">
      <SectionHeader
        eyebrow="Implementation Details"
        title="How the codebase itself is organized."
        subtitle="A layered stack from UI down to external services, and the module dependency graph underneath it."
      />

      <div className="mt-10">
        <h3 className="text-h2 font-semibold text-fg">Layered architecture</h3>
        <div className="mt-6 rounded-xl border border-border bg-surface p-6 shadow-panel">
          <LayeredStackDiagram />
        </div>
      </div>

      <div className="mt-16">
        <h3 className="text-h2 font-semibold text-fg">Code architecture</h3>
        <p className="mt-2 max-w-2xl text-body-sm text-fg-secondary">
          Which modules depend on which. Agents sit at the center —
          they're the only layer that touches tools, memory, and
          schemas directly, which is what keeps a change to one tool
          from rippling through the whole codebase.
        </p>
        <div className="mt-6 rounded-xl border border-border bg-surface p-6 shadow-panel">
          <ModuleDependencyGraph />
        </div>
      </div>
    </section>
  );
}
