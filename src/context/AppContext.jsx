import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { campaignCount, translate } from "../lib/i18n";
import { SAMPLE_CAMPAIGNS } from "../lib/sampleData";
import {
  formatDate,
  formatInt,
  formatMoney,
  formatNumber,
  formatPercent,
} from "../lib/format";

const AppContext = createContext(null);

const LANG_KEY = "adwise.lang";
const CURRENCY_KEY = "adwise.currency";
const CAMPAIGNS_KEY = "adwise.campaigns.v1";

function readStoredCampaigns() {
  try {
    const raw = localStorage.getItem(CAMPAIGNS_KEY);
    if (raw === null) return SAMPLE_CAMPAIGNS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return SAMPLE_CAMPAIGNS;
  }
}

function initialLanguage() {
  const stored = localStorage.getItem(LANG_KEY);
  if (stored === "en" || stored === "ar") return stored;
  return typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("ar")
    ? "ar"
    : "en";
}

export function AppProvider({ children }) {
  const [language, setLanguageState] = useState(initialLanguage);
  const [currency, setCurrencyState] = useState(
    () => localStorage.getItem(CURRENCY_KEY) || "USD"
  );
  const [campaigns, setCampaigns] = useState(readStoredCampaigns);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === "ar" ? "rtl" : "ltr";
    localStorage.setItem(LANG_KEY, language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem(CURRENCY_KEY, currency);
  }, [currency]);

  useEffect(() => {
    try {
      localStorage.setItem(CAMPAIGNS_KEY, JSON.stringify(campaigns));
    } catch {
      // Storage can be full or blocked; the app keeps working in memory.
    }
  }, [campaigns]);

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang === "ar" ? "ar" : "en");
  }, []);

  const setCurrency = useCallback((code) => {
    setCurrencyState(code);
  }, []);

  const t = useCallback((key, vars) => translate(language, key, vars), [language]);

  const fmt = useMemo(
    () => ({
      money: (value, opts) => formatMoney(value, language, currency, opts),
      number: (value, opts) => formatNumber(value, language, opts),
      int: (value) => formatInt(value, language),
      pct: (value, opts) => formatPercent(value, language, opts),
      roas: (value) =>
        value === null || value === undefined
          ? "—"
          : `${formatNumber(value, language, { min: 2, max: 2 })}×`,
      date: (value) => formatDate(value, language),
      count: (value) => campaignCount(value, language),
    }),
    [language, currency]
  );

  const addCampaign = useCallback((campaign) => {
    setCampaigns((current) => [campaign, ...current]);
  }, []);

  const updateCampaign = useCallback((campaign) => {
    setCampaigns((current) => current.map((c) => (c.id === campaign.id ? campaign : c)));
  }, []);

  const deleteCampaign = useCallback((id) => {
    setCampaigns((current) => current.filter((c) => c.id !== id));
  }, []);

  const loadSamples = useCallback(() => {
    setCampaigns((current) => {
      const existing = new Set(current.map((c) => c.id));
      const missing = SAMPLE_CAMPAIGNS.filter((c) => !existing.has(c.id));
      return [...current, ...missing];
    });
  }, []);

  const removeSamples = useCallback(() => {
    setCampaigns((current) => current.filter((c) => !c.isSample));
  }, []);

  const hasSamples = campaigns.some((c) => c.isSample);

  const value = useMemo(
    () => ({
      language,
      dir: language === "ar" ? "rtl" : "ltr",
      setLanguage,
      currency,
      setCurrency,
      campaigns,
      addCampaign,
      updateCampaign,
      deleteCampaign,
      loadSamples,
      removeSamples,
      hasSamples,
      t,
      fmt,
    }),
    [
      language,
      currency,
      campaigns,
      addCampaign,
      updateCampaign,
      deleteCampaign,
      loadSamples,
      removeSamples,
      t,
      fmt,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
