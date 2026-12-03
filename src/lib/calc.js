const PLATFORMS = ["facebook", "instagram", "google"];

export const CURRENCIES = ["USD", "EUR", "GBP", "SAR", "AED", "JOD", "EGP"];

function toNumber(value) {
  if (value === "" || value === null || value === undefined) return NaN;
  const n = typeof value === "number" ? value : Number(String(value).replace(/,/g, "").trim());
  return Number.isFinite(n) ? n : NaN;
}

export { PLATFORMS, toNumber };

/**
 * Compute every derived metric from a campaign's raw inputs.
 * Every division guards against a zero denominator and returns null
 * ("not enough data") instead of Infinity or NaN.
 */
export function computeMetrics(input) {
  const spend = Math.max(0, toNumber(input.spend) || 0);
  const impressions = Math.max(0, toNumber(input.impressions) || 0);
  const clicks = Math.max(0, toNumber(input.clicks) || 0);
  const conversions = Math.max(0, toNumber(input.conversions) || 0);
  const revenue = Math.max(0, toNumber(input.revenue) || 0);
  const productCost = Math.max(0, toNumber(input.productCost) || 0);

  const grossProfit = revenue - spend - productCost;

  return {
    spend,
    impressions,
    clicks,
    conversions,
    revenue,
    productCost,
    ctr: impressions > 0 ? (clicks / impressions) * 100 : null,
    cpc: clicks > 0 ? spend / clicks : null,
    cpa: conversions > 0 ? spend / conversions : null,
    roas: spend > 0 ? revenue / spend : null,
    cvr: clicks > 0 ? (conversions / clicks) * 100 : null,
    grossProfit,
    profitMargin: revenue > 0 ? (grossProfit / revenue) * 100 : null,
    aov: conversions > 0 ? revenue / conversions : null,
  };
}

/** Aggregate metrics for the whole portfolio. */
export function computePortfolio(campaigns) {
  const totals = campaigns.reduce(
    (acc, c) => {
      const m = computeMetrics(c);
      acc.spend += m.spend;
      acc.revenue += m.revenue;
      acc.productCost += m.productCost;
      acc.impressions += m.impressions;
      acc.clicks += m.clicks;
      acc.conversions += m.conversions;
      acc.grossProfit += m.grossProfit;
      return acc;
    },
    { spend: 0, revenue: 0, productCost: 0, impressions: 0, clicks: 0, conversions: 0, grossProfit: 0 }
  );

  return {
    ...totals,
    count: campaigns.length,
    roas: totals.spend > 0 ? totals.revenue / totals.spend : null,
    ctr: totals.impressions > 0 ? (totals.clicks / totals.impressions) * 100 : null,
    cpa: totals.conversions > 0 ? totals.spend / totals.conversions : null,
    cvr: totals.clicks > 0 ? (totals.conversions / totals.clicks) * 100 : null,
    profitMargin: totals.revenue > 0 ? (totals.grossProfit / totals.revenue) * 100 : null,
  };
}

const TONES = ["positive", "neutral", "warning", "negative"];

/**
 * Compare a metric with a simple reference point so the UI can show a
 * plain-language status chip. Returns null when the metric is unavailable.
 */
export function evaluateMetric(key, m) {
  const has = (v) => v !== null && v !== undefined && Number.isFinite(v);

  switch (key) {
    case "ctr":
      if (!has(m.ctr)) return null;
      if (m.ctr >= 2) return "positive";
      if (m.ctr >= 1) return "warning";
      return "negative";
    case "cvr":
      if (!has(m.cvr)) return null;
      if (m.cvr >= 4) return "positive";
      if (m.cvr >= 1) return "warning";
      return "negative";
    case "roas":
      if (!has(m.roas)) return null;
      if (m.roas >= 3) return "positive";
      if (m.roas >= 1.5) return "neutral";
      if (m.roas >= 1) return "warning";
      return "negative";
    case "profit":
      return m.grossProfit >= 0 ? "positive" : "negative";
    case "margin":
      if (!has(m.profitMargin)) return null;
      if (m.profitMargin >= 25) return "positive";
      if (m.profitMargin >= 10) return "neutral";
      if (m.profitMargin >= 0) return "warning";
      return "negative";
    case "cpa":
      if (!has(m.cpa) || !has(m.aov)) return null;
      if (m.cpa <= m.aov * 0.4) return "positive";
      if (m.cpa <= m.aov * 0.6) return "neutral";
      if (m.cpa <= m.aov) return "warning";
      return "negative";
    case "cpc":
      return null;
    default:
      return null;
  }
}

/** Tone used by the overall campaign verdict. */
export function campaignVerdict(m) {
  if (m.grossProfit < 0) return "losing";
  if (m.roas !== null && m.roas >= 3) return "strong";
  if (m.roas !== null && m.roas >= 1.5) return "ok";
  return "watch";
}

export const TONE_CLASSES = {
  positive: {
    chip: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
    dot: "bg-emerald-500",
    bar: "bg-emerald-500",
  },
  neutral: {
    chip: "bg-slate-100 text-slate-600 ring-slate-500/15",
    dot: "bg-slate-400",
    bar: "bg-slate-400",
  },
  warning: {
    chip: "bg-amber-50 text-amber-700 ring-amber-600/20",
    dot: "bg-amber-500",
    bar: "bg-amber-500",
  },
  negative: {
    chip: "bg-rose-50 text-rose-700 ring-rose-600/15",
    dot: "bg-rose-500",
    bar: "bg-rose-500",
  },
};

export { TONES };

/**
 * Validate raw form values. Returns an object keyed by field name with a
 * translated message, or an empty object when everything is valid.
 */
export function validateCampaign(values, t) {
  const errors = {};
  const name = (values.name || "").trim();

  if (!name) errors.name = t("validation.nameRequired");
  else if (name.length > 80) errors.name = t("validation.nameTooLong");

  if (!PLATFORMS.includes(values.platform)) errors.platform = t("validation.platformRequired");

  const spend = toNumber(values.spend);
  if (!Number.isFinite(spend)) errors.spend = t("validation.spendRequired");
  else if (spend <= 0) errors.spend = t("validation.spendPositive");

  const impressions = toNumber(values.impressions);
  if (!Number.isFinite(impressions)) errors.impressions = t("validation.impressionsRequired");
  else if (impressions < 0) errors.impressions = t("validation.nonNegative");
  else if (!Number.isInteger(impressions)) errors.impressions = t("validation.wholeNumber");

  const clicks = toNumber(values.clicks);
  if (!Number.isFinite(clicks)) errors.clicks = t("validation.clicksRequired");
  else if (clicks < 0) errors.clicks = t("validation.nonNegative");
  else if (!Number.isInteger(clicks)) errors.clicks = t("validation.wholeNumber");

  const conversions = toNumber(values.conversions);
  if (!Number.isFinite(conversions)) errors.conversions = t("validation.conversionsRequired");
  else if (conversions < 0) errors.conversions = t("validation.nonNegative");
  else if (!Number.isInteger(conversions)) errors.conversions = t("validation.wholeNumber");

  const revenue = toNumber(values.revenue);
  if (!Number.isFinite(revenue)) errors.revenue = t("validation.revenueRequired");
  else if (revenue < 0) errors.revenue = t("validation.nonNegative");

  const productCost = toNumber(values.productCost);
  if (!Number.isFinite(productCost)) errors.productCost = t("validation.productCostRequired");
  else if (productCost < 0) errors.productCost = t("validation.nonNegative");

  if (!errors.impressions && !errors.clicks && clicks > impressions) {
    errors.clicks = t("validation.clicksVsImpressions");
  }
  if (!errors.clicks && !errors.conversions && conversions > clicks) {
    errors.conversions = t("validation.conversionsVsClicks");
  }

  return errors;
}

/** Turn validated form values into a stored campaign object. */
export function campaignFromForm(values, existingId) {
  return {
    id: existingId || `c_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    name: values.name.trim(),
    platform: values.platform,
    spend: toNumber(values.spend),
    impressions: toNumber(values.impressions),
    clicks: toNumber(values.clicks),
    conversions: toNumber(values.conversions),
    revenue: toNumber(values.revenue),
    productCost: toNumber(values.productCost),
    createdAt: new Date().toISOString(),
    isSample: false,
  };
}
