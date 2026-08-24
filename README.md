# ARIA — Website

The official showcase site for [ARIA](https://github.com/bhoomikagoel24/agentic-ai-research-system) — an autonomous multi-agent research intelligence system built with LangGraph, persistent semantic memory, and cross-paper reasoning.

**Live site:** [_ARIA-platform_](https://aria-platform-five.vercel.app/)

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · Zustand · Radix UI

See [`docs/FOUNDATION.md`](docs/FOUNDATION.md) for the full architecture decisions and rationale behind every technology choice.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs a static build to `dist/` — no server required.

## Project structure

```
src/
├─ sections/     One file per page section (Hero, Architecture, Reasoning...)
├─ features/     Stateful interactive pieces (execution simulator, walkthrough, node inspector)
├─ components/   ui/ (design-system primitives) + layout/ (nav, footer)
├─ svg/          Hand-built architecture/workflow diagrams as React components
├─ constants/    Navigation, links, and content data (single source of truth)
└─ styles/       Design tokens (colors, spacing, motion) as CSS variables
```

## Notes on content accuracy

Every diagram, metric, and screenshot on this site is built from confirmed, real implementation details — nothing is invented for effect. Where real data wasn't available (e.g. a specific metric or a paper URL), the site says so explicitly rather than filling the gap with something that looks real but isn't.
