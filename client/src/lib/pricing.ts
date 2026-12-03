export interface PriceRange {
  min: number;
  max: number;
}

export type ProjectType = 'website' | 'webApp' | 'mobileApp' | 'designOnly';
export type RevisionTier = '1-5' | '6-10' | '11-15' | '16+';

export type PricingRateId =
  | 'websitePage'
  | 'webAppScreen'
  | 'mobileAppScreen'
  | 'uiDesignScreen'
  | 'adminPanel'
  | 'seo'
  | 'analytics'
  | 'cms'
  | 'ecommerce'
  | 'payment'
  | 'booking'
  | 'authentication'
  | 'integrations'
  | 'socialPost'
  | 'story'
  | 'reelCover'
  | 'reelEdit'
  | 'webBanner';

export interface PricingRateField {
  id: PricingRateId;
  group: 'Build & design' | 'Website features' | 'Creative deliverables';
  label: string;
  unit: string;
}

export interface CalculatorPricing {
  rates: Record<PricingRateId, PriceRange>;
  revisionSurcharge: Record<RevisionTier, number>;
}

export const PRICING_RATE_FIELDS: PricingRateField[] = [
  { id: 'websitePage', group: 'Build & design', label: 'Website page development', unit: 'per page' },
  { id: 'webAppScreen', group: 'Build & design', label: 'Web application development', unit: 'per screen' },
  { id: 'mobileAppScreen', group: 'Build & design', label: 'Mobile application development', unit: 'per screen' },
  { id: 'uiDesignScreen', group: 'Build & design', label: 'UI/UX design', unit: 'per page or screen' },
  { id: 'adminPanel', group: 'Build & design', label: 'Admin dashboard', unit: 'one-time' },
  { id: 'seo', group: 'Website features', label: 'SEO setup', unit: 'one-time' },
  { id: 'analytics', group: 'Website features', label: 'Google Analytics & Search Console', unit: 'one-time' },
  { id: 'cms', group: 'Website features', label: 'CMS / blog setup', unit: 'one-time' },
  { id: 'ecommerce', group: 'Website features', label: 'E-commerce functionality', unit: 'one-time' },
  { id: 'payment', group: 'Website features', label: 'Payment gateway integration', unit: 'one-time' },
  { id: 'booking', group: 'Website features', label: 'Booking / appointment system', unit: 'one-time' },
  { id: 'authentication', group: 'Website features', label: 'User accounts & authentication', unit: 'one-time' },
  { id: 'integrations', group: 'Website features', label: 'Third-party / API integrations', unit: 'one-time' },
  { id: 'socialPost', group: 'Creative deliverables', label: 'Social media post design', unit: 'per post' },
  { id: 'story', group: 'Creative deliverables', label: 'Story design', unit: 'per story' },
  { id: 'reelCover', group: 'Creative deliverables', label: 'Reel cover design', unit: 'per cover' },
  { id: 'reelEdit', group: 'Creative deliverables', label: 'Short reel edit / motion design', unit: 'per reel' },
  { id: 'webBanner', group: 'Creative deliverables', label: 'Website banner design', unit: 'per banner' },
];

export const REVISION_TIERS: Array<{ id: RevisionTier; label: string }> = [
  { id: '1-5', label: '1–5 rounds' },
  { id: '6-10', label: '6–10 rounds' },
  { id: '11-15', label: '11–15 rounds' },
  { id: '16+', label: '16+ rounds' },
];

export const DEFAULT_CALCULATOR_PRICING: CalculatorPricing = {
  rates: {
    websitePage: { min: 4000, max: 8000 },
    webAppScreen: { min: 7000, max: 14000 },
    mobileAppScreen: { min: 9000, max: 18000 },
    uiDesignScreen: { min: 2000, max: 4000 },
    adminPanel: { min: 15000, max: 30000 },
    seo: { min: 4000, max: 10000 },
    analytics: { min: 2000, max: 5000 },
    cms: { min: 8000, max: 18000 },
    ecommerce: { min: 15000, max: 35000 },
    payment: { min: 5000, max: 12000 },
    booking: { min: 6000, max: 15000 },
    authentication: { min: 5000, max: 12000 },
    integrations: { min: 5000, max: 20000 },
    socialPost: { min: 500, max: 1200 },
    story: { min: 400, max: 1000 },
    reelCover: { min: 500, max: 1200 },
    reelEdit: { min: 1500, max: 4000 },
    webBanner: { min: 800, max: 2500 },
  },
  revisionSurcharge: {
    '1-5': 0,
    '6-10': 10,
    '11-15': 20,
    '16+': 30,
  },
};

const STORAGE_KEY = 'codebypii-calculator-pricing-v2';
const RATE_IDS = PRICING_RATE_FIELDS.map(({ id }) => id);
const REVISION_TIER_IDS = REVISION_TIERS.map(({ id }) => id);

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

function isPriceRange(value: unknown): value is PriceRange {
  if (!isRecord(value)) return false;
  return typeof value.min === 'number'
    && Number.isFinite(value.min)
    && value.min >= 0
    && typeof value.max === 'number'
    && Number.isFinite(value.max)
    && value.max >= value.min;
}

function isCalculatorPricing(value: unknown): value is CalculatorPricing {
  if (!isRecord(value) || !isRecord(value.rates) || !isRecord(value.revisionSurcharge)) return false;
  return RATE_IDS.every((id) => isPriceRange(value.rates[id]))
    && REVISION_TIER_IDS.every((id) => {
      const surcharge = value.revisionSurcharge[id];
      return typeof surcharge === 'number' && Number.isFinite(surcharge) && surcharge >= 0 && surcharge <= 100;
    });
}

export function loadCalculatorPricing(): CalculatorPricing {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) return DEFAULT_CALCULATOR_PRICING;

  let parsed: unknown;
  try {
    parsed = JSON.parse(saved);
  } catch {
    throw new Error('Saved calculator pricing is invalid. Review and save the rates again in admin.');
  }
  if (!isCalculatorPricing(parsed)) {
    throw new Error('Saved calculator pricing is invalid. Review and save the rates again in admin.');
  }
  return parsed;
}

export function saveCalculatorPricing(pricing: CalculatorPricing): void {
  if (!isCalculatorPricing(pricing)) {
    throw new Error('Calculator rates are invalid. Enter non-negative prices and valid revision percentages.');
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pricing));
}
