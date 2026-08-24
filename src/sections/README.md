# sections

One file per top-level IA section from Module 1 (Hero, Problem, WhyAria,
Architecture, Workflow, Agents, Memory, Retrieval, CrossPaperReasoning,
Reliability, EngineeringChallenges, DesignDecisions, TechStack,
SourceArchitecture, PerformanceDashboard, Highlights, Demo, Developer).

Each section:
- owns its own copy and layout,
- composes components from ui/ and features/,
- registers a matching id from constants/navigation.ts for scroll-spy.

Sections are assembled in pages/Home.tsx in the exact order defined by
Module 1. No section imports another section.
