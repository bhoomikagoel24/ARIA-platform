import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { WalkthroughStep as WalkthroughStepData } from "@/constants/walkthrough";
import { ScreenshotFrame } from "./ScreenshotFrame";
import { scrollRevealViewport } from "@/animations/transitions";
import { cn } from "@/lib/utils";

/**
 * Deliberately compact — not full-viewport-height per step. Eight
 * full-screen sections back to back would make this the longest
 * scroll region on the entire site, right at the point a time-pressed
 * visitor is most likely to leave. Two-column layout keeps each step
 * to roughly one comfortable scroll's worth of content.
 */
export function WalkthroughStepCard({
  step,
  containerId,
  reversed,
}: {
  step: WalkthroughStepData;
  containerId: string;
  reversed?: boolean;
}) {
  return (
    <motion.div
      id={`${containerId}-${step.id}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={scrollRevealViewport}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="scroll-mt-32 py-10"
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className={cn(reversed && "lg:order-2")}>
          <span className="font-mono text-display font-semibold leading-none text-signal-muted">
            {String(step.stepNumber).padStart(2, "0")}
          </span>
          <h3 className="mt-2 text-h2 font-semibold text-fg">{step.title}</h3>
          <p className="mt-3 text-body text-fg-secondary">{step.sentence}</p>

          <div className="mt-5 space-y-2 font-mono text-body-sm">
            <div className="flex items-center gap-2 text-fg-muted">
              <span className="w-14 flex-shrink-0 text-caption uppercase tracking-wide">Input</span>
              <span className="text-fg-secondary">{step.input}</span>
            </div>
            <div className="flex items-center gap-2 text-fg-muted">
              <ArrowRight size={13} className="flex-shrink-0 text-signal" />
              <span className="w-14 flex-shrink-0 text-caption uppercase tracking-wide">Output</span>
              <span className="text-fg-secondary">{step.output}</span>
            </div>
          </div>

          <p className="mt-4 border-l-2 border-signal-muted pl-3 text-body-sm text-fg-secondary">
            {step.purpose}
          </p>
        </div>

        <div className={cn(reversed && "lg:order-1")}>
          <ScreenshotFrame src={step.screenshot} alt={`${step.title} — ${step.sentence}`} />
          {step.screenshotNote && (
            <p className="mt-2 text-caption text-fg-muted">{step.screenshotNote}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
