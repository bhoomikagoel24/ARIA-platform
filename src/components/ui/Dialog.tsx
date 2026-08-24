import * as RadixDialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  hideTitle?: boolean;
  size?: "default" | "large";
  children: ReactNode;
}

const sizeClasses = {
  default: "w-[min(90vw,480px)]",
  large: "w-[min(92vw,960px)]",
};

export function Dialog({ open, onOpenChange, title, hideTitle, size = "default", children }: DialogProps) {
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay
          className={cn(
            "fixed inset-0 z-overlay bg-black/40 backdrop-blur-sm",
            "data-[state=open]:animate-in data-[state=open]:fade-in data-[state=closed]:animate-out data-[state=closed]:fade-out"
          )}
        />
        <RadixDialog.Content
          className={cn(
            "fixed left-1/2 top-1/2 z-modal -translate-x-1/2 -translate-y-1/2",
            sizeClasses[size],
            "rounded-lg border border-border bg-surface p-6 shadow-panel focus:outline-none"
          )}
        >
          <div className="flex items-start justify-between">
            <RadixDialog.Title className={cn("text-h3 font-semibold text-fg font-mono", hideTitle && "sr-only")}>
              {title}
            </RadixDialog.Title>
            <RadixDialog.Close
              className={cn(
                "text-fg-muted hover:text-fg transition-colors duration-micro",
                hideTitle && "ml-auto"
              )}
              aria-label="Close"
            >
              <X size={18} />
            </RadixDialog.Close>
          </div>
          <div className={hideTitle ? "mt-1" : "mt-4"}>{children}</div>
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}
