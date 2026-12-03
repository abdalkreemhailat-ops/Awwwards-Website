import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LuAlertCircle, LuArrowRight, LuInfo, LuSparkles } from "react-icons/lu";
import { useApp } from "../context/AppContext";
import {
  campaignFromForm,
  computeMetrics,
  PLATFORMS,
  validateCampaign,
} from "../lib/calc";
import { currencySymbol } from "../lib/format";
import { EMPTY_FORM, SAMPLE_FORM_VALUES } from "../lib/sampleData";
import { cn } from "../lib/cn";
import NumberField from "../components/ui/NumberField";
import { platformMeta } from "../components/ui/PlatformBadge";

export default function Analyze() {
  const { t, fmt, language, currency, addCampaign } = useApp();
  const navigate = useNavigate();
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sampleLoaded, setSampleLoaded] = useState(false);

  const symbol = currencySymbol(currency);
  const preview = computeMetrics(values);
  const hasPreview = values.spend !== "" || values.impressions !== "";

  // Don't show derived metrics that contradict the entered funnel.
  const toNum = (value) => (value === "" ? null : Number(value));
  const clicksNum = toNum(values.clicks);
  const impressionsNum = toNum(values.impressions);
  const conversionsNum = toNum(values.conversions);
  const crossFieldError =
    clicksNum !== null && impressionsNum !== null && clicksNum > impressionsNum
      ? t("validation.clicksVsImpressions")
      : conversionsNum !== null && clicksNum !== null && conversionsNum > clicksNum
        ? t("validation.conversionsVsClicks")
        : null;

  const update = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const fillSample = () => {
    setValues(SAMPLE_FORM_VALUES);
    setErrors({});
    setSampleLoaded(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateCampaign(values, t);
    setErrors(nextErrors);
    const firstKey = Object.keys(nextErrors)[0];
    if (firstKey) {
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }
    const campaign = campaignFromForm(values);
    addCampaign(campaign);
    navigate(`/campaigns/${campaign.id}`);
  };

  const previewRows = [
    { key: "roas", label: t("metric.roas"), value: preview.roas === null ? null : fmt.roas(preview.roas) },
    { key: "ctr", label: t("metric.ctr"), value: preview.ctr === null ? null : fmt.pct(preview.ctr) },
    { key: "cpc", label: t("metric.cpc"), value: preview.cpc === null ? null : fmt.money(preview.cpc, { min: 2, max: 2 }) },
    { key: "cpa", label: t("metric.cpa"), value: preview.cpa === null ? null : fmt.money(preview.cpa, { min: 2, max: 2 }) },
    { key: "cvr", label: t("metric.cvr"), value: preview.cvr === null ? null : fmt.pct(preview.cvr) },
    {
      key: "profit",
      label: t("metric.grossProfit"),
      value: fmt.money(preview.grossProfit, { max: 0 }),
      tone: preview.grossProfit < 0 ? "text-rose-600" : "text-emerald-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
            {t("form.title")}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-ink-500">{t("form.subtitle")}</p>
        </div>
        <button type="button" onClick={fillSample} className="btn-outline self-start sm:self-auto">
          <LuSparkles className="h-4 w-4 text-brand-600" />
          {t("form.fillSample")}
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className="card p-5 sm:p-6">
              <div className="mb-5">
                <h2 className="text-base font-semibold text-ink-900">{t("form.section.campaign")}</h2>
                <p className="text-xs text-ink-500">{t("form.section.campaignSub")}</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label htmlFor="field-name" className="field-label">
                    {t("form.name")}
                    <span className="ms-1 text-rose-500">*</span>
                  </label>
                  <input
                    id="field-name"
                    type="text"
                    value={values.name}
                    onChange={(event) => update("name", event.target.value)}
                    placeholder={t("form.namePlaceholder")}
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={errors.name ? "field-name-error" : undefined}
                    className={cn("input", errors.name && "input-error")}
                    maxLength={90}
                  />
                  {errors.name ? (
                    <p id="field-name-error" className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <span className="field-label">
                    {t("form.platform")}
                    <span className="ms-1 text-rose-500">*</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {PLATFORMS.map((platform) => {
                      const meta = platformMeta(platform);
                      const Icon = meta.icon;
                      const active = values.platform === platform;
                      return (
                        <label
                          key={platform}
                          className={cn(
                            "flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-3 text-xs font-semibold transition",
                            active
                              ? "border-brand-500 bg-brand-50 text-brand-700 ring-2 ring-brand-500/15"
                              : "border-slate-200 bg-white text-ink-600 hover:border-slate-300 hover:bg-slate-50"
                          )}
                        >
                          <input
                            type="radio"
                            name="platform"
                            value={platform}
                            checked={active}
                            onChange={() => update("platform", platform)}
                            className="sr-only"
                          />
                          <span
                            className={cn(
                              "inline-flex h-8 w-8 items-center justify-center rounded-lg",
                              active ? meta.solid : "bg-slate-100 text-ink-500"
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          {t(`platform.${platform}`)}
                        </label>
                      );
                    })}
                  </div>
                  {errors.platform ? (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.platform}</p>
                  ) : null}
                </div>
              </div>
            </section>

            <section className="card p-5 sm:p-6">
              <div className="mb-5">
                <h2 className="text-base font-semibold text-ink-900">{t("form.section.numbers")}</h2>
                <p className="text-xs text-ink-500">{t("form.section.numbersSub")}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <NumberField
                  id="field-spend"
                  label={t("form.spend")}
                  hint={t("form.spendHint")}
                  error={errors.spend}
                  value={values.spend}
                  onChange={(value) => update("spend", value)}
                  step="0.01"
                  suffix={symbol}
                  required
                />
                <NumberField
                  id="field-impressions"
                  label={t("form.impressions")}
                  hint={t("form.impressionsHint")}
                  error={errors.impressions}
                  value={values.impressions}
                  onChange={(value) => update("impressions", value)}
                  required
                />
                <NumberField
                  id="field-clicks"
                  label={t("form.clicks")}
                  hint={t("form.clicksHint")}
                  error={errors.clicks}
                  value={values.clicks}
                  onChange={(value) => update("clicks", value)}
                  required
                />
                <NumberField
                  id="field-conversions"
                  label={t("form.conversions")}
                  hint={t("form.conversionsHint")}
                  error={errors.conversions}
                  value={values.conversions}
                  onChange={(value) => update("conversions", value)}
                  required
                />
                <NumberField
                  id="field-revenue"
                  label={t("form.revenue")}
                  hint={t("form.revenueHint")}
                  error={errors.revenue}
                  value={values.revenue}
                  onChange={(value) => update("revenue", value)}
                  step="0.01"
                  suffix={symbol}
                  required
                />
                <NumberField
                  id="field-productCost"
                  label={t("form.productCost")}
                  hint={t("form.productCostHint")}
                  error={errors.productCost}
                  value={values.productCost}
                  onChange={(value) => update("productCost", value)}
                  step="0.01"
                  suffix={symbol}
                  required
                />
              </div>
            </section>

            <div className="flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end">
              <Link to="/campaigns" className="btn-outline">
                {t("common.cancel")}
              </Link>
              <button type="submit" className="btn-primary">
                {t("form.submit")}
                <LuArrowRight className={language === "ar" ? "h-4 w-4 rotate-180" : "h-4 w-4"} />
              </button>
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-sm font-semibold text-ink-900">{t("form.preview")}</h2>
                <span className="text-[10px] font-medium uppercase tracking-wide text-ink-400">
                  {t("form.previewSub")}
                </span>
              </div>

              {sampleLoaded ? (
                <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                  {t("form.sampleFilled")}
                </p>
              ) : null}

              {crossFieldError ? (
                <p className="mt-4 flex items-start gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-800">
                  <LuAlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {crossFieldError}
                </p>
              ) : hasPreview ? (
                <dl className="mt-4 divide-y divide-slate-100">
                  {previewRows.map((row) => (
                    <div key={row.key} className="flex items-center justify-between gap-3 py-2.5">
                      <dt className="text-xs font-medium text-ink-500">{row.label}</dt>
                      <dd
                        className={cn(
                          "text-sm font-semibold tabular-nums",
                          row.value === null ? "text-ink-400" : row.tone || "text-ink-900"
                        )}
                      >
                        {row.value === null ? t("common.notEnoughData") : row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-ink-500">{t("form.previewEmpty")}</p>
              )}
            </div>

            <div className="card p-5">
              <div className="flex items-start gap-2.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-ink-500">
                  <LuInfo className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">{t("form.help")}</p>
                  <Link
                    to="/methodology"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
                  >
                    {t("form.helpLink")}
                    <LuArrowRight className={language === "ar" ? "h-3 w-3 rotate-180" : "h-3 w-3"} />
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </form>
    </div>
  );
}
