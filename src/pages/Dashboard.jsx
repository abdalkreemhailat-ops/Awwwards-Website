import { Link } from "react-router-dom";
import { LuArrowRight, LuPlus, LuSparkles, LuTarget, LuTrendingUp, LuWallet } from "react-icons/lu";
import { useApp } from "../context/AppContext";
import { analyzePortfolio } from "../lib/analysis";
import { computeMetrics, computePortfolio } from "../lib/calc";
import { cn } from "../lib/cn";
import AnalysisPanel from "../components/AnalysisPanel";
import CampaignTable from "../components/CampaignTable";
import DonutChart from "../components/charts/DonutChart";
import GroupedBarChart from "../components/charts/GroupedBarChart";

const PLATFORM_COLORS = { facebook: "#1877F2", instagram: "#DB2777", google: "#10B981" };

function Kpi({ icon: Icon, label, value, hint, accent, valueClass }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">{label}</p>
        <span className={cn("inline-flex h-8 w-8 items-center justify-center rounded-lg", accent)}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className={cn("mt-3 text-2xl font-bold tracking-tight text-ink-900", valueClass)}>{value}</p>
      <p className="mt-1 text-xs text-ink-500">{hint}</p>
    </div>
  );
}

function EmptyState() {
  const { t, loadSamples } = useApp();
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
        <LuSparkles className="h-6 w-6" />
      </span>
      <h2 className="mt-4 text-lg font-semibold text-ink-900">{t("dashboard.empty.title")}</h2>
      <p className="mt-1 max-w-md text-sm leading-relaxed text-ink-500">{t("dashboard.empty.body")}</p>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <button type="button" onClick={loadSamples} className="btn-outline">
          {t("campaigns.loadSamples")}
        </button>
        <Link to="/analyze" className="btn-primary">
          <LuPlus className="h-4 w-4" />
          {t("dashboard.empty.cta")}
        </Link>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { t, fmt, language, currency, campaigns } = useApp();

  if (!campaigns.length) {
    return (
      <div className="space-y-6">
        <PageHeader />
        <EmptyState />
      </div>
    );
  }

  const portfolio = computePortfolio(campaigns);
  const insights = analyzePortfolio(campaigns, language, currency, t);

  const bySpend = [...campaigns].sort(
    (a, b) => computeMetrics(b).spend - computeMetrics(a).spend
  );
  const chartItems = bySpend.slice(0, 6).map((campaign) => {
    const m = computeMetrics(campaign);
    return { name: campaign.name, spend: m.spend, revenue: m.revenue };
  });

  const platformTotals = campaigns.reduce((acc, campaign) => {
    const spend = computeMetrics(campaign).spend;
    acc[campaign.platform] = (acc[campaign.platform] || 0) + spend;
    return acc;
  }, {});
  const slices = Object.entries(platformTotals)
    .filter(([, value]) => value > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([platform, value]) => ({
      label: t(`platform.${platform}`),
      value,
      color: PLATFORM_COLORS[platform],
    }));

  const hasSamples = campaigns.some((campaign) => campaign.isSample);

  return (
    <div className="space-y-6">
      <PageHeader />

      {hasSamples ? (
        <div className="flex flex-col gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 sm:flex-row sm:items-center">
          <LuSparkles className="hidden h-4 w-4 shrink-0 sm:block" />
          <p className="flex-1 leading-relaxed">{t("dashboard.sampleNote")}</p>
          <Link
            to="/campaigns"
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-900 underline-offset-4 hover:underline"
          >
            {t("nav.campaigns")}
            <LuArrowRight className={language === "ar" ? "h-3 w-3 rotate-180" : "h-3 w-3"} />
          </Link>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          icon={LuWallet}
          label={t("dashboard.kpi.spend")}
          value={fmt.money(portfolio.spend, { max: 0 })}
          hint={t("dashboard.kpi.spendHint", { count: fmt.count(portfolio.count) })}
          accent="bg-brand-50 text-brand-600"
        />
        <Kpi
          icon={LuTrendingUp}
          label={t("dashboard.kpi.revenue")}
          value={fmt.money(portfolio.revenue, { max: 0 })}
          hint={t("dashboard.kpi.revenueHint")}
          accent="bg-emerald-50 text-emerald-600"
        />
        <Kpi
          icon={LuTarget}
          label={t("dashboard.kpi.roas")}
          value={fmt.roas(portfolio.roas)}
          hint={t("dashboard.kpi.roasHint")}
          accent="bg-violet-50 text-violet-600"
        />
        <Kpi
          icon={LuSparkles}
          label={t("dashboard.kpi.profit")}
          value={fmt.money(portfolio.grossProfit, { max: 0 })}
          hint={t("dashboard.kpi.profitHint")}
          accent={portfolio.grossProfit < 0 ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-600"}
          valueClass={portfolio.grossProfit < 0 ? "text-rose-600" : "text-ink-900"}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <section className="card p-5 xl:col-span-2">
          <div className="mb-3">
            <h2 className="text-base font-semibold text-ink-900">{t("dashboard.chart.spendRevenue")}</h2>
            <p className="text-xs text-ink-500">
              {t("dashboard.chart.spendRevenueSub", { currency })}
            </p>
          </div>
          <GroupedBarChart items={chartItems} />
        </section>

        <section className="card p-5">
          <div className="mb-3">
            <h2 className="text-base font-semibold text-ink-900">{t("dashboard.chart.platform")}</h2>
            <p className="text-xs text-ink-500">{t("dashboard.chart.platformSub")}</p>
          </div>
          <DonutChart slices={slices} centerLabel={t("chart.spend")} />
        </section>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <section className="card overflow-hidden xl:col-span-2">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-ink-900">{t("dashboard.table.title")}</h2>
              <p className="text-xs text-ink-500">{t("dashboard.table.sub")}</p>
            </div>
            <Link
              to="/campaigns"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              {t("common.viewAll")}
              <LuArrowRight className={language === "ar" ? "h-3.5 w-3.5 rotate-180" : "h-3.5 w-3.5"} />
            </Link>
          </div>
          <CampaignTable campaigns={bySpend.slice(0, 5)} />
        </section>

        <AnalysisPanel
          analysis={insights}
          title={t("analysis.portfolioTitle")}
          subtitle={t("analysis.portfolioSub")}
          showVerdict={false}
          compact
        />
      </div>
    </div>
  );
}

function PageHeader() {
  const { t } = useApp();
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
          {t("dashboard.title")}
        </h1>
        <p className="mt-1 text-sm text-ink-500">{t("dashboard.subtitle")}</p>
      </div>
      <Link to="/analyze" className="btn-primary self-start sm:self-auto">
        <LuPlus className="h-4 w-4" />
        {t("dashboard.newAnalysis")}
      </Link>
    </div>
  );
}
