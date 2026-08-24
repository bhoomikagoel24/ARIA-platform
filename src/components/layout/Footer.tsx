import { Github } from "lucide-react";
import { LINKS } from "@/constants/links";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-signal/40 to-transparent" />
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="font-mono text-caption uppercase tracking-wide text-fg-muted">
          ARIA — Autonomous Research Intelligence Agent
        </p>
        <a
          href={LINKS.githubProject}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-body-sm text-fg-secondary hover:text-signal transition-colors duration-micro"
        >
          <Github size={16} aria-hidden="true" />
          Source
        </a>
      </div>
    </footer>
  );
}
