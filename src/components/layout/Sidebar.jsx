import { NavLink } from "react-router-dom";
import { LuBookOpen, LuDatabase, LuLayoutDashboard, LuMegaphone, LuPlus } from "react-icons/lu";
import { useApp } from "../../context/AppContext";
import { cn } from "../../lib/cn";
import Logo from "./Logo";

const WORKSPACE = [
  { to: "/", labelKey: "nav.dashboard", icon: LuLayoutDashboard, end: true },
  { to: "/campaigns", labelKey: "nav.campaigns", icon: LuMegaphone },
  { to: "/analyze", labelKey: "nav.analyze", icon: LuPlus },
];

const RESOURCES = [{ to: "/methodology", labelKey: "nav.methodology", icon: LuBookOpen }];

function NavItem({ item, onNavigate }) {
  const { t } = useApp();
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
          isActive
            ? "bg-brand-50 text-brand-700"
            : "text-ink-700 hover:bg-slate-50 hover:text-ink-900"
        )
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={cn(
              "absolute inset-y-2 start-0 w-1 rounded-full transition",
              isActive ? "bg-brand-600" : "bg-transparent"
            )}
          />
          <Icon className={cn("h-[18px] w-[18px]", isActive ? "text-brand-600" : "text-ink-400")} />
          {t(item.labelKey)}
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar({ onNavigate, variant = "desktop" }) {
  const { t } = useApp();
  const isDesktop = variant === "desktop";

  return (
    <aside
      className={
        isDesktop
          ? "hidden w-64 shrink-0 flex-col border-e border-slate-200 bg-white lg:flex"
          : "flex w-full flex-col"
      }
    >
      {isDesktop ? (
        <div className="px-5 py-5">
          <Logo />
        </div>
      ) : null}

      <nav className="flex-1 space-y-6 px-3 pb-4">
        <div>
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-ink-400">
            {t("nav.section.workspace")}
          </p>
          <div className="space-y-1">
            {WORKSPACE.map((item) => (
              <NavItem key={item.to} item={item} onNavigate={onNavigate} />
            ))}
          </div>
        </div>

        <div>
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-ink-400">
            {t("nav.section.resources")}
          </p>
          <div className="space-y-1">
            {RESOURCES.map((item) => (
              <NavItem key={item.to} item={item} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </nav>

      <div className="p-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-ink-700">
            <LuDatabase className="h-3.5 w-3.5 text-ink-400" />
            {t("topbar.manual")}
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-ink-500">{t("topbar.manualHint")}</p>
        </div>
      </div>
    </aside>
  );
}
