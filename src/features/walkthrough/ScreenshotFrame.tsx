import { useState } from "react";
import { ImageOff, Maximize2 } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";

/**
 * No real screenshots exist yet for any step. This renders an honest
 * placeholder rather than a fabricated mockup — same pattern used
 * everywhere else on this site. The moment a real `screenshot` path is
 * added to a step in walkthrough.ts, this automatically becomes a real
 * image with click-to-expand, no other code changes needed.
 */
export function ScreenshotFrame({ src, alt }: { src?: string; alt: string }) {
  const [expanded, setExpanded] = useState(false);

  if (!src) {
    return (
      <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border-strong bg-bg-secondary text-fg-muted">
        <ImageOff size={22} />
        <span className="text-caption font-mono">Screenshot pending</span>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => setExpanded(true)}
        className="group relative block w-full overflow-hidden rounded-lg border border-border shadow-card transition-all duration-base hover:shadow-card-hover"
        aria-label={`Expand screenshot: ${alt}`}
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" className="w-full" />
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-micro group-hover:bg-black/20 group-hover:opacity-100">
          <Maximize2 size={20} className="text-white" />
        </div>
      </button>

      <Dialog open={expanded} onOpenChange={setExpanded} title={alt} hideTitle size="large">
        <img src={src} alt={alt} className="w-full rounded-md" />
      </Dialog>
    </>
  );
}
