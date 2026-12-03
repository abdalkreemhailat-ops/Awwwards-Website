import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { LuArrowLeft, LuTrash2 } from "react-icons/lu";
import { useApp } from "../context/AppContext";
import { analyzeCampaign } from "../lib/analysis";
import { computeMetrics, evaluateMetric } from "../lib/calc";
import AnalysisPanel from "../components/AnalysisPanel";
import FunnelChart from "../components/charts/FunnelChart";
import MoneyFlow from "../components/charts/MoneyFlow";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import MetricCard from "../components/ui/MetricCard";
import PlatformBadge from "../components/ui/PlatformBadge";

export default function CampaignDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, fmt, language, currency, campaigns, deleteCampaign } = useApp();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const campaign = campaigns.find((item) => item.id === id);

  if (!campaign) {
    return (
      <div className="card flex flex-col items-center px-6 py-16 text-center">
        <h1 className="text-lg font-semibold text-ink-900">{t("detail.notFound.title")}</h1>
        <p className="mt-1 text-sm text-ink-500">{t("detail.notFound.body")}</p>
        <Link to="/campaigns" className="btn-primary mt-6">
          {t("detail.notFound.cta")}
        </Link>
      </div>
    );
  }

  const m = computeMetrics(campaign);
  const analysis = analyzeCampaign(campaign, language, currency, t);
  const rtl = language === "ar";

  const cards = [
    {
      key: "roas",
      label: t("metric.roas.full"),
      value: fmt.roas(m.roas),
      hint: t("metric.roas.hint"),
      tone: evaluateMetric("roas", m),
    },
    {
      key: "ctr",
      label: t("metric.ctr.full"),
      value: m.ctr === null ? "—" : fmt.pct(m.ctr),
      hint: m.ctr === null ? t("common.notEnoughData") : t("metric.ctr.hint"),
      tone: evaluateMetric("ctr", m),
    },
    {
      key: "cpc",
      label: t("metric.cpc.full"),
      value: m.cpc === null ? "—" : fmt.money(m.cpc, { min: 2, max: 2 }),
      hint: m.cpc === null ? t("common.notEnoughData") : t("metric.cpc.hint"),
      tone: evaluateMetric("cpc", m),
    },
    {
      key: "cpa",
      label: t("metric.cpa.full"),
      value: m.cpa === null ? "—" : fmt.money(m.cpa, { min: 2, max: 2 }),
      hint: m.cpa === null ? t("common.notEnoughData") : t("metric.cpa.hint"),
      tone: evaluateMetric("cpa", m),
    },
    {
      key: "cvr",
      label: t("metric.cvr"),
      value: m.cvr === null ? "—" : fmt.pct(m.cvr),
      hint: m.cvr === null ? t("common.notEnoughData") : t("metric.cvr.hint"),
      tone: evaluateMetric("cvr", m),
    },
    {
      key: "profit",
      label: t("metric.grossProfit"),
      value: fmt.money(m.grossProfit, { max: 0 }),
      hint: t("metric.grossProfit.hint"),
      tone: evaluateMetric("profit", m),
      valueClassName: m.grossProfit < 0 ? "text-rose-600" : undefined,
    },
    {
      key: "margin",
      label: t("metric.profitMargin"),
      value: m.profitMargin === null ? "—" : fmt.pct(m.profitMargin),
      hint: m.profitMargin === null ? t("common.notEnoughData") : t("metric.profitMargin.hint"),
      tone: evaluateMetric("margin", m),
    },
    {
      key: "aov",
      label: t("metric.aov"),
      value: m.aov === null ? "—" : fmt.money(m.aov, { min: 2, max: 2 }),
      hint: m.aov === null ? t("common.notEnoughData") : t("metric.aov.hint"),
      tone: null,
    },
  ];

  const inputs = [
    { label: t("metric.spend"), value: fmt.money(m.spend, { max: 2 }) },
    { label: t("metric.impressions"), value: fmt.int(m.impressions) },
    { label: t("metric.clicks"), value: fmt.int(m.clicks) },
    { label: t("metric.conversions"), value: fmt.int(m.conversions) },
    { label: t("metric.revenue"), value: fmt.money(m.revenue, { max: 2 }) },
    { label: t("metric.productCost"), value: fmt.money(m.productCost, { max: 2 }) },
  ];

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/campaigns"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-500 transition hover:text-ink-700"
        >
          <LuArrowLeft className={rtl ? "h-3.5 w-3.5 rotate-180" : "h-3.5 w-3.5"} />
          {t("detail.back")}
        </Link>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
                {campaign.name}
              </h1>
              {campaign.isSample ? (
                <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700 ring-1 ring-inset ring-amber-600/20">
                  {t("common.sample")}
                </span>
              ) : null}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-ink-500">
              <PlatformBadge platform={campaign.platform} />
              <span>{t("detail.analyzed", { date: fmt.date(campaign.createdAt) })}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-rose-600 shadow-sm transition hover:border-rose-200 hover:bg-rose-50"
          >
            <LuTrash2 className="h-4 w-4" />
            {t("detail.delete")}
          </button>
        </div>
      </div>

      {campaign.isSample ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800">
          {t("detail.sampleNote")}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <MetricCard
            key={card.key}
            label={card.label}
            value={card.value}
            hint={card.hint}
            tone={card.tone}
            valueClassName={card.valueClassName}
          />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card p-5">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-ink-900">{t("detail.funnel")}</h2>
            <p className="text-xs text-ink-500">{t("detail.funnelSub")}</p>
          </div>
          <FunnelChart
            steps={[
              { label: t("metric.impressions"), value: m.impressions },
              { label: t("metric.clicks"), value: m.clicks },
              { label: t("metric.conversions"), value: m.conversions },
            ]}
          />
        </section>

        <section className="card p-5">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-ink-900">{t("detail.money")}</h2>
            <p className="text-xs text-ink-500">{t("detail.moneySub")}</p>
          </div>
          <MoneyFlow metrics={m} />
        </section>
      </div>

      <AnalysisPanel analysis={analysis} />

      <section className="card p-5">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-ink-900">{t("detail.inputs")}</h2>
          <p className="text-xs text-ink-500">{t("detail.inputsSub")}</p>
        </div>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {inputs.map((input) => (
            <div key={input.label} className="rounded-xl bg-slate-50 px-3.5 py-3">
              <dt className="text-[11px] font-medium text-ink-500">{input.label}</dt>
              <dd className="mt-0.5 text-sm font-semibold tabular-nums text-ink-900">{input.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ConfirmDialog
        open={confirmOpen}
        title={t("campaigns.deleteTitle")}
        body={t("campaigns.deleteBody")}
        confirmLabel={t("common.delete")}
        cancelLabel={t("common.cancel")}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          deleteCampaign(campaign.id);
          setConfirmOpen(false);
          navigate("/campaigns");
        }}
      />
    </div>
  );
}
