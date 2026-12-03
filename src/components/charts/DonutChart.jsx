import { useApp } from "../../context/AppContext";

const COLORS = ["#1877F2", "#DB2777", "#10B981", "#F59E0B", "#8B5CF6"];

export default function DonutChart({ slices, centerLabel }) {
  const { t, fmt } = useApp();
  const total = slices.reduce((sum, s) => sum + s.value, 0);

  if (!total) {
    return (
      <div className="flex h-56 items-center justify-center text-sm text-ink-500">
        {t("chart.noData")}
      </div>
    );
  }

  const r = 68;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-center">
      <div className="relative h-44 w-44 shrink-0">
        <svg viewBox="0 0 180 180" className="h-full w-full -rotate-90" role="img" aria-label={t("dashboard.chart.platform")}>
          <circle cx="90" cy="90" r={r} fill="none" stroke="#F1F5F9" strokeWidth="24" />
          {slices.map((slice, index) => {
            const fraction = slice.value / total;
            const dash = fraction * circumference;
            const element = (
              <circle
                key={slice.label}
                cx="90"
                cy="90"
                r={r}
                fill="none"
                stroke={slice.color || COLORS[index % COLORS.length]}
                strokeWidth="24"
                strokeDasharray={`${Math.max(dash - 1.5, 0)} ${circumference}`}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
              >
                <title>{`${slice.label}: ${fmt.money(slice.value, { max: 0 })}`}</title>
              </circle>
            );
            offset += dash;
            return element;
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[11px] font-medium uppercase tracking-wide text-ink-500">
            {centerLabel}
          </span>
          <span className="mt-1 text-lg font-bold tracking-tight text-ink-900">
            {fmt.money(total, { max: 0 })}
          </span>
        </div>
      </div>

      <ul className="w-full space-y-2.5 sm:w-auto sm:min-w-[9rem]">
        {slices.map((slice, index) => (
          <li key={slice.label} className="flex items-center justify-between gap-4 text-sm">
            <span className="flex items-center gap-2 text-ink-700">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: slice.color || COLORS[index % COLORS.length] }}
              />
              {slice.label}
            </span>
            <span className="font-semibold tabular-nums text-ink-900">
              {fmt.pct((slice.value / total) * 100, { max: 0 })}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
