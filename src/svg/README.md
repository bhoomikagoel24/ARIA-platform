# svg

Handcrafted architecture/workflow diagrams as React components (not
static .svg files, not Mermaid) — see docs/FOUNDATION.md "SVG Strategy"
for the full rationale, naming convention and dark-mode approach.

Subfolders map to the diagrams each content module needs:
- architecture/  -> Module 3A system + LangGraph diagrams
- workflow/      -> Module 3A pipeline timeline, Module 5 data flow
- memory/        -> Module 3B memory workflow, vector pipeline
- reliability/   -> Module 3C caching/retry/circuit-breaker/fallback
