import { useEffect, useState } from "react";

/**
 * Breakpoint-aware hook for behavior that CSS alone can't express
 * (e.g. "don't run the SVG execution animation below `lg`, show the
 * static diagram instead"). Purely layout responsiveness stays in
 * Tailwind classes — this is only for JS-level branching.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const listener = () => setMatches(media.matches);
    listener();
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
}

// Convenience wrappers matching the four-tier responsive strategy
export const useIsMobile = () => useMediaQuery("(max-width: 767px)");
export const useIsTablet = () => useMediaQuery("(min-width: 768px) and (max-width: 1023px)");
export const useIsLaptop = () => useMediaQuery("(min-width: 1024px) and (max-width: 1439px)");
export const useIsDesktop = () => useMediaQuery("(min-width: 1440px)");
export const usePrefersReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
