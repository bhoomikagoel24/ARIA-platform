/**
 * Shared domain types. These model ARIA's *own* pipeline objects
 * (ResearchPlan, PaperSummary, etc.) so that content modules (3A–3D, 5)
 * can render real structured data through the same shapes rather than
 * ad hoc props per component.
 */

export type NavSectionId =
  | "overview"
  | "architecture"
  | "workflow"
  | "intelligence"
  | "memory"
  | "reasoning"
  | "implementation"
  | "demo";

export type ExecutionNodeStatus =
  | "idle"
  | "running"
  | "completed"
  | "waiting"
  | "failed"
  | "retrying";

export interface ArchitectureNode {
  id: string;
  title: string;
  purpose: string;
  responsibilities: string[];
  input: string;
  output: string;
  engineeringNotes: string;
  status: ExecutionNodeStatus;
}

export interface EngineeringDecision {
  id: string;
  technology: string;
  problem: string;
  decision: string;
  benefits: string[];
  tradeoffs: string[];
}

export interface EngineeringChallenge {
  id: string;
  title: string;
  rootCause: string;
  solution: string;
  impact: string;
}

export type ThemeMode = "light" | "dark" | "system";
