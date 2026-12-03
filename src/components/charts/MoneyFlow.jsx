import { useApp } from "../../context/AppContext";

export default function MoneyFlow({ metrics }) {
  const { t, fmt } = useApp();
  const rows = [
    { label: t("chart.revenue"), value: metrics.revenue, bar: "bg-brand-500", text: "text-ink-900" },
    { label: t("chart.productCost"), value: metrics.productCost, bar: "bg-amber-400", text: "text-ink-900" },
    { label: t("chart.adSpend"), value: metrics.spend, bar: "bg-slate-400", text: "text-ink-900" },
    {
      label: t("chart.profit"),
      value: metrics.grossProfit,
      bar: metrics.grossProfit < 0 ? "bg-rose-500" : "bg-emerald-500",
      text: metrics.grossProfit < 0 ? "text-rose-600" : "text-emerald-600",
    },
  ];
  const max = Math.max(...rows.map((row) => Math.abs(row.value)), 1);

  return (
    <div className="space-y-4">
      {rows.map((row) => (
        <div key={row.label}>
          <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
            <span className="font-medium text-ink-700">{row.label}</span>
            <span className={`font-semibold tabular-nums ${row.text}`}>
              {fmt.money(row.value, { max: 0 })}
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${row.bar} transition-all`}
              style={{ width: `${Math.max((Math.abs(row.value) / max) * 100, row.value === 0 ? 0 : 2)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
