import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, IndianRupee } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import { Reveal } from '@/components/Reveal';
import {
  DEFAULT_CALCULATOR_PRICING,
  loadCalculatorPricing,
  REVISION_TIERS,
  type CalculatorPricing,
  type PriceRange,
  type PricingRateId,
  type ProjectType,
  type RevisionTier,
} from '@/lib/pricing';

const PROJECT_OPTIONS: Array<{ id: ProjectType; title: string; description: string }> = [
  { id: 'website', title: 'Website', description: 'Business, portfolio, landing page or e-commerce site' },
  { id: 'webApp', title: 'Web application', description: 'Dashboard, SaaS platform or browser-based tool' },
  { id: 'mobileApp', title: 'Mobile app', description: 'iOS / Android application screens and functionality' },
  { id: 'designOnly', title: 'Design only', description: 'UI/UX or social and marketing creative deliverables' },
];

const FEATURE_OPTIONS: Array<{ id: PricingRateId; title: string; description: string }> = [
  { id: 'seo', title: 'SEO setup', description: 'Technical and on-page foundations' },
  { id: 'analytics', title: 'Google Analytics & Search Console', description: 'Traffic measurement and search visibility' },
  { id: 'cms', title: 'CMS or blog', description: 'Manage pages and publish articles' },
  { id: 'ecommerce', title: 'E-commerce', description: 'Product catalogue, cart and order flows' },
  { id: 'payment', title: 'Payment gateway', description: 'Online payment provider integration' },
  { id: 'booking', title: 'Booking or appointments', description: 'Scheduling, availability and bookings' },
  { id: 'authentication', title: 'User accounts', description: 'Sign-up, login and protected areas' },
  { id: 'integrations', title: 'External integrations', description: 'Connect APIs or third-party tools' },
];

type CreativeRateId = 'socialPost' | 'story' | 'reelCover' | 'reelEdit' | 'webBanner';

const CREATIVE_OPTIONS: Array<{ id: CreativeRateId; title: string }> = [
  { id: 'socialPost', title: 'Social media posts' },
  { id: 'story', title: 'Stories' },
  { id: 'reelCover', title: 'Reel covers' },
  { id: 'reelEdit', title: 'Reel edits / motion designs' },
  { id: 'webBanner', title: 'Website banners' },
];

const formatRupees = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

function multiplyRange(range: PriceRange, quantity: number): PriceRange {
  return { min: range.min * quantity, max: range.max * quantity };
}

function getInitialPricing(): { pricing: CalculatorPricing; error: string } {
  try {
    return { pricing: loadCalculatorPricing(), error: '' };
  } catch (error) {
    return {
      pricing: DEFAULT_CALCULATOR_PRICING,
      error: error instanceof Error ? error.message : 'Unable to load custom pricing. Using the default rates.',
    };
  }
}

export default function PriceCalculator() {
  const [initialPricing] = useState(getInitialPricing);
  const [pricing] = useState(initialPricing.pricing);
  const [projectType, setProjectType] = useState<ProjectType>('website');
  const [pageCount, setPageCount] = useState(5);
  const [includeDesign, setIncludeDesign] = useState(true);
  const [needsAdminPanel, setNeedsAdminPanel] = useState(false);
  const [selectedFeatures, setSelectedFeatures] = useState<PricingRateId[]>([]);
  const [creativeCounts, setCreativeCounts] = useState<Record<CreativeRateId, number>>({
    socialPost: 0,
    story: 0,
    reelCover: 0,
    reelEdit: 0,
    webBanner: 0,
  });
  const [revisionTier, setRevisionTier] = useState<RevisionTier>('1-5');

  useEffect(() => {
    document.title = 'Price Calculator — CodeByPii';
  }, []);

  const estimateLines = useMemo(() => {
    const lines: Array<{ label: string; price: PriceRange }> = [];
    const projectRate: Partial<Record<ProjectType, PricingRateId>> = {
      website: 'websitePage',
      webApp: 'webAppScreen',
      mobileApp: 'mobileAppScreen',
    };
    const quantityLabel: Record<Exclude<ProjectType, 'designOnly'>, string> = {
      website: 'pages',
      webApp: 'screens',
      mobileApp: 'screens',
    };

    if (projectType !== 'designOnly') {
      const rateId = projectRate[projectType];
      if (rateId) {
        lines.push({
          label: `${PROJECT_OPTIONS.find((option) => option.id === projectType)?.title} development · ${pageCount} ${quantityLabel[projectType]}`,
          price: multiplyRange(pricing.rates[rateId], pageCount),
        });
      }
      if (includeDesign) {
        lines.push({
          label: `UI/UX design · ${pageCount} ${quantityLabel[projectType]}`,
          price: multiplyRange(pricing.rates.uiDesignScreen, pageCount),
        });
      }
      if (needsAdminPanel) {
        lines.push({ label: 'Admin dashboard', price: pricing.rates.adminPanel });
      }
      for (const feature of FEATURE_OPTIONS) {
        if (selectedFeatures.includes(feature.id)) {
          lines.push({ label: feature.title, price: pricing.rates[feature.id] });
        }
      }
    }

    for (const creative of CREATIVE_OPTIONS) {
      const quantity = creativeCounts[creative.id];
      if (quantity > 0) {
        lines.push({
          label: `${creative.title} · ${quantity}`,
          price: multiplyRange(pricing.rates[creative.id], quantity),
        });
      }
    }
    return lines;
  }, [creativeCounts, includeDesign, needsAdminPanel, pageCount, pricing, projectType, selectedFeatures]);

  const subtotal = estimateLines.reduce(
    (total, line) => ({
      min: total.min + line.price.min,
      max: total.max + line.price.max,
    }),
    { min: 0, max: 0 },
  );
  const surchargePercent = pricing.revisionSurcharge[revisionTier];
  const estimate = estimateLines.length > 0
    ? {
        min: Math.round(subtotal.min * (1 + surchargePercent / 100)),
        max: Math.round(subtotal.max * (1 + surchargePercent / 100)),
      }
    : null;

  const toggleFeature = (featureId: PricingRateId) => {
    setSelectedFeatures((current) =>
      current.includes(featureId)
        ? current.filter((id) => id !== featureId)
        : [...current, featureId],
    );
  };

  const sectionStyle = { background: '#192720', border: '1px solid #344139' };
  const inputStyle = { background: '#101B17', color: '#F4F2EA', border: '1px solid #344139' };

  return (
    <PageTransition>
      <section className="min-h-screen py-28 md:py-36" style={{ background: '#101B17' }}>
        <div className="container-custom max-w-6xl">
          <Reveal>
            <span className="text-xs uppercase tracking-widest font-semibold mb-4 block" style={{ color: '#C5F36B' }}>
              Project estimate
            </span>
            <h1 className="font-display font-bold leading-tight mb-5" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#F4F2EA' }}>
              Build a clear project estimate.
            </h1>
            <p className="text-lg leading-relaxed max-w-2xl mb-12" style={{ color: '#A7B4AA' }}>
              Choose your platform, page or screen count, features, creative deliverables and revision range to see an indicative budget.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.8fr] gap-8 items-start">
            <div className="space-y-6">
              <Reveal delay={0.05}>
                <section className="p-6 md:p-8 rounded-2xl" style={sectionStyle}>
                  <h2 className="font-display font-semibold text-xl mb-2" style={{ color: '#F4F2EA' }}>
                    1. What are you building?
                  </h2>
                  <p className="text-sm mb-5" style={{ color: '#A7B4AA' }}>Choose the closest project type.</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {PROJECT_OPTIONS.map((option) => {
                      const selected = projectType === option.id;
                      return (
                        <label
                          key={option.id}
                          className="flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-colors"
                          style={{
                            background: selected ? 'rgba(197, 243, 107, 0.08)' : '#101B17',
                            border: `1px solid ${selected ? '#C5F36B' : '#344139'}`,
                          }}
                        >
                          <input
                            type="radio"
                            name="projectType"
                            value={option.id}
                            checked={selected}
                            onChange={() => setProjectType(option.id)}
                            className="mt-1 accent-lime-400"
                          />
                          <span className="flex-1">
                            <span className="block font-medium" style={{ color: '#F4F2EA' }}>{option.title}</span>
                            <span className="block text-xs mt-1" style={{ color: '#A7B4AA' }}>{option.description}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  {projectType !== 'designOnly' && (
                    <div className="grid sm:grid-cols-2 gap-4 mt-5">
                      <label className="block text-sm" style={{ color: '#F4F2EA' }}>
                        Number of {projectType === 'website' ? 'pages' : 'screens'}
                        <input
                          type="number"
                          min={1}
                          max={100}
                          value={pageCount}
                          onChange={(event) => setPageCount(Math.min(100, Math.max(1, Number(event.target.value) || 1)))}
                          className="block w-full mt-2 rounded-lg px-4 py-3 text-sm outline-none"
                          style={inputStyle}
                        />
                        <span className="block text-xs mt-1" style={{ color: '#A7B4AA' }}>Enter 1–100 pages or screens.</span>
                      </label>
                      <div className="space-y-3">
                        <label className="flex items-start gap-3 p-3 rounded-xl cursor-pointer" style={{ background: '#101B17' }}>
                          <input
                            type="checkbox"
                            checked={includeDesign}
                            onChange={(event) => setIncludeDesign(event.target.checked)}
                            className="mt-1 accent-lime-400"
                          />
                          <span>
                            <span className="block text-sm font-medium" style={{ color: '#F4F2EA' }}>Include UI/UX design</span>
                            <span className="block text-xs mt-1" style={{ color: '#A7B4AA' }}>Charged per page or screen.</span>
                          </span>
                        </label>
                        <label className="flex items-start gap-3 p-3 rounded-xl cursor-pointer" style={{ background: '#101B17' }}>
                          <input
                            type="checkbox"
                            checked={needsAdminPanel}
                            onChange={(event) => setNeedsAdminPanel(event.target.checked)}
                            className="mt-1 accent-lime-400"
                          />
                          <span>
                            <span className="block text-sm font-medium" style={{ color: '#F4F2EA' }}>I need an admin dashboard</span>
                            <span className="block text-xs mt-1" style={{ color: '#A7B4AA' }}>For managing content, users or orders.</span>
                          </span>
                        </label>
                      </div>
                    </div>
                  )}
                  {projectType === 'designOnly' && (
                    <p className="text-sm mt-5 p-4 rounded-xl" style={{ background: '#101B17', color: '#A7B4AA' }}>
                      No development is included. Add the creative deliverables you need below.
                    </p>
                  )}
                </section>
              </Reveal>

              {projectType !== 'designOnly' && (
                <Reveal delay={0.1}>
                  <section className="p-6 md:p-8 rounded-2xl" style={sectionStyle}>
                    <h2 className="font-display font-semibold text-xl mb-2" style={{ color: '#F4F2EA' }}>
                      2. Features and integrations
                    </h2>
                    <p className="text-sm mb-5" style={{ color: '#A7B4AA' }}>Select only the functionality you need.</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {FEATURE_OPTIONS.map((feature) => {
                        const selected = selectedFeatures.includes(feature.id);
                        return (
                          <label
                            key={feature.id}
                            className="flex items-start gap-3 p-4 rounded-xl cursor-pointer"
                            style={{
                              background: selected ? 'rgba(197, 243, 107, 0.08)' : '#101B17',
                              border: `1px solid ${selected ? '#C5F36B' : '#344139'}`,
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={selected}
                              onChange={() => toggleFeature(feature.id)}
                              className="mt-1 accent-lime-400"
                            />
                            <span className="flex-1">
                              <span className="block text-sm font-medium" style={{ color: '#F4F2EA' }}>{feature.title}</span>
                              <span className="block text-xs mt-1" style={{ color: '#A7B4AA' }}>{feature.description}</span>
                            </span>
                            {selected && <Check size={16} style={{ color: '#C5F36B' }} aria-hidden="true" />}
                          </label>
                        );
                      })}
                    </div>
                  </section>
                </Reveal>
              )}

              <Reveal delay={0.15}>
                <section className="p-6 md:p-8 rounded-2xl" style={sectionStyle}>
                  <h2 className="font-display font-semibold text-xl mb-2" style={{ color: '#F4F2EA' }}>
                    {projectType === 'designOnly' ? '2.' : '3.'} Creative deliverables
                  </h2>
                  <p className="text-sm mb-5" style={{ color: '#A7B4AA' }}>Add quantities for the designs or content assets you need.</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {CREATIVE_OPTIONS.map((creative) => (
                      <label key={creative.id} className="block text-sm" style={{ color: '#F4F2EA' }}>
                        {creative.title}
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={creativeCounts[creative.id] || ''}
                          onChange={(event) => {
                            const quantity = Math.min(100, Math.max(0, Number(event.target.value) || 0));
                            setCreativeCounts((current) => ({ ...current, [creative.id]: quantity }));
                          }}
                          placeholder="0"
                          className="block w-full mt-2 rounded-lg px-4 py-3 text-sm outline-none"
                          style={inputStyle}
                        />
                      </label>
                    ))}
                  </div>
                </section>
              </Reveal>

              <Reveal delay={0.2}>
                <section className="p-6 md:p-8 rounded-2xl" style={sectionStyle}>
                  <h2 className="font-display font-semibold text-xl mb-2" style={{ color: '#F4F2EA' }}>
                    {projectType === 'designOnly' ? '3.' : '4.'} Revision rounds
                  </h2>
                  <p className="text-sm mb-4" style={{ color: '#A7B4AA' }}>
                    More revision rounds add time to the project. Choose your expected range.
                  </p>
                  <label className="block text-sm" style={{ color: '#F4F2EA' }}>
                    Revisions
                    <select
                      value={revisionTier}
                      onChange={(event) => setRevisionTier(event.target.value as RevisionTier)}
                      className="block w-full sm:max-w-sm mt-2 rounded-lg px-4 py-3 text-sm outline-none"
                      style={inputStyle}
                    >
                      {REVISION_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.id}>{tier.label}</option>
                      ))}
                    </select>
                  </label>
                </section>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <aside className="p-6 md:p-8 rounded-2xl lg:sticky lg:top-24" style={{ background: '#F4F2EA' }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: '#C5F36B', color: '#101B17' }}>
                  <IndianRupee size={21} />
                </div>
                <h2 className="font-display font-semibold text-xl mb-2" style={{ color: '#101B17' }}>
                  Estimated budget
                </h2>
                {initialPricing.error && (
                  <p className="text-xs leading-relaxed mb-4" role="status" style={{ color: '#8a4b16' }}>
                    {initialPricing.error} Built-in rates are being used.
                  </p>
                )}

                {estimate ? (
                  <>
                    <p className="text-2xl font-display font-bold mb-2" style={{ color: '#101B17' }}>
                      {formatRupees(estimate.min)} – {formatRupees(estimate.max)}
                    </p>
                    <p className="text-sm leading-relaxed mb-5" style={{ color: '#5a6b60' }}>
                      Indicative one-time estimate in INR.
                    </p>
                    <div className="border-t pt-4 space-y-3" style={{ borderColor: '#d8d6ca' }}>
                      {estimateLines.map((line) => (
                        <div key={line.label} className="flex justify-between gap-3 text-xs">
                          <span style={{ color: '#5a6b60' }}>{line.label}</span>
                          <span className="text-right font-medium whitespace-nowrap" style={{ color: '#101B17' }}>
                            {formatRupees(line.price.min)}–{formatRupees(line.price.max)}
                          </span>
                        </div>
                      ))}
                      {surchargePercent > 0 && (
                        <div className="flex justify-between gap-3 text-xs">
                          <span style={{ color: '#5a6b60' }}>Revision allowance ({surchargePercent}%)</span>
                          <span className="text-right font-medium" style={{ color: '#101B17' }}>
                            {formatRupees(estimate.min - subtotal.min)}–{formatRupees(estimate.max - subtotal.max)}
                          </span>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <p className="text-sm leading-relaxed" style={{ color: '#5a6b60' }}>
                    Add at least one creative deliverable to calculate a design-only estimate.
                  </p>
                )}

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 mt-7 px-5 py-3 rounded-full font-semibold text-sm transition-all hover:gap-3"
                  style={{ background: '#101B17', color: '#F4F2EA' }}
                >
                  Discuss your project <ArrowRight size={16} />
                </Link>
                <p className="text-xs leading-relaxed mt-5" style={{ color: '#5a6b60' }}>
                  This is a starting estimate, not a final quote. Hosting, domain, taxes, app-store fees and paid third-party services are not included.
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
