import { Github, Linkedin } from "lucide-react";
import { LINKS } from "@/constants/links";

export function Developer() {
  return (
    <section id="developer" className="border-t border-border py-16">
      <div className="container-page flex flex-col items-center gap-4 text-center">
        <p className="font-mono text-caption uppercase tracking-wide text-fg-muted">Built by</p>
        <h3 className="text-h2 font-semibold text-fg">{LINKS.name}</h3>
        <p className="max-w-md text-body-sm text-fg-secondary">
          AI systems engineering — agentic pipelines, LLM orchestration, and research automation.
        </p>
        <div className="mt-2 flex items-center gap-4 text-fg-muted">
          <a
            href={LINKS.githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-signal transition-colors duration-micro"
            aria-label="GitHub profile"
          >
            <Github size={18} />
          </a>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-signal transition-colors duration-micro"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
