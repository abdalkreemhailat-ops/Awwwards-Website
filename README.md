# AdWise AI — Smart Ads Analyst

A bilingual (English / Arabic) analytics workspace for small business owners and
beginner marketers who want a clear read on their Facebook, Instagram and Google
Ads performance — without a marketing degree.

## What it does

- **Dashboard** with portfolio KPIs (spend, revenue, blended ROAS, gross profit),
  a spend-vs-revenue chart, platform split and campaign table.
- **Campaign analysis form** for manual entry of spend, impressions, clicks,
  conversions, revenue and product cost, with validation and a live metric preview.
- **Automatic metrics**: CTR, CPC, CPA, ROAS, conversion rate, gross profit,
  profit margin and average order value. Every division is guarded, so missing or
  zero inputs show "Not enough data" instead of `Infinity`/`NaN`.
- **Campaign report** with metric cards, a conversion funnel, a money-flow chart
  and a plain-language analysis.
- **AI analysis** split into *measured results* (calculated facts) and *AI
  hypotheses* (suggestions to test), plus practical next steps.
- **Sample campaigns** on first run so the dashboard is useful immediately.
- **Full RTL**: Arabic switches the document direction, typography and layout;
  English stays LTR. Language and currency are saved locally.

## Important limits (by design, for v1)

- Data is entered manually or loaded from the built-in sample set. The app does
  **not** connect to Facebook, Instagram or Google Ads accounts.
- The analysis is a transparent rule engine over your numbers. It does not call
  an external AI service, and hypotheses are never presented as facts.
- No subscriptions, payments or user accounts. Campaigns are stored in the
  browser's `localStorage` on this device only.

## Tech stack

React 18 · Vite 5 · Tailwind CSS 3 · React Router 6 · react-icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Project layout

```
src/
  pages/            Dashboard, Campaigns, CampaignDetail, Analyze, Methodology
  components/       Layout, UI primitives, charts, analysis panel
  context/          App state: language, currency, campaigns, formatting
  lib/              Calculations, validation, rule-based analysis, i18n, samples
```

## Formulas

| Metric | Formula |
| --- | --- |
| CTR | `(clicks ÷ impressions) × 100` |
| CPC | `spend ÷ clicks` |
| CPA | `spend ÷ conversions` |
| ROAS | `revenue ÷ spend` |
| Conversion rate | `(conversions ÷ clicks) × 100` |
| Gross profit | `revenue − ad spend − product cost` |
| Profit margin | `(gross profit ÷ revenue) × 100` |
| AOV | `revenue ÷ conversions` |

When a denominator is zero the metric is unavailable, not an error.
