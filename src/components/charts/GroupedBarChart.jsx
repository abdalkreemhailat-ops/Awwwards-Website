import { useApp } from "../../context/AppContext";

function niceCeil(value) {
  if (value <= 0) return 1;
  const pow = 10 ** Math.floor(Math.log10(value));
  const n = value / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

const SPEND = "#CBD5E1";
const REVENUE = "#6366F1";

export default function GroupedBarChart({ items }) {
  const { t, fmt, language } = useApp();
  const rtl = language === "ar";
  const data = rtl ? [...items].reverse() : items;

  const W = 720;
  const H = 300;
  const pad = { top: 20, right: rtl ? 66 : 14, bottom: 54, left: rtl ? 14 : 66 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const max = niceCeil(Math.max(...data.map((d) => Math.max(d.spend, d.revenue)), 1));
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const slot = plotW / Math.max(data.length, 1);
  const barW = Math.min(26, Math.max(10, slot * 0.24));
  const gap = 6;
  const slotCenter = (index) => slot * index + slot / 2;



  if (!data.length) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-ink-500">
        {t("chart.noData")}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-4 text-xs text-ink-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: SPEND }} />
          {t("chart.spend")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: REVENUE }} />
          {t("chart.revenue")}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chart-svg h-auto w-full"
        role="img"
        aria-label={t("dashboard.chart.spendRevenue")}
      >
        {ticks.map((tick) => {
          const y = pad.top + plotH - tick * plotH;
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                x2={pad.left + plotW}
                y1={y}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
                strokeDasharray={tick === 0 ? "0" : "4 6"}
              />
              <text
                x={rtl ? pad.left + plotW + 8 : pad.left - 8}
                y={y + 4}
                textAnchor={rtl ? "start" : "end"}
                fontSize="11"
                fill="#94A3B8"
              >
                {fmt.number(max * tick, { notation: "compact", maximumFractionDigits: 1 })}
              </text>
            </g>
          );
        })}

        {data.map((item, index) => {
          const center = pad.left + slotCenter(index);
          const spendX = center - barW - gap / 2;
          const revenueX = center + gap / 2;
          const shortName = item.name.length > 18 ? `${item.name.slice(0, 17)}…` : item.name;

          return (
            <g key={`${item.name}-${index}`}>
              <rect
                x={spendX}
                y={pad.top + plotH - (item.spend / max) * plotH}
                width={barW}
                height={Math.max((item.spend / max) * plotH, 1)}
                rx="5"
                fill={SPEND}
              >
                <title>{`${item.name} — ${t("chart.spend")}: ${fmt.money(item.spend, { max: 0 })}`}</title>
              </rect>
              <rect
                x={revenueX}
                y={pad.top + plotH - (item.revenue / max) * plotH}
                width={barW}
                height={Math.max((item.revenue / max) * plotH, 1)}
                rx="5"
                fill={REVENUE}
              >
                <title>{`${item.name} — ${t("chart.revenue")}: ${fmt.money(item.revenue, { max: 0 })}`}</title>
              </rect>
              <text x={center} y={H - 28} textAnchor="middle" fontSize="11" fill="#64748B">
                {shortName}
              </text>
              <text
                x={center}
                y={H - 12}
                textAnchor="middle"
                fontSize="10"
                fill="#94A3B8"
              >
                {fmt.number(item.revenue, { notation: "compact", maximumFractionDigits: 1 })}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
