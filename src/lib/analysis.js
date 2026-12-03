import { campaignVerdict, computeMetrics, computePortfolio } from "./calc";
import { campaignCount } from "./i18n";
import { formatMoney, formatNumber, formatPercent } from "./format";

const TONES = {
  strong: "positive",
  ok: "neutral",
  watch: "warning",
  losing: "negative",
};

const has = (v) => v !== null && v !== undefined && Number.isFinite(v);

function formatters(lang, currency) {
  return {
    money: (v, opts) => formatMoney(v, lang, currency, opts),
    pct: (v, digits = 1) => formatPercent(v, lang, { max: digits }),
    roas: (v) => `${formatNumber(v, lang, { min: 2, max: 2 })}×`,
    int: (v) => formatNumber(v, lang, { maximumFractionDigits: 0 }),
  };
}

/**
 * Rule-based analyst. Returns translated strings split into:
 *  - measured: facts calculated from the entered numbers
 *  - hypotheses: likely explanations worth testing (never presented as facts)
 *  - actions: practical next steps
 */
export function analyzeCampaign(campaign, lang, currency, t) {
  const m = computeMetrics(campaign);
  const verdict = campaignVerdict(m);
  const fmt = formatters(lang, currency);

  const summary = t(`analysis.summary.${verdict}`, {
    spend: fmt.money(m.spend, { max: 0 }),
    revenue: fmt.money(m.revenue, { max: 0 }),
    roas: has(m.roas) ? fmt.roas(m.roas) : "—",
    profit: fmt.money(m.grossProfit, { max: 0 }),
    loss: fmt.money(Math.abs(m.grossProfit), { max: 0 }),
  });

  // ---- Measured facts -------------------------------------------------
  const measured = [];
  if (has(m.roas)) {
    measured.push(
      t("analysis.m.spendRevenue", {
        spend: fmt.money(m.spend, { max: 0 }),
        revenue: fmt.money(m.revenue, { max: 0 }),
        roas: fmt.roas(m.roas),
      })
    );
  }
  measured.push(
    t(m.profitMargin !== null ? "analysis.m.profit" : "analysis.m.profitNoMargin", {
      profit: fmt.money(m.grossProfit, { max: 0 }),
      margin: fmt.pct(m.profitMargin ?? 0),
    })
  );
  if (has(m.ctr)) {
    measured.push(
      t("analysis.m.ctr", {
        clicks: fmt.int(m.clicks),
        impressions: fmt.int(m.impressions),
        ctr: fmt.pct(m.ctr),
      })
    );
  }
  if (m.impressions > 0 && m.clicks === 0) {
    measured.push(t("analysis.m.noClicks", { impressions: fmt.int(m.impressions) }));
  }
  if (m.clicks > 0 && m.conversions > 0 && has(m.cvr)) {
    measured.push(
      t("analysis.m.cvr", {
        conversions: fmt.int(m.conversions),
        clicks: fmt.int(m.clicks),
        cvr: fmt.pct(m.cvr),
      })
    );
  }
  if (has(m.cpc)) measured.push(t("analysis.m.cpc", { cpc: fmt.money(m.cpc, { min: 2, max: 2 }) }));
  if (has(m.cpa)) measured.push(t("analysis.m.cpa", { cpa: fmt.money(m.cpa, { min: 2, max: 2 }) }));
  if (m.clicks > 0 && m.conversions === 0) {
    measured.push(t("analysis.m.noConversions", { clicks: fmt.int(m.clicks) }));
  }

  // ---- AI hypotheses --------------------------------------------------
  const hypotheses = [];
  if (m.grossProfit < 0) hypotheses.push(t("analysis.h.losing"));
  if (m.impressions > 0 && m.clicks === 0) hypotheses.push(t("analysis.h.noClicks"));
  if (m.clicks > 0 && m.conversions === 0) hypotheses.push(t("analysis.h.noConversions"));
  if (has(m.ctr) && m.ctr < 1) hypotheses.push(t("analysis.h.weakCtr", { ctr: fmt.pct(m.ctr) }));
  if (m.clicks > 0 && m.conversions > 0 && has(m.cvr) && m.cvr < 2) {
    hypotheses.push(t("analysis.h.lowCvr", { cvr: fmt.pct(m.cvr) }));
  }
  if (has(m.cpa) && has(m.aov) && m.cpa > m.aov * 0.5) {
    hypotheses.push(
      t("analysis.h.highCpa", {
        cpa: fmt.money(m.cpa, { min: 2, max: 2 }),
        aov: fmt.money(m.aov, { min: 2, max: 2 }),
      })
    );
  }
  if (m.revenue > 0 && m.productCost / m.revenue > 0.5) {
    hypotheses.push(t("analysis.h.thinMargin", { share: fmt.pct((m.productCost / m.revenue) * 100) }));
  }
  if (has(m.cpc) && has(m.aov) && m.cpc > m.aov * 0.1) {
    hypotheses.push(t("analysis.h.highCpc", { cpc: fmt.money(m.cpc, { min: 2, max: 2 }) }));
  }
  if (has(m.roas) && m.roas >= 3 && m.grossProfit > 0) {
    hypotheses.push(t("analysis.h.strongRoas", { roas: fmt.roas(m.roas) }));
  }

  // ---- Recommended actions --------------------------------------------
  const actionKeys = [];
  const addAction = (key) => {
    if (!actionKeys.includes(key)) actionKeys.push(key);
  };

  if (m.grossProfit < 0) {
    addAction("cutSpend");
    if (m.revenue > 0 && m.productCost / m.revenue > 0.4) addAction("improveMargin");
    addAction("fixLanding");
  }
  if (m.clicks > 0 && m.conversions === 0) {
    addAction("checkTracking");
    addAction("fixLanding");
  }
  if (has(m.ctr) && m.ctr < 1) addAction("testCreative");
  if (m.clicks > 0 && m.conversions > 0 && has(m.cvr) && m.cvr < 2) addAction("fixLanding");
  if (has(m.cpa) && has(m.aov) && m.cpa > m.aov * 0.5) addAction("narrowAudience");
  if (has(m.roas) && m.roas >= 3 && m.grossProfit > 0) addAction("scale");
  if (actionKeys.length === 0) addAction("testCreative");

  return {
    metrics: m,
    verdict,
    verdictLabel: t(`verdict.${verdict}`),
    tone: TONES[verdict] || "warning",
    summary,
    measured,
    hypotheses: hypotheses.length ? hypotheses.slice(0, 3) : [t("analysis.h.stable")],
    actions: actionKeys.slice(0, 3).map((key) => ({
      key,
      title: t(`analysis.a.${key}.title`),
      body: t(`analysis.a.${key}.body`),
    })),
  };
}

export function analyzePortfolio(campaigns, lang, currency, t) {
  const p = computePortfolio(campaigns);
  const fmt = formatters(lang, currency);
  const countLabel = campaignCount(campaigns.length, lang);

  const ranked = campaigns
    .map((c) => ({ campaign: c, metrics: computeMetrics(c) }))
    .filter((x) => has(x.metrics.roas) && x.metrics.spend > 0)
    .sort((a, b) => b.metrics.roas - a.metrics.roas);

  const losing = campaigns.filter((c) => computeMetrics(c).grossProfit < 0).length;

  const measured = [
    t("analysis.p.total", {
      count: countLabel,
      spend: fmt.money(p.spend, { max: 0 }),
      revenue: fmt.money(p.revenue, { max: 0 }),
      roas: has(p.roas) ? fmt.roas(p.roas) : "—",
      profit: fmt.money(p.grossProfit, { max: 0 }),
    }),
  ];
  if (ranked.length >= 2) {
    measured.push(
      t("analysis.p.best", {
        name: ranked[0].campaign.name,
        roas: fmt.roas(ranked[0].metrics.roas),
      })
    );
    measured.push(
      t("analysis.p.worst", {
        name: ranked[ranked.length - 1].campaign.name,
        roas: fmt.roas(ranked[ranked.length - 1].metrics.roas),
      })
    );
  }
  if (losing > 0) {
    measured.push(t("analysis.p.losing", { count: campaignCount(losing, lang) }));
  }

  const hypotheses = [];
  if (has(p.roas) && p.roas < 1) hypotheses.push(t("analysis.p.h.roasLow", { roas: fmt.roas(p.roas) }));
  if (has(p.roas) && p.roas >= 3) {
    hypotheses.push(t("analysis.p.h.roasStrong", { roas: fmt.roas(p.roas) }));
  }
  const biggest = [...campaigns]
    .map((c) => ({ campaign: c, metrics: computeMetrics(c) }))
    .sort((a, b) => b.metrics.spend - a.metrics.spend)[0];
  if (biggest && p.spend > 0) {
    const share = (biggest.metrics.spend / p.spend) * 100;
    if (share >= 50) {
      hypotheses.push(
        t("analysis.p.h.concentration", { name: biggest.campaign.name, share: fmt.pct(share, 0) })
      );
    }
  }
  if (hypotheses.length === 0) hypotheses.push(t("analysis.h.stable"));

  const actions = [];
  if (ranked.length >= 2) {
    actions.push(t("analysis.p.a.shift", { name: ranked[0].campaign.name }));
  }
  actions.push(t("analysis.p.a.test"));

  const tone = !has(p.roas)
    ? "neutral"
    : p.grossProfit < 0
      ? "negative"
      : p.roas >= 3
        ? "positive"
        : p.roas >= 1.5
          ? "neutral"
          : "warning";

  return { metrics: p, measured, hypotheses: hypotheses.slice(0, 3), actions, tone };
}
