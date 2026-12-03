import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import Sidebar from "./Sidebar";
import Topbar, { MobileDrawer } from "./Topbar";

export default function AppLayout({ children }) {
  const { t } = useApp();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="flex min-h-screen bg-canvas">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-700 focus:shadow-pop"
      >
        {t("nav.dashboard")}
      </a>

      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onOpenMenu={() => setMenuOpen(true)} />
        <MobileDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

        <main id="main-content" className="flex-1">
          <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {children}
          </div>
        </main>

        <footer className="border-t border-slate-200/80 px-4 py-4">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 text-center text-[11px] text-ink-400 sm:flex-row sm:text-start">
            <span>
              AdWise AI — {t("app.tagline")}
            </span>
            <span>{t("topbar.manualHint")}</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
