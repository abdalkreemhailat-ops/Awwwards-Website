import { Link, useLocation } from "react-router-dom";
import { LuMenu, LuPlus, LuX } from "react-icons/lu";
import Sidebar from "./Sidebar";
import { useApp } from "../../context/AppContext";
import { CURRENCIES } from "../../lib/format";
import { cn } from "../../lib/cn";
import Logo from "./Logo";

function LanguageSwitch() {
  const { language, setLanguage, t } = useApp();
  return (
    <div
      className="flex rounded-lg bg-slate-100 p-0.5"
      role="group"
      aria-label={t("common.language")}
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={cn(
          "rounded-md px-2.5 py-1 text-xs font-semibold transition",
          language === "en" ? "bg-white text-ink-900 shadow-sm" : "text-ink-500 hover:text-ink-700"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("ar")}
        aria-pressed={language === "ar"}
        className={cn(
          "rounded-md px-2.5 py-1 text-xs font-semibold transition",
          language === "ar" ? "bg-white text-ink-900 shadow-sm" : "text-ink-500 hover:text-ink-700"
        )}
      >
        عربي
      </button>
    </div>
  );
}

function pageTitle(pathname, t) {
  if (pathname.startsWith("/campaigns/")) return t("detail.report");
  if (pathname === "/campaigns") return t("nav.campaigns");
  if (pathname === "/analyze") return t("nav.analyze");
  if (pathname === "/methodology") return t("nav.methodology");
  return t("nav.dashboard");
}

export default function Topbar({ onOpenMenu }) {
  const { t, currency, setCurrency } = useApp();
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onOpenMenu}
          className="rounded-lg p-2 text-ink-500 transition hover:bg-slate-100 lg:hidden"
          aria-label={t("common.menu")}
        >
          <LuMenu className="h-5 w-5" />
        </button>

        <div className="lg:hidden">
          <Logo />
        </div>

        <h1 className="hidden text-sm font-semibold text-ink-900 lg:block">
          {pageTitle(pathname, t)}
        </h1>

        <div className="ms-auto flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-ink-600 xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            {t("topbar.manual")}
          </span>

          <LanguageSwitch />

          <label className="sr-only" htmlFor="currency-select">
            {t("common.currency")}
          </label>
          <select
            id="currency-select"
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
            title={t("common.currency")}
            className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-ink-700 shadow-sm transition hover:bg-slate-50 focus:border-brand-400 focus:outline-none focus:ring-4 focus:ring-brand-500/10"
          >
            {CURRENCIES.map((option) => (
              <option key={option.code} value={option.code}>
                {option.code}
              </option>
            ))}
          </select>

          <Link to="/analyze" className="btn-primary hidden sm:inline-flex">
            <LuPlus className="h-4 w-4" />
            {t("nav.analyze")}
          </Link>
        </div>
      </div>
    </header>
  );
}

export function MobileDrawer({ open, onClose }) {
  const { t } = useApp();
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label={t("common.close")}
        onClick={onClose}
        className="absolute inset-0 bg-ink-900/40 backdrop-blur-sm"
      />
      <div className="absolute inset-y-0 start-0 flex w-72 max-w-[85%] animate-in flex-col bg-white shadow-pop">
        <div className="flex items-center justify-between px-5 py-5">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-ink-500 hover:bg-slate-100"
            aria-label={t("common.close")}
          >
            <LuX className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <Sidebar variant="mobile" onNavigate={onClose} />
        </div>
      </div>
    </div>
  );
}
