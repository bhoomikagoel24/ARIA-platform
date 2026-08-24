# ARIA Website — Phase 0 Foundation

This is the engineering foundation every content module (Hero → Developer)
will be built on top of. No page content exists yet — only architecture,
tokens, shell, and conventions.

---

## 1. Project Architecture

```
aria-website/
├─ docs/                    Foundation + decision records (this file)
├─ public/                  Static files served as-is (favicon, robots.txt)
├─ src/
│  ├─ pages/                Route-level components (currently just Home)
│  ├─ layouts/               Page shells that compose layout components (RootLayout)
│  ├─ components/
│  │  ├─ layout/             Navbar, Footer, SkipLink, ThemeToggle — one-per-page structural pieces
│  │  └─ ui/                 Content-agnostic primitives — Button, Card, Badge, Tabs, Dialog…
│  ├─ features/              Stateful, reusable functionality — Architecture Explorer, Execution Simulator, Node Inspector
│  ├─ sections/               One file per IA section (Hero, Problem, Architecture, Agents…) — the actual page content
│  ├─ hooks/                  Cross-cutting React hooks (useMediaQuery, theme helpers)
│  ├─ lib/                    Framework-adjacent logic: utils.ts (cn), stores/ (Zustand)
│  ├─ utils/                  Pure, framework-free helper functions (formatting, math, id generation)
│  ├─ assets/                 Static binary assets: images, fonts
│  ├─ styles/                 tokens.css (design tokens) + globals.css (Tailwind entry, base styles)
│  ├─ animations/             Shared Framer Motion variants + transition presets
│  ├─ icons/                  Custom icons not covered by lucide-react (expected to stay near-empty)
│  ├─ svg/                    Handcrafted architecture/workflow diagrams as components
│  │  ├─ architecture/  workflow/  memory/  reliability/
│  ├─ context/                 React Context providers (ThemeContext)
│  ├─ constants/               Static config: navigation, later content constants
│  └─ types/                   Shared TypeScript types (ArchitectureNode, EngineeringDecision…)
```

**Why `sections/` and `features/` and `components/ui/` are three different folders,
not one `components/`:** they sit at three different levels of reuse and statefulness.
A `ui/` component (Button) has no opinion about ARIA at all. A `feature`
(Execution Simulator) has real internal state and could appear inside more
than one section. A `section` (Hero) is a one-off slice of the page — it composes
the other two but is never itself imported elsewhere. Collapsing these into
one folder is exactly the kind of thing that becomes unmaintainable once
18 sections and a dozen features exist.

Every folder above (except `svg/architecture` etc. subfolders) already has
either a real file or a `README.md` explaining its responsibility in place —
nothing is an unexplained empty folder.

---

## 2. Technology Stack & Justification

| Technology | Why |
|---|---|
| **React 18** | Component model fits the "many independent, interactive diagram/agent modules" nature of this site. |
| **Vite** (over Next.js) | This is a single-page, entirely client-rendered, highly interactive showcase (SVG execution simulation, scroll-driven reveals, in-memory pipeline state). Nothing here needs server rendering, data fetching per request, or auth — the things Next.js earns its complexity with. Vite gives fast HMR while iterating on many animated diagrams, and produces a static build deployable to any CDN with no server. If a future module genuinely needs SSR for SEO on deep-link routes, that's a deliberate, revisitable decision — not the default. |
| **TypeScript** | The site models real structured objects from ARIA itself (`ResearchPlan`, `PaperSummary`, `ArchitectureNode`). Typing those catches mismatches between what a diagram claims and what the data shape actually is. |
| **Tailwind CSS** | Utility classes map directly onto the design tokens (`bg-surface`, `text-fg-muted`, `rounded-lg`) — this keeps ~18 sections visually consistent without a sprawling custom CSS file per section. |
| **Framer Motion** | The spec (Modules 3D, 7) requires animation that communicates *state* — node status, data packets traveling along paths, execution sequences. Framer Motion's variants/AnimatePresence model matches "this node is now `running`" far better than CSS keyframes alone. |
| **Zustand** | Reserved for feature-level state that many unrelated components need to read/write without prop drilling — specifically the future execution simulator (node status, active node, run state) shared across the diagram, timeline, and inspector panel. **Theme stays in React Context**, deliberately not Zustand: it changes rarely (one user click) and has few consumers, so Context is simpler and avoids adding a dependency for something this small. Two different tools for two different state shapes, not one tool for everything. |
| **lucide-react** | Matches the "never use emojis, use professional SVG icon sets" rule (Module 0/6) and is tree-shakeable. |
| **React Router** | Included now, used minimally (just `/`), so a future standalone route (e.g. a dedicated Module 9 code explorer deep-dive) doesn't require restructuring. No routes exist yet beyond Home. |
| **shadcn/ui pattern (via Radix primitives directly)** | Rather than pulling in the shadcn CLI/generated files, we depend on `@radix-ui/react-*` directly and wrap them in `components/ui/`. Same accessibility benefit (unstyled, accessible Dialog/Tabs/Tooltip/Accordion primitives) with less generated boilerplate to maintain, since every one of these will be heavily restyled anyway. |
| **Recharts** | Justified specifically for Module 3C's reasoning-metrics dashboard and Module 3D/Performance Dashboard — real numeric data (confidence, grounding score) rendered as minimal, on-brand charts, not decoration. |

---

## 3. Design Token System

Implemented in `src/styles/tokens.css`, consumed through `tailwind.config.ts`.
No component may hardcode a hex value, pixel size, or duration — everything
routes through a token.

- **Color** — light theme uses a warm-neutral `#FAFAF9` background (not stark
  white, to reduce glare across long technical reading) and a cool
  signal-blue accent (`#2F55D4` light / `#5B84FF` dark). The accent is named
  `--color-signal` rather than `--color-primary`, because ARIA's job is
  extracting signal from noisy literature — the one deliberately-chosen
  identity detail within an otherwise tightly-specified palette.
- **Typography** — Inter for UI text; **JetBrains Mono** for anything
  representing real system output (schema panels, execution logs, metrics,
  node IDs) in Modules 3D/5/9 — a genuine functional need, not decoration.
  Full scale: display / h1 / h2 / h3 / body / body-sm / caption.
- **Spacing** — strict 8pt scale (8/16/24/32/40/48/64/96/128px).
- **Radius** — sm(6) / md(10) / lg(16) / xl(24) / full.
- **Shadow** — `card`, `card-hover`, `panel`, `glow` — each defined once per theme.
- **Motion durations** — named by *intent*, matching Module 7's rule that
  every animation must map to something the system is doing: `micro` (hover
  feedback, 120ms), `base` (panel open/close, 240ms), `slow` (section
  reveals, 480ms), `execution` (node activation / data-packet travel, 800ms).
- **Z-index** — base / dropdown / nav / overlay / modal / toast, six named
  layers instead of arbitrary numbers.
- **Breakpoints** — sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536, aligned
  to the four-tier Mobile/Tablet/Laptop/Desktop model (see §8).

Both themes are hand-tuned independently — dark mode is not `light colors
inverted`, e.g. the signal accent shifts to a brighter `#5B84FF` to hold
contrast against a near-black surface rather than reusing the light value.

`prefers-reduced-motion` is handled **at the token layer**: all four duration
variables collapse to `0ms` under that media query, so components that
correctly use the duration tokens get reduced motion for free.

---

## 4. Global Layout

- **`ThemeProvider`** (Context) wraps the app; resolves `light` / `dark` /
  `system`, persists the explicit choice to `localStorage`, and re-resolves
  automatically if `system` is selected and the OS theme changes.
- An inline blocking script in `index.html` applies the resolved theme
  class before React mounts, preventing a flash-of-wrong-theme on load.
- **`RootLayout`** = `SkipLink` + sticky `Navbar` + `<main>` slot + `Footer`.
  This file will not change as content modules are added — sections are
  injected as children of `<main>`.
- **`Navbar`** goes from transparent to a blurred, elevated bar after 24px
  of scroll, and highlights the active section via `IntersectionObserver`
  (not scroll-offset math) against the ids in `constants/navigation.ts`.
- **`Footer`** ships intentionally empty of developer content until that
  module is explicitly approved (Module 0/8: project is always the hero).
- Scroll behavior is smooth (`scroll-behavior: smooth` at the `html` level)
  for the in-page nav anchors described in Module 1.

---

## 5. Component Library — Architecture (not yet implemented)

Defined as a contract, deliberately not built out yet:

**`components/ui/`** (content-agnostic primitives)
Button (primary/secondary/ghost/icon), Card, Badge/StatusIndicator, Tabs,
Accordion, Dialog, Tooltip, SectionHeader, MetricCard, Timeline (generic),
ExpandablePanel, SvgContainer (handles responsive scaling + dark-mode
context for every diagram).

**`features/`** (stateful, cross-section)
Architecture Explorer (Module 3D), Execution Simulator (Module 3D/7),
Node Inspector Panel (Module 3D/5), Memory Graph, Reliability Dashboard,
Reasoning Metrics Dashboard (Module 3C).

**`sections/`** (one per Module 1 IA entry)
Hero, Problem, WhyAria, Architecture, Workflow, Agents, Memory, Retrieval,
CrossPaperReasoning, Reliability, EngineeringChallenges, DesignDecisions,
TechStack, SourceArchitecture, PerformanceDashboard, Highlights, Demo,
Developer — filenames will match this list exactly when built.

Every `ui/` component will accept only tokens/variants as props (e.g.
`<Badge variant="running">`) — never a raw color or size.

---

## 6. Animation System

`src/animations/variants.ts` and `transitions.ts` hold the only Framer Motion
variant objects in the project:

- `fadeUp` / `fadeIn` / `staggerContainer` — standard scroll reveals.
- `nodeStatusScale` — drives every architecture node's `idle → running →
  completed / failed / retrying` visual state (Module 3D, 7).
- `packetTravel` — the "data visibly moving along a connector" pattern
  required in Module 7, built on CSS motion-path (`offsetDistance`) rather
  than manually animated `x`/`y`, so it can follow any curved SVG connector.
- `scrollRevealViewport` — one shared "20% visible, animate once" threshold
  so sections don't reveal at inconsistent scroll points.

Sections/features import these rather than writing bespoke animation
objects, so "every animation communicates execution" stays enforceable —
a reviewer can grep for one-off `transition={{...}}` objects to catch drift.

---

## 7. SVG Strategy

- Diagrams are **React components**, not static `.svg` files and not
  Mermaid — required for per-theme color, hover/click interactivity, and
  Framer Motion-driven path animation.
- Location: `src/svg/<domain>/<DiagramName>.tsx` — `architecture/`,
  `workflow/`, `memory/`, `reliability/` map to the modules that need them.
- Naming: `PascalCase` matching the diagram's subject, e.g.
  `LangGraphExecutionGraph.tsx`, `AdaptiveRetrievalFlow.tsx`,
  `CircuitBreakerFlow.tsx` — never `Diagram1.tsx`.
- Responsiveness: every diagram is wrapped in the future `SvgContainer` ui
  component using a `viewBox`-based scalable approach, never a fixed
  pixel width — so it can go from a full horizontal pipeline on desktop
  to a vertical stack on mobile via a layout prop, without two separate
  drawings.
- Dark mode: diagrams use `currentColor` and token-driven CSS variables
  for strokes/fills — never a hardcoded hex — so they repaint automatically
  on theme change with no JS.
- Animation: node activation and connector "flow" states are driven by the
  shared `nodeStatusScale` / `packetTravel` variants, not diagram-specific
  animation code, so all diagrams move consistently.

---

## 8. Responsive Strategy

| Tier | Range | Behavior |
|---|---|---|
| Mobile | < 640px | Single-column, vertical execution flow instead of horizontal diagrams; simplified/guided walkthrough per Module 3D; heavier animations degrade to simpler fades. |
| Tablet | 640–1023px | Condensed/layered architecture views; two-column where it fits; still touch-first interaction. |
| Laptop | 1024–1439px | Primary target — full interactive architecture, side-by-side layouts as specified in Module 2's Hero split. |
| Desktop | ≥ 1440px | Same as laptop with more breathing room; content max-width capped (`container-page`, 1200px) so lines don't over-stretch on very wide screens. |

Rule from Module 1/3D: **layout changes, information never disappears.**
A diagram that's horizontal on laptop becomes vertical on mobile — it does
not lose nodes or explanatory text.

---

## 9. Accessibility Strategy

Baseline every module must meet:

- Visible focus ring (`:focus-visible`, token-driven, 2px signal-colored)
  on every interactive element — buttons, nav links, diagram nodes.
- Skip-to-content link present on every page (`SkipLink`).
- Color is never the only signal — e.g. node status uses shape/icon +
  label, not just a colored dot (relevant once `Badge`/status indicators
  are built).
- `prefers-reduced-motion` respected at the token layer (see §3) — no
  component needs its own check as long as it uses the duration tokens.
- Semantic landmarks: `<header>`, `<main>`, `<footer>`, `<nav aria-label>`.
- All icons are `aria-hidden` when decorative; interactive icon-only
  buttons (theme toggle) carry `aria-label`.
- Contrast: token pairs (`fg` on `bg`, `fg-secondary` on `bg-secondary`)
  are chosen to clear WCAG AA at body-text sizes in both themes.
- Keyboard parity: anything hoverable (architecture node detail, tooltips)
  must also open on focus — this is a requirement for `features/` built
  later, not just a nice-to-have.

---

## 10. Implementation Roadmap

Foundation (this document) is Phase 0. Proposed build order once approved,
matching your original module sequence:

1. **Hero, Problem, Why ARIA** (Module 2) — first content, establishes
   real typography/spacing/motion in practice against the tokens above.
2. **Architecture + LangGraph diagrams, Workflow timeline** (Module 3A) —
   first `svg/architecture` and `svg/workflow` diagrams, first use of
   `nodeStatusScale`.
3. **Agents, Adaptive Retrieval, Semantic Memory** (Module 3B) — first
   `features/` components with real internal state.
4. **Cross-Paper Reasoning, Critic, Reliability Engineering** (Module 3C).
5. **Interactive System Explorer / execution simulator** (Module 3D) —
   first real use of `pipelineStore` (Zustand).
6. **Engineering Excellence: decisions, challenges, principles** (Module 4).
7. **Project Implementation Blueprint** (Module 5) — schema/data-flow/
   module-relationship visuals.
8. **Code Architecture Explorer** (Module 9) — dependency/folder graphs.
9. **Remaining sections**: Performance Dashboard, Highlights, Demo,
   Developer (Module 1's #15–18).
10. **Motion pass** (Module 7) — audit every section against the shared
    animation system once all content exists.
11. **Perfection audit** (Module 8) then **final world-class review**
    (Module 10) — run both rubrics against the finished site and fix
    anything scoring below the bar before calling it done.

No module beyond this foundation will be started until you approve it.
