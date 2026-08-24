import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { NAV_ITEMS } from "@/constants/navigation";
import type { NavSectionId } from "@/types";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

/**
 * Sticky nav. Becomes opaque/elevated after the hero, and highlights
 * the section currently in view via IntersectionObserver.
 *
 * Identity note: the active nav item and wordmark mark use the signal
 * accent deliberately — this is the shell's one splash of color, rather
 * than leaving every piece of chrome neutral grey. What this does NOT
 * do is claim any live/operational status (e.g. an "● Online" badge) —
 * this is a static frontend with no connected backend to report on, and
 * a fabricated status indicator would violate the same authenticity
 * rule that keeps fake metrics and fake loading states out of the site.
 *
 * Section content isn't built yet — this observes ids that will exist
 * once sections/*.tsx register themselves under these NAV_ITEMS ids.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<NavSectionId>("overview");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActive(visible[0].target.id as NavSectionId);
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-nav transition-all duration-base",
        scrolled ? "bg-bg/80 backdrop-blur-md border-b border-border" : "bg-transparent"
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Primary">
        <a href="#overview" className="flex items-center gap-2 text-h3 font-semibold tracking-tight text-fg">
          <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
          ARIA
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className="relative">
              <a
                href={`#${item.id}`}
                className={cn(
                  "relative block rounded-full px-3 py-1.5 text-body-sm transition-colors duration-micro",
                  active === item.id ? "text-signal" : "text-fg-muted hover:text-fg-secondary"
                )}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-signal-muted"
                    transition={{ duration: 0.24, ease: [0.4, 0, 0.2, 1] }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
