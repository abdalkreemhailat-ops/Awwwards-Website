import { Link } from "react-router-dom";
import { LuChevronRight, LuTrash2 } from "react-icons/lu";
import { useApp } from "../context/AppContext";
import { campaignVerdict, computeMetrics } from "../lib/calc";
import PlatformBadge from "./ui/PlatformBadge";
import StatusChip from "./ui/StatusChip";

function SampleTag() {
  const { t } = useApp();
  return (
    <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700 ring-1 ring-inset ring-amber-600/20">
      {t("common.sample")}
    </span>
  );
}

function verdictTone(verdict) {
  if (verdict === "losing") return "negative";
  if (verdict === "watch") return "warning";
  return "positive";
}

export default function CampaignTable({ campaigns, onDelete }) {
  const { t, fmt, language } = useApp();

  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wide text-ink-500">
              <th className="px-5 py-3 text-start font-semibold">{t("campaigns.col.campaign")}</th>
              <th className="px-3 py-3 text-start font-semibold">{t("campaigns.col.platform")}</th>
              <th className="px-3 py-3 text-end font-semibold">{t("campaigns.col.spend")}</th>
              <th className="px-3 py-3 text-end font-semibold">{t("campaigns.col.revenue")}</th>
              <th className="px-3 py-3 text-end font-semibold">{t("campaigns.col.roas")}</th>
              <th className="px-3 py-3 text-end font-semibold">{t("campaigns.col.profit")}</th>
              <th className="px-3 py-3 text-start font-semibold">{t("common.status")}</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => {
              const m = computeMetrics(campaign);
              const verdict = campaignVerdict(m);
              return (
                <tr
                  key={campaign.id}
                  className="group border-b border-slate-100 transition last:border-0 hover:bg-slate-50/70"
                >
                  <td className="px-5 py-3.5">
                    <Link to={`/campaigns/${campaign.id}`} className="flex items-center gap-2">
                      <span className="font-semibold text-ink-900 group-hover:text-brand-700">
                        {campaign.name}
                      </span>
                      {campaign.isSample ? <SampleTag /> : null}
                    </Link>
                  </td>
                  <td className="px-3 py-3.5">
                    <PlatformBadge platform={campaign.platform} />
                  </td>
                  <td className="px-3 py-3.5 text-end tabular-nums text-ink-700">
                    {fmt.money(m.spend, { max: 0 })}
                  </td>
                  <td className="px-3 py-3.5 text-end tabular-nums text-ink-700">
                    {fmt.money(m.revenue, { max: 0 })}
                  </td>
                  <td className="px-3 py-3.5 text-end font-semibold tabular-nums text-ink-900">
                    {fmt.roas(m.roas)}
                  </td>
                  <td
                    className={
                      m.grossProfit < 0
                        ? "px-3 py-3.5 text-end font-semibold tabular-nums text-rose-600"
                        : "px-3 py-3.5 text-end font-semibold tabular-nums text-emerald-600"
                    }
                  >
                    {fmt.money(m.grossProfit, { max: 0 })}
                  </td>
                  <td className="px-3 py-3.5">
                    <StatusChip tone={verdictTone(verdict)} />
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-1">
                      {onDelete ? (
                        <button
                          type="button"
                          onClick={() => onDelete(campaign)}
                          className="rounded-lg p-1.5 text-ink-400 transition hover:bg-rose-50 hover:text-rose-600"
                          aria-label={`${t("common.delete")} ${campaign.name}`}
                        >
                          <LuTrash2 className="h-4 w-4" />
                        </button>
                      ) : null}
                      <Link
                        to={`/campaigns/${campaign.id}`}
                        className="rounded-lg p-1.5 text-ink-400 transition hover:bg-brand-50 hover:text-brand-600"
                        aria-label={`${t("common.view")} ${campaign.name}`}
                      >
                        <LuChevronRight
                          className={language === "ar" ? "h-4 w-4 rotate-180" : "h-4 w-4"}
                        />
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="divide-y divide-slate-100 md:hidden">
        {campaigns.map((campaign) => {
          const m = computeMetrics(campaign);
          const verdict = campaignVerdict(m);
          return (
            <li key={campaign.id} className="px-4 py-4">
              <div className="flex items-start justify-between gap-3">
                <Link to={`/campaigns/${campaign.id}`} className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate font-semibold text-ink-900">{campaign.name}</span>
                    {campaign.isSample ? <SampleTag /> : null}
                  </div>
                  <div className="mt-1.5">
                    <PlatformBadge platform={campaign.platform} />
                  </div>
                </Link>
                <StatusChip tone={verdictTone(verdict)} />
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-lg bg-slate-50 px-3 py-2">
                  <dt className="text-[11px] text-ink-500">{t("campaigns.col.spend")}</dt>
                  <dd className="font-semibold tabular-nums text-ink-900">
                    {fmt.money(m.spend, { max: 0 })}
                  </dd>
                </div>
                <div className="rounded-lg bg-slate-50 px-3 py-2">
                  <dt className="text-[11px] text-ink-500">{t("campaigns.col.revenue")}</dt>
                  <dd className="font-semibold tabular-nums text-ink-900">
                    {fmt.money(m.revenue, { max: 0 })}
                  </dd>
                </div>
                <div className="rounded-lg bg-slate-50 px-3 py-2">
                  <dt className="text-[11px] text-ink-500">{t("campaigns.col.roas")}</dt>
                  <dd className="font-semibold tabular-nums text-ink-900">{fmt.roas(m.roas)}</dd>
                </div>
                <div className="rounded-lg bg-slate-50 px-3 py-2">
                  <dt className="text-[11px] text-ink-500">{t("campaigns.col.profit")}</dt>
                  <dd
                    className={
                      m.grossProfit < 0
                        ? "font-semibold tabular-nums text-rose-600"
                        : "font-semibold tabular-nums text-emerald-600"
                    }
                  >
                    {fmt.money(m.grossProfit, { max: 0 })}
                  </dd>
                </div>
              </dl>
              {onDelete ? (
                <button
                  type="button"
                  onClick={() => onDelete(campaign)}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700"
                >
                  <LuTrash2 className="h-3.5 w-3.5" />
                  {t("common.delete")}
                </button>
              ) : null}
            </li>
          );
        })}
      </ul>
    </>
  );
}
