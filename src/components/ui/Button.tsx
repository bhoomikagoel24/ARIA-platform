import { ButtonHTMLAttributes, AnchorHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-signal text-signal-fg hover:opacity-90 shadow-card hover:shadow-card-hover hover:-translate-y-0.5",
  secondary:
    "bg-transparent border border-border-strong text-fg hover:border-signal hover:text-signal",
  ghost: "bg-transparent text-fg-secondary hover:text-fg hover:bg-bg-secondary",
};

const baseClasses =
  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-body-sm font-medium transition-all duration-micro disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:opacity-40";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

/**
 * Real navigation, not a decorative button: when `href` is supplied,
 * this renders an <a> (so GitHub/LinkedIn links actually work) instead
 * of a <button> that looks clickable but does nothing.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", className, ...props }, ref) => (
    <button ref={ref} className={cn(baseClasses, variantClasses[variant], className)} {...props} />
  )
);
Button.displayName = "Button";

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
}

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
  ({ variant = "primary", className, ...props }, ref) => (
    <a ref={ref} className={cn(baseClasses, variantClasses[variant], className)} {...props} />
  )
);
LinkButton.displayName = "LinkButton";
