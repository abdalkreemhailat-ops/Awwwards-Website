import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { cn } from "../../lib/cn";

export default function Logo({ className }) {
  const { t } = useApp();
  return (
    <Link to="/" className={cn("flex items-center gap-2.5", className)}>
      <img src="/adwise-mark.svg" alt="" className="h-9 w-9 rounded-xl shadow-sm" />
      <span className="leading-tight">
        <span className="block text-sm font-bold tracking-tight text-ink-900">
          AdWise <span className="text-brand-600">AI</span>
        </span>
        <span className="block text-[10px] font-medium uppercase tracking-wider text-ink-400">
          {t("app.tagline")}
        </span>
      </span>
    </Link>
  );
}
