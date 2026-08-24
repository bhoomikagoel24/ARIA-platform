import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";

const METRIC_FIELDS = [
  { name: "Grounding", value: 72 },
  { name: "Reasoning Depth", value: 68 },
  { name: "Trend Quality", value: 75 },
  { name: "Gap Analysis", value: 61 },
  { name: "Hallucination Risk", value: 24 },
];

/** Default export required for React.lazy() in PerformanceDashboard.tsx */
export default function MetricsBarChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={METRIC_FIELDS} layout="vertical" margin={{ left: 24 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
        <XAxis type="number" domain={[0, 100]} stroke="var(--color-fg-muted)" fontSize={11} />
        <YAxis type="category" dataKey="name" stroke="var(--color-fg-muted)" fontSize={11} width={110} />
        <Tooltip
          contentStyle={{
            background: "var(--color-surface-raised)",
            border: "1px solid var(--color-border)",
            borderRadius: 8,
            fontSize: 12,
          }}
        />
        <Bar dataKey="value" fill="var(--color-signal)" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
