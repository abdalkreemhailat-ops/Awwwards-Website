import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { LuPlus, LuSearch, LuSparkles } from "react-icons/lu";
import { useApp } from "../context/AppContext";
import { cn } from "../lib/cn";
import CampaignTable from "../components/CampaignTable";
import ConfirmDialog from "../components/ui/ConfirmDialog";

const FILTERS = ["all", "facebook", "instagram", "google"];

export default function Campaigns() {
  const { t, fmt, campaigns, deleteCampaign, loadSamples, removeSamples } = useApp();
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState("all");
  const [pending, setPending] = useState(null);

  const sorted = useMemo(
    () => [...campaigns].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [campaigns]
  );

  const filtered = sorted.filter((campaign) => {
    const matchesPlatform = platform === "all" || campaign.platform === platform;
    const matchesQuery = campaign.name.toLowerCase().includes(query.trim().toLowerCase());
    return matchesPlatform && matchesQuery;
  });

  const hasSamples = campaigns.some((campaign) => campaign.isSample);

  const confirmDelete = () => {
    if (!pending) return;
    if (pending.sample) removeSamples();
    else deleteCampaign(pending.campaign.id);
    setPending(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">
            {t("campaigns.title")}
          </h1>
          <p className="mt-1 text-sm text-ink-500">{t("campaigns.subtitle")}</p>
        </div>
        <Link to="/analyze" className="btn-primary self-start sm:self-auto">
          <LuPlus className="h-4 w-4" />
          {t("campaigns.new")}
        </Link>
      </div>

      <div className="card p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <LuSearch className="pointer-events-none absolute inset-y-0 start-3 my-auto h-4 w-4 text-ink-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("campaigns.search")}
              aria-label={t("common.search")}
              className="input ps-9"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setPlatform(value)}
                aria-pressed={platform === value}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition",
                  platform === value
                    ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                    : "border-slate-200 bg-white text-ink-600 hover:bg-slate-50"
                )}
              >
                {value === "all" ? t("common.all") : t(`platform.${value}`)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-ink-500">
          <span>{fmt.count(filtered.length)}</span>
          <div className="flex items-center gap-3">
            {hasSamples ? (
              <button
                type="button"
                onClick={() => setPending({ sample: true })}
                className="font-semibold text-ink-500 underline-offset-4 hover:text-rose-600 hover:underline"
              >
                {t("campaigns.removeSamples")}
              </button>
            ) : (
              <button
                type="button"
                onClick={loadSamples}
                className="inline-flex items-center gap-1.5 font-semibold text-brand-600 underline-offset-4 hover:text-brand-700 hover:underline"
              >
                <LuSparkles className="h-3.5 w-3.5" />
                {t("campaigns.loadSamples")}
              </button>
            )}
          </div>
        </div>
      </div>

      {filtered.length ? (
        <div className="card overflow-hidden">
          <CampaignTable
            campaigns={filtered}
            onDelete={(campaign) => setPending({ campaign })}
          />
        </div>
      ) : campaigns.length === 0 ? (
        <div className="card flex flex-col items-center px-6 py-14 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <LuSparkles className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-lg font-semibold text-ink-900">{t("dashboard.empty.title")}</h2>
          <p className="mt-1 max-w-md text-sm text-ink-500">{t("campaigns.empty.none")}</p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <button type="button" className="btn-outline" onClick={loadSamples}>
              {t("campaigns.loadSamples")}
            </button>
            <Link to="/analyze" className="btn-primary">
              <LuPlus className="h-4 w-4" />
              {t("dashboard.empty.cta")}
            </Link>
          </div>
        </div>
      ) : (
        <div className="card flex flex-col items-center px-6 py-12 text-center">
          <h2 className="text-base font-semibold text-ink-900">{t("campaigns.empty.title")}</h2>
          <p className="mt-1 text-sm text-ink-500">{t("campaigns.empty.body")}</p>
          <button
            type="button"
            className="btn-outline mt-5"
            onClick={() => {
              setQuery("");
              setPlatform("all");
            }}
          >
            {t("campaigns.clearFilters")}
          </button>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pending)}
        title={pending?.sample ? t("campaigns.removeSamplesTitle") : t("campaigns.deleteTitle")}
        body={pending?.sample ? t("campaigns.removeSamplesBody") : t("campaigns.deleteBody")}
        confirmLabel={t("common.delete")}
        cancelLabel={t("common.cancel")}
        onConfirm={confirmDelete}
        onCancel={() => setPending(null)}
      />
    </div>
  );
}
