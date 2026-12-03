import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function NotFound() {
  const { t } = useApp();
  return (
    <div className="card flex flex-col items-center px-6 py-16 text-center">
      <p className="text-5xl font-bold tracking-tight text-brand-200">404</p>
      <h1 className="mt-3 text-lg font-semibold text-ink-900">{t("notFound.title")}</h1>
      <p className="mt-1 text-sm text-ink-500">{t("notFound.body")}</p>
      <Link to="/" className="btn-primary mt-6">
        {t("notFound.cta")}
      </Link>
    </div>
  );
}
