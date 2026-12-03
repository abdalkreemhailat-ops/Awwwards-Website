import { LuArrowLeft, LuArrowRight, LuCheck, LuInfo, LuSparkles } from "react-icons/lu";
import { useApp } from "../context/AppContext";
import { cn } from "../lib/cn";

const TONE_MAP = {
  positive: {
    banner: "border-emerald-200 bg-emerald-50",
    icon: "bg-emerald-600 text-white",
    label: "text-emerald-900",
    text: "text-emerald-800",
  },
  neutral: {
    banner: "border-slate-200 bg-slate-50",
    icon: "bg-slate-600 text-white",
    label: "text-ink-900",
    text: "text-ink-700",
  },
  warning: {
    banner: "border-amber-200 bg-amber-50",
    icon: "bg-amber-500 text-white",
    label: "text-amber-900",
    text: "text-amber-800",
  },
  negative: {
    banner: "border-rose-200 bg-rose-50",
    icon: "bg-rose-600 text-white",
    label: "text-rose-900",
    text: "text-rose-800",
  },
};

export default function AnalysisPanel({ analysis, title, subtitle, showVerdict = true, compact = false }) {
  const { t, language } = useApp();
  const tone = TONE_MAP[analysis.tone] || TONE_MAP.neutral;
  const Arrow = language === "ar" ? LuArrowLeft : LuArrowRight;

  const actions = analysis.actions.map((action) =>
    typeof action === "string" ? { title: action, body: null } : action
  );

  return (
    <section className="card overflow-hidden" aria-labelledby="analysis-title">
      <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
            <LuSparkles className="h-4 w-4" />
          </span>
          <div>
            <h2 id="analysis-title" className="text-base font-semibold text-ink-900">
              {title || t("analysis.title")}
            </h2>
            <p className="text-xs text-ink-500">{subtitle || t("analysis.subtitle")}</p>
          </div>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {showVerdict ? (
          <div className={cn("rounded-xl border p-4", tone.banner)}>
            <div className="flex items-start gap-3">
              <span className={cn("inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", tone.icon)}>
                <LuSparkles className="h-4 w-4" />
              </span>
              <div>
                <p className={cn("text-sm font-bold", tone.label)}>{analysis.verdictLabel}</p>
                <p className={cn("mt-1 text-sm leading-relaxed", tone.text)}>{analysis.summary}</p>
              </div>
            </div>
          </div>
        ) : null}

        <div className={compact ? "space-y-4" : "grid gap-4 md:grid-cols-2"}>
          {/* Measured facts */}
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50 text-emerald-600">
                <LuCheck className="h-3.5 w-3.5" />
              </span>
              <h3 className="text-sm font-semibold text-ink-900">{t("analysis.measured")}</h3>
              <span className="ms-auto rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-500">
                {t("common.manualData")}
              </span>
            </div>
            <p className="mb-3 text-xs leading-relaxed text-ink-500">{t("analysis.measuredSub")}</p>
            <ul className="space-y-2.5">
              {analysis.measured.map((item, index) => (
                <li key={index} className="flex gap-2 text-sm leading-relaxed text-ink-700">
                  <LuCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* AI hypotheses */}
          <div className="rounded-xl border border-dashed border-brand-300 bg-brand-50/60 p-4">
            <div className="mb-3 flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-brand-100 text-brand-700">
                <LuSparkles className="h-3.5 w-3.5" />
              </span>
              <h3 className="text-sm font-semibold text-brand-900">{t("analysis.hypotheses")}</h3>
              <span className="ms-auto rounded-md bg-white/70 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-700">
                AI
              </span>
            </div>
            <p className="mb-3 text-xs leading-relaxed text-brand-700/80">{t("analysis.hypothesesSub")}</p>
            <ul className="space-y-2.5">
              {analysis.hypotheses.map((item, index) => (
                <li key={index} className="flex gap-2 text-sm leading-relaxed text-brand-900/90">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <div className="mb-1 flex items-center gap-2">
            <h3 className="text-sm font-semibold text-ink-900">{t("analysis.actions")}</h3>
          </div>
          <p className="mb-3 text-xs text-ink-500">{t("analysis.actionsSub")}</p>
          <ol className="space-y-3">
            {actions.map((action, index) => (
              <li key={index} className="flex gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-brand-700 ring-1 ring-inset ring-brand-200">
                  {index + 1}
                </span>
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-ink-900">
                    {action.title}
                    <Arrow className="h-3.5 w-3.5 text-ink-400" aria-hidden="true" />
                  </p>
                  {action.body ? (
                    <p className="mt-0.5 text-sm leading-relaxed text-ink-500">{action.body}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-400">
          <LuInfo className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {t("analysis.disclaimer")}
        </p>
      </div>
    </section>
  );
}
