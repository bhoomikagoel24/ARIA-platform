import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { WALKTHROUGH_STEPS } from "@/constants/walkthrough";
import { cn } from "@/lib/utils";

/**
 * Highlights the step currently in view via IntersectionObserver — the
 * same mechanism the Navbar already uses for scroll-spy, not scroll-
 * jacking or a forced animation timeline. Desktop: vertical rail
 * sticky at the section's side. Mobile: compact horizontal bar (see
 * className splits below).
 */
export function WalkthroughProgress({ containerId }: { containerId: string }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const elements = WALKTHROUGH_STEPS.map((s) => document.getElementById(`${containerId}-${s.id}`)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const id = visible[0].target.id.replace(`${containerId}-`, "");
          const idx = WALKTHROUGH_STEPS.findIndex((s) => s.id === id);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [containerId]);

  const progressPercent = ((activeIndex + 1) / WALKTHROUGH_STEPS.length) * 100;

  return (
    <>
      {/* Desktop: sticky vertical rail */}
      <div className="sticky top-24 hidden self-start lg:block" aria-hidden="true">
        <div className="relative pl-4">
          <div className="absolute left-0 top-0 h-full w-px bg-border" />
          <motion.div
            className="absolute left-0 top-0 w-px bg-signal"
            initial={{ height: 0 }}
            animate={{ height: `${progressPercent}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
          <ul className="space-y-6">
            {WALKTHROUGH_STEPS.map((step, i) => (
              <li key={step.id} className="flex items-center gap-3">
                <span
                  className={cn(
                    "font-mono text-caption transition-colors duration-micro",
                    i === activeIndex ? "text-signal font-semibold" : "text-fg-muted"
                  )}
                >
                  {String(step.stepNumber).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "whitespace-nowrap text-body-sm transition-colors duration-micro",
                    i === activeIndex ? "text-fg" : "text-fg-muted"
                  )}
                >
                  {step.title}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile: sticky compact horizontal progress bar */}
      <div className="sticky top-16 z-dropdown -mx-4 mb-6 bg-bg/90 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div className="flex items-center justify-between text-caption font-mono text-fg-muted">
          <span>
            Step {activeIndex + 1} of {WALKTHROUGH_STEPS.length}
          </span>
          <span className="text-signal">{WALKTHROUGH_STEPS[activeIndex]?.title}</span>
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-bg-secondary">
          <motion.div
            className="h-full bg-signal"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        </div>
      </div>
    </>
  );
}
