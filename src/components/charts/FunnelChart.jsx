import { useApp } from "../../context/AppContext";

const BAR_COLORS = ["bg-brand-500", "bg-brand-400", "bg-emerald-500"];

export default function FunnelChart({ steps }) {
  const { fmt } = useApp();
  const top = Math.max(steps[0]?.value || 0, 1);

  return (
    <div className="space-y-4">
      {steps.map((step, index) => {
        const ratio = step.value / top;
        const width = Math.max(ratio * 100, step.value > 0 ? 3 : 0);
        return (
          <div key={step.label}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium text-ink-700">{step.label}</span>
              <span className="tabular-nums text-ink-900">
                <span className="font-semibold">{fmt.int(step.value)}</span>
                {index > 0 ? (
                  <span className="ms-2 text-xs text-ink-500">{fmt.pct(ratio * 100, { max: 1 })}</span>
                ) : null}
              </span>
            </div>
            <div className="h-8 w-full overflow-hidden rounded-lg bg-slate-100">
              <div
                className={`h-full rounded-lg ${BAR_COLORS[index % BAR_COLORS.length]} transition-all`}
                style={{ width: `${width}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
