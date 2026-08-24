import type { NavSectionId } from "@/types";

export interface NavItem {
  id: NavSectionId;
  label: string;
}

/**
 * Single source of truth for top-level navigation. The Navbar renders
 * this list and scroll-spies against matching section ids.
 *
 * Revised naming (supersedes the Module 1 suggested list):
 *   Overview | Architecture | Workflow | Intelligence | Memory |
 *   Reasoning | Implementation | Demo
 *
 * Mapping to content modules, for whoever builds each section:
 *   intelligence   -> Module 3B (Multi-Agent Intelligence Engine / Agents + Retrieval)
 *   reasoning      -> Module 3C (Cross-Paper Reasoning, Critic, Reliability)
 *   implementation -> Module 4 + 5 (Engineering Excellence + Implementation Blueprint)
 *
 * "Developer" is intentionally NOT in top nav — it still exists as the
 * final page section per Module 1 #18, reachable by scrolling and linked
 * from the Footer, but isn't promoted alongside the platform's own
 * architecture in primary navigation (project stays the hero).
 */
export const NAV_ITEMS: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "workflow", label: "Workflow" },
  { id: "intelligence", label: "Intelligence" },
  { id: "memory", label: "Memory" },
  { id: "reasoning", label: "Reasoning" },
  { id: "implementation", label: "Implementation" },
  { id: "demo", label: "Demo" },
];
