import { LuBookOpen, LuDatabase, LuInfo, LuLock, LuSparkles } from "react-icons/lu";
import { useApp } from "../context/AppContext";

const FORMULAS = [
  { label: "metric.ctr.full", formula: "(clicks ÷ impressions) × 100" },
  { label: "metric.cpc.full", formula: "spend ÷ clicks" },
  { label: "metric.cpa.full", formula: "spend ÷ conversions" },
  { label: "metric.roas.full", formula: "revenue ÷ spend" },
  { label: "metric.cvr", formula: "(conversions ÷ clicks) × 100" },
  { label: "metric.grossProfit", formula: "revenue − ad spend − product cost" },
  { label: "metric.profitMargin", formula: "(gross profit ÷ revenue) × 100" },
  { label: "metric.aov", formula: "revenue ÷ conversions" },
];

function InfoCard({ icon: Icon, title, children, accent = "bg-brand-50 text-brand-600" }) {
  return (
    <section className="card p-5">
      <div className="flex items-center gap-2.5">
        <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${accent}`}>
          <Icon className="h-4 w-4" />
        </span>
        <h2 className="text-base font-semibold text-ink-900">{title}</h2>
      </div>
      <div className="mt-3 space-y-2 text-sm leading-relaxed text-ink-500">{children}</div>
    </section>
  );
}

export default function Methodology() {
  const { t } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
          {t("method.title")}
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-500">{t("method.subtitle")}</p>
      </div>

      <section className="card overflow-hidden">
        <div className="border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <LuBookOpen className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-ink-900">{t("method.formulas")}</h2>
              <p className="text-xs text-ink-500">{t("method.formulasSub")}</p>
            </div>
          </div>
        </div>
        <div className="divide-y divide-slate-100">
          {FORMULAS.map((row) => (
            <div
              key={row.label}
              className="flex flex-col gap-1.5 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <span className="text-sm font-medium text-ink-700">{t(row.label)}</span>
              <code
                dir="ltr"
                className="w-fit rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-ink-700"
              >
                {row.formula}
              </code>
            </div>
          ))}
        </div>
        <p className="flex items-start gap-2 border-t border-slate-100 px-5 py-3 text-xs text-ink-500">
          <LuInfo className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {t("method.formula.note")}
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <InfoCard icon={LuDatabase} title={t("method.dataTitle")}>
          <p>{t("method.dataBody")}</p>
        </InfoCard>

        <InfoCard icon={LuLock} title={t("method.privacyTitle")} accent="bg-emerald-50 text-emerald-600">
          <p>{t("method.privacyBody")}</p>
        </InfoCard>

        <InfoCard icon={LuSparkles} title={t("method.aiTitle")}>
          <p>{t("method.aiBody")}</p>
        </InfoCard>

        <section className="card p-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <LuInfo className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-ink-900">{t("method.benchmarks")}</h2>
              <p className="text-xs text-ink-500">{t("method.benchmarksSub")}</p>
            </div>
          </div>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-600">
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              {t("method.ctrRule")}
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              {t("method.roasRule")}
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              {t("method.cvrRule")}
            </li>
            <li className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
              {t("method.marginRule")}
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
