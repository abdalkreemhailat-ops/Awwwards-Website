const LOCALES = { en: "en-US", ar: "ar-EG-u-nu-latn" };

export const CURRENCIES = [
  { code: "USD", label: "USD — US Dollar" },
  { code: "EUR", label: "EUR — Euro" },
  { code: "GBP", label: "GBP — British Pound" },
  { code: "SAR", label: "SAR — Saudi Riyal" },
  { code: "AED", label: "AED — UAE Dirham" },
  { code: "JOD", label: "JOD — Jordanian Dinar" },
  { code: "EGP", label: "EGP — Egyptian Pound" },
];

export function localeFor(lang) {
  return LOCALES[lang] || LOCALES.en;
}

// Wrap Latin numbers in an LTR isolate so they read correctly inside Arabic text.
function isolate(lang, text) {
  return lang === "ar" ? `\u2066${text}\u2069` : text;
}

export function formatNumber(value, lang, opts = {}) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  const { min, max, ...rest } = opts;
  const nf = new Intl.NumberFormat(localeFor(lang), {
    minimumFractionDigits: min ?? 0,
    maximumFractionDigits: max ?? 2,
    ...rest,
  });
  return isolate(lang, nf.format(value));
}

export function formatInt(value, lang) {
  return formatNumber(value, lang, { maximumFractionDigits: 0 });
}

export function formatMoney(value, lang, currency, opts = {}) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  const nf = new Intl.NumberFormat(localeFor(lang), {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: opts.min ?? 0,
    maximumFractionDigits: opts.max ?? 2,
  });
  return isolate(lang, nf.format(value));
}

/** value is already a percentage (12.5 -> "12.5%"). */
export function formatPercent(value, lang, opts = {}) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  const nf = new Intl.NumberFormat(localeFor(lang), {
    style: "percent",
    minimumFractionDigits: opts.min ?? 0,
    maximumFractionDigits: opts.max ?? 2,
  });
  return isolate(lang, nf.format(value / 100));
}

export function formatRoas(value, lang) {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return isolate(lang, `${new Intl.NumberFormat(localeFor(lang), {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)}×`);
}

export function formatDate(iso, lang) {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat(localeFor(lang), {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export function currencySymbol(currency) {
  const symbols = { USD: "$", EUR: "€", GBP: "£", SAR: "SAR", AED: "AED", JOD: "JOD", EGP: "EGP" };
  return symbols[currency] || currency;
}
