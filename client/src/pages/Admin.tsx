import { FormEvent, useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import {
  DEFAULT_CALCULATOR_PRICING,
  loadCalculatorPricing,
  PRICING_RATE_FIELDS,
  REVISION_TIERS,
  saveCalculatorPricing,
  type CalculatorPricing,
  type PricingRateId,
  type RevisionTier,
} from '@/lib/pricing';

type RateDraft = Record<PricingRateId, { min: string; max: string }>;
type RevisionDraft = Record<RevisionTier, string>;

function createRateDraft(pricing: CalculatorPricing): RateDraft {
  return Object.fromEntries(
    PRICING_RATE_FIELDS.map(({ id }) => [
      id,
      { min: String(pricing.rates[id].min), max: String(pricing.rates[id].max) },
    ]),
  ) as RateDraft;
}

function createRevisionDraft(pricing: CalculatorPricing): RevisionDraft {
  return Object.fromEntries(
    REVISION_TIERS.map(({ id }) => [id, String(pricing.revisionSurcharge[id])]),
  ) as RevisionDraft;
}

function getInitialAdminData() {
  try {
    const pricing = loadCalculatorPricing();
    return {
      rates: createRateDraft(pricing),
      revisions: createRevisionDraft(pricing),
      error: '',
    };
  } catch (error) {
    return {
      rates: createRateDraft(DEFAULT_CALCULATOR_PRICING),
      revisions: createRevisionDraft(DEFAULT_CALCULATOR_PRICING),
      error: error instanceof Error ? error.message : 'Unable to load saved calculator rates.',
    };
  }
}

export default function Admin() {
  const [initialData] = useState(getInitialAdminData);
  const [rates, setRates] = useState<RateDraft>(initialData.rates);
  const [revisions, setRevisions] = useState<RevisionDraft>(initialData.revisions);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    document.title = 'Admin — Calculator pricing — CodeByPii';
  }, []);

  const updateRate = (rateId: PricingRateId, field: 'min' | 'max', value: string) => {
    setSaved(false);
    setRates((current) => ({
      ...current,
      [rateId]: { ...current[rateId], [field]: value },
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSaved(false);

    const nextRates: CalculatorPricing['rates'] = { ...DEFAULT_CALCULATOR_PRICING.rates };
    for (const field of PRICING_RATE_FIELDS) {
      const { min, max } = rates[field.id];
      const minPrice = Number(min);
      const maxPrice = Number(max);
      if (!min.trim() || !max.trim() || !Number.isFinite(minPrice) || !Number.isFinite(maxPrice) || minPrice < 0 || maxPrice < minPrice) {
        setError(`Enter a valid non-negative range for ${field.label}. The maximum must be at least the minimum.`);
        return;
      }
      nextRates[field.id] = { min: minPrice, max: maxPrice };
    }

    const nextSurcharges: CalculatorPricing['revisionSurcharge'] = { ...DEFAULT_CALCULATOR_PRICING.revisionSurcharge };
    for (const tier of REVISION_TIERS) {
      const surcharge = Number(revisions[tier.id]);
      if (!revisions[tier.id].trim() || !Number.isFinite(surcharge) || surcharge < 0 || surcharge > 100) {
        setError(`Enter a revision surcharge from 0% to 100% for ${tier.label}.`);
        return;
      }
      nextSurcharges[tier.id] = surcharge;
    }

    try {
      saveCalculatorPricing({ rates: nextRates, revisionSurcharge: nextSurcharges });
      setSaved(true);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save calculator rates in this browser.');
    }
  };

  const fieldClass = 'w-full rounded-lg px-4 py-3 text-sm outline-none';
  const fieldStyle = { background: '#101B17', color: '#F4F2EA', border: '1px solid #344139' };
  const groups = Array.from(new Set(PRICING_RATE_FIELDS.map(({ group }) => group)));

  return (
    <div className="min-h-screen px-4 py-8 md:px-8" style={{ background: '#101B17', color: '#F4F2EA' }}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#C5F36B' }}>Admin panel</p>
          <h1 className="font-display font-bold text-3xl md:text-4xl mb-3">Calculator pricing</h1>
          <p className="text-sm md:text-base" style={{ color: '#A7B4AA' }}>
            Set the estimate ranges for pages, app screens, website features and creative deliverables. Enter prices in Indian rupees.
          </p>
          <p className="text-xs mt-3" style={{ color: '#A7B4AA' }}>
            Custom rates are saved in this browser. Other visitors use the built-in estimate ranges.
          </p>
        </div>

        {initialData.error && (
          <div className="p-4 rounded-xl mb-6 text-sm" role="alert" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#fca5a5' }}>
            {initialData.error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {groups.map((group) => (
            <section key={group} className="p-5 md:p-6 rounded-2xl" style={{ background: '#192720', border: '1px solid #344139' }}>
              <h2 className="font-display font-semibold text-xl mb-5">{group}</h2>
              <div className="space-y-4">
                {PRICING_RATE_FIELDS.filter((field) => field.group === group).map((field) => (
                  <div key={field.id} className="grid md:grid-cols-[1fr_auto] md:items-center gap-3 md:gap-6">
                    <div>
                      <h3 className="text-sm font-medium">{field.label}</h3>
                      <p className="text-xs mt-1" style={{ color: '#A7B4AA' }}>{field.unit}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 md:w-[360px]">
                      {(['min', 'max'] as const).map((bound) => (
                        <label key={bound} className="block">
                          <span className="block text-xs mb-1.5 capitalize" style={{ color: '#A7B4AA' }}>{bound} price</span>
                          <span className="flex items-center rounded-lg px-3" style={{ background: '#101B17', border: '1px solid #344139' }}>
                            <span className="text-sm" style={{ color: '#A7B4AA' }}>₹</span>
                            <input
                              type="number"
                              min="0"
                              step="100"
                              inputMode="numeric"
                              value={rates[field.id][bound]}
                              onChange={(event) => updateRate(field.id, bound, event.target.value)}
                              aria-label={`${field.label} ${bound} price in rupees`}
                              className="w-full bg-transparent px-2 py-3 text-sm outline-none"
                            />
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}

          <section className="p-5 md:p-6 rounded-2xl" style={{ background: '#192720', border: '1px solid #344139' }}>
            <h2 className="font-display font-semibold text-xl mb-2">Revision surcharge</h2>
            <p className="text-sm mb-5" style={{ color: '#A7B4AA' }}>
              Applied to the estimate subtotal for the selected revision range. Set to 0% if you do not want revisions to change the price.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {REVISION_TIERS.map((tier) => (
                <label key={tier.id} className="block text-sm">
                  {tier.label}
                  <span className="flex items-center rounded-lg px-3 mt-2" style={{ background: '#101B17', border: '1px solid #344139' }}>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="1"
                      inputMode="numeric"
                      value={revisions[tier.id]}
                      onChange={(event) => {
                        setSaved(false);
                        setRevisions((current) => ({ ...current, [tier.id]: event.target.value }));
                      }}
                      aria-label={`${tier.label} price surcharge percentage`}
                      className="w-full bg-transparent px-2 py-3 text-sm outline-none"
                    />
                    <span className="text-sm" style={{ color: '#A7B4AA' }}>%</span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          {error && (
            <p className="p-4 rounded-xl text-sm" role="alert" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#fca5a5' }}>
              {error}
            </p>
          )}
          {saved && (
            <p className="p-4 rounded-xl text-sm" role="status" style={{ background: 'rgba(197, 243, 107, 0.08)', border: '1px solid rgba(197, 243, 107, 0.3)', color: '#D5E4D9' }}>
              Calculator rates saved in this browser.
            </p>
          )}
          <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm" style={{ background: '#C5F36B', color: '#101B17' }}>
            <Save size={16} /> Save calculator rates
          </button>
        </form>
      </div>
    </div>
  );
}
