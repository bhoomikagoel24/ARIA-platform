import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "signal" | "success" | "warning" | "error";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

const toneClasses: Record<Tone, string> = {
  neutral: "bg-bg-secondary text-fg-secondary",
  signal: "bg-signal-muted text-signal",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  error: "bg-error/10 text-error",
};

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-transparent px-2.5 py-1 text-caption font-mono uppercase tracking-wide",
        "transition-all duration-micro hover:border-signal/40 hover:-translate-y-0.5",
        toneClasses[tone],
        className
      )}
      {...props}
    />
  );
}
