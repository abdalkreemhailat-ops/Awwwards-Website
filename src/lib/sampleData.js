const day = 24 * 60 * 60 * 1000;
const ago = (days) => new Date(Date.now() - days * day).toISOString();

/**
 * Demonstration campaigns. These are clearly marked as samples and can be
 * removed from the dashboard at any time. They exist so a new user can see
 * a populated dashboard before entering their own numbers.
 */
export const SAMPLE_CAMPAIGNS = [
  {
    id: "sample-ramadan-skincare",
    name: "Ramadan Sale — Skincare",
    platform: "facebook",
    spend: 1200,
    impressions: 84000,
    clicks: 2100,
    conversions: 84,
    revenue: 4200,
    productCost: 1050,
    createdAt: ago(26),
    isSample: true,
  },
  {
    id: "sample-summer-collection",
    name: "Summer Collection Launch",
    platform: "instagram",
    spend: 800,
    impressions: 62000,
    clicks: 1550,
    conversions: 46,
    revenue: 2300,
    productCost: 690,
    createdAt: ago(19),
    isSample: true,
  },
  {
    id: "sample-running-shoes",
    name: "Search — Running Shoes",
    platform: "google",
    spend: 1500,
    impressions: 41000,
    clicks: 2050,
    conversions: 123,
    revenue: 7380,
    productCost: 2214,
    createdAt: ago(12),
    isSample: true,
  },
  {
    id: "sample-abandoned-cart",
    name: "Retargeting — Abandoned Cart",
    platform: "instagram",
    spend: 450,
    impressions: 21000,
    clicks: 630,
    conversions: 63,
    revenue: 1890,
    productCost: 441,
    createdAt: ago(8),
    isSample: true,
  },
  {
    id: "sample-brand-awareness",
    name: "Display — Brand Awareness",
    platform: "google",
    spend: 600,
    impressions: 150000,
    clicks: 900,
    conversions: 9,
    revenue: 450,
    productCost: 135,
    createdAt: ago(4),
    isSample: true,
  },
];

/** Values used by the "fill with sample" action inside the form. */
export const SAMPLE_FORM_VALUES = {
  name: "Ramadan Sale — Skincare",
  platform: "facebook",
  spend: "1200",
  impressions: "84000",
  clicks: "2100",
  conversions: "84",
  revenue: "4200",
  productCost: "1050",
};

export const EMPTY_FORM = {
  name: "",
  platform: "facebook",
  spend: "",
  impressions: "",
  clicks: "",
  conversions: "",
  revenue: "",
  productCost: "",
};
