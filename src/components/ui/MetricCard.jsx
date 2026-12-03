import { cn } from "../../lib/cn";
import StatusChip from "./StatusChip";

export default function MetricCard({ label, value, hint, tone, className, valueClassName }) {
  const unavailable = value === null || value === undefined || value === "—";

  return (
    <div className={cn("card p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">{label}</p>
        {tone ? <StatusChip tone={tone} /> : null}
      </div>
      <p
        className={cn(
          "mt-2.5 text-2xl font-bold tracking-tight",
          unavailable ? "text-ink-400" : "text-ink-900",
          valueClassName
        )}
      >
        {value}
      </p>
      {hint ? <p className="mt-1.5 text-xs leading-relaxed text-ink-500">{hint}</p> : null}
    </div>
  );
}
