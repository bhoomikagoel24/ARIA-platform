import { motion } from "framer-motion";
import { scrollRevealViewport } from "@/animations/transitions";

const LAYERS = [
  { label: "Application", detail: "Streamlit UI" },
  { label: "Workflow Orchestration", detail: "LangGraph StateGraph" },
  { label: "Agents", detail: "Planner · Research · Summarizer · Synthesis · Critic · Formatter" },
  { label: "Tool Layer", detail: "LangChain tools, validators, search utilities" },
  { label: "Semantic Memory", detail: "ChromaDB + Sentence Transformers" },
  { label: "LLM Layer", detail: "Gemini 2.5 Flash · Groq 3.3 70B fallback" },
  { label: "Reliability Layer", detail: "Retry, circuit breaker, caching, rate limiting, logging" },
  { label: "External Sources", detail: "arXiv · Semantic Scholar" },
];

/** A real connected stack, not a plain list — each layer only talks to its neighbors. */
export function LayeredStackDiagram() {
  const rowH = 46;
  const height = LAYERS.length * rowH;

  return (
    <svg viewBox={`0 0 480 ${height}`} className="w-full" role="img" aria-label="Layered system architecture from application down to external services">
      {LAYERS.map((layer, i) => {
        const y = i * rowH;
        return (
          <g key={layer.label}>
            {i > 0 && (
              <motion.line
                x1={60}
                y1={y}
                x2={60}
                y2={y + 4}
                stroke="var(--color-border-strong)"
                strokeWidth={1.5}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={scrollRevealViewport}
                transition={{ duration: 0.25, delay: i * 0.08 }}
              />
            )}
            <motion.rect
              x={4}
              y={y + 6}
              width={472}
              height={rowH - 12}
              rx={8}
              fill="var(--color-surface)"
              stroke="var(--color-border-strong)"
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={scrollRevealViewport}
              transition={{ duration: 0.3, delay: i * 0.08 }}
            />
            <text x={16} y={y + rowH / 2 + 2} fontSize="11" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--color-signal)">
              {layer.label}
            </text>
            <text x={140} y={y + rowH / 2 + 2} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--color-fg-secondary)">
              {layer.detail}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
