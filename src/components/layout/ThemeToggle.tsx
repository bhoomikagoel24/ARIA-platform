import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { mode: "light" as const, icon: Sun, label: "Light theme" },
  { mode: "system" as const, icon: Monitor, label: "System theme" },
  { mode: "dark" as const, icon: Moon, label: "Dark theme" },
];

export function ThemeToggle() {
  const { mode, setMode } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="flex items-center gap-0.5 rounded-full border border-border bg-bg-secondary p-0.5"
    >
      {OPTIONS.map(({ mode: optionMode, icon: Icon, label }) => (
        <button
          key={optionMode}
          role="radio"
          aria-checked={mode === optionMode}
          aria-label={label}
          onClick={() => setMode(optionMode)}
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-micro",
            mode === optionMode
              ? "bg-surface text-signal shadow-card"
              : "text-fg-muted hover:text-fg-secondary"
          )}
        >
          <Icon size={14} strokeWidth={2} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
