import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-surface p-6 shadow-card transition-all duration-base hover:shadow-card-hover hover:border-border-strong",
        className
      )}
      {...props}
    />
  );
}
