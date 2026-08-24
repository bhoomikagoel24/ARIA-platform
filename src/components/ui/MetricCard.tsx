interface MetricCardProps {
  value: string;
  label: string;
}

export function MetricCard({ value, label }: MetricCardProps) {
  return (
    <div className="rounded-md border border-border bg-surface px-4 py-3">
      <div className="font-mono text-h3 font-semibold text-fg">{value}</div>
      <div className="mt-1 text-caption text-fg-muted">{label}</div>
    </div>
  );
}
