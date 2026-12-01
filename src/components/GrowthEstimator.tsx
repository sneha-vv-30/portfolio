import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';

interface BenchmarkModel {
  id: string;
  label: string;
  referenceClient: string;
  unitLabel: string;
  lowCostPerResult: number;
  highCostPerResult: number;
  defaultBudget: number;
  reachMultiplier: number;
  note: string;
}

const MODELS: BenchmarkModel[] = [
  {
    id: 'ecommerce',
    label: 'E-Commerce Sales',
    referenceClient: 'Based on Sytro Bags benchmark (₹244.16 CPP)',
    unitLabel: 'Estimated Website Purchases',
    lowCostPerResult: 215,
    highCostPerResult: 265,
    defaultBudget: 45000,
    reachMultiplier: 7.4,
    note: 'Includes Meta sales conversion ads + Click-to-WhatsApp cart recovery.',
  },
  {
    id: 'education-leads',
    label: 'Education & Admissions',
    referenceClient: 'Based on Nextgrade Career benchmark (₹66.70–₹87.78 CPL)',
    unitLabel: 'Estimated Qualified Student Leads',
    lowCostPerResult: 67,
    highCostPerResult: 88,
    defaultBudget: 30000,
    reachMultiplier: 9.2,
    note: 'Segmented Instant Form campaigns paired with localized creatives.',
  },
  {
    id: 'messaging-inquiries',
    label: 'Direct WhatsApp & DM Inquiries',
    referenceClient: 'Based on Cardea Healthcare benchmark (₹35.40–₹75.75/chat)',
    unitLabel: 'Estimated Qualified Conversations',
    lowCostPerResult: 36,
    highCostPerResult: 75,
    defaultBudget: 25000,
    reachMultiplier: 10.5,
    note: 'High-intent video creatives routed directly to your admissions or sales desk.',
  },
];

interface GrowthEstimatorProps {
  onApplyPlan: (prefill: { service: string; message: string }) => void;
}

export function GrowthEstimator({ onApplyPlan }: GrowthEstimatorProps) {
  const [selectedId, setSelectedId] = useState<string>(MODELS[0].id);
  const [monthlyBudget, setMonthlyBudget] = useState<number>(MODELS[0].defaultBudget);

  const activeModel = useMemo(
    () => MODELS.find((m) => m.id === selectedId) ?? MODELS[0],
    [selectedId],
  );

  const handleSelectModel = (model: BenchmarkModel) => {
    setSelectedId(model.id);
    setMonthlyBudget(model.defaultBudget);
  };

  const minResults = Math.round(monthlyBudget / activeModel.highCostPerResult);
  const maxResults = Math.round(monthlyBudget / activeModel.lowCostPerResult);
  const estimatedReach = Math.round(monthlyBudget * activeModel.reachMultiplier);

  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  const handleUseEstimate = () => {
    const serviceMap: Record<string, string> = {
      ecommerce: 'Meta Ads & Performance Marketing',
      'education-leads': 'Meta Ads & Performance Marketing',
      'messaging-inquiries': 'WhatsApp & Lead Retention Funnel',
    };
    onApplyPlan({
      service: serviceMap[activeModel.id] ?? 'Full-Stack Brand Retainer',
      message: `Hi Adersh, I modeled a ${activeModel.label} campaign with an estimated monthly ad budget of ${formatINR(monthlyBudget)} (targeting ${minResults}–${maxResults} ${activeModel.unitLabel.toLowerCase().replace('estimated ', '')}). I would like to discuss launching this for our brand.`,
    });
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="border-b border-white/10 bg-[#0E1014] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#14171C] p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#D4AF6A]">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Interactive Campaign Planner</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F3EE] text-balance sm:text-3xl">
                Estimate monthly campaign output from past Kerala benchmarks
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A9B0B8]">
                Select your primary acquisition model and slide your monthly ad budget to preview realistic outcome ranges grounded in Adersh’s documented Meta Ads results.
              </p>

              {/* Category selector tabs */}
              <div
                role="tablist"
                aria-label="Select campaign benchmark model"
                className="mt-6 flex flex-wrap gap-2"
              >
                {MODELS.map((model) => {
                  const active = model.id === activeModel.id;
                  return (
                    <button
                      key={model.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectModel(model)}
                      className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap min-h-[38px] ${
                        active
                          ? 'border-[#D4AF6A] bg-[#D4AF6A] text-[#0A0B0D]'
                          : 'border-white/12 bg-[#0A0B0D] text-[#C8CFD6] hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {model.label}
                    </button>
                  );
                })}
              </div>

              {/* Budget Slider */}
              <div className="mt-7">
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="budget-range"
                    className="text-xs font-semibold text-[#C8CFD6]"
                  >
                    Monthly Ad Spend
                  </label>
                  <span className="font-mono-tabular text-xl font-bold text-[#D4AF6A]">
                    {formatINR(monthlyBudget)}
                  </span>
                </div>
                <input
                  id="budget-range"
                  type="range"
                  min={15000}
                  max={250000}
                  step={5000}
                  value={monthlyBudget}
                  onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                  className="gold-slider mt-3 w-full"
                />
                <div className="mt-2 flex justify-between font-mono-tabular text-[11px] text-[#7D858E]">
                  <span>₹15,000</span>
                  <span>₹1,00,000</span>
                  <span>₹2,50,000</span>
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs text-[#8D959E]">
              {activeModel.referenceClient}
            </p>
          </div>

          {/* Right Live Output Panel */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0A0B0D] p-6 lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#A9B0B8]">
                {activeModel.unitLabel}
              </p>
              <p className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F3EE] tabular-nums sm:text-5xl">
                {minResults.toLocaleString('en-IN')} – {maxResults.toLocaleString('en-IN')}
              </p>
              <p className="mt-2 text-xs text-[#D4AF6A] font-mono-tabular">
                Benchmark Cost Range: ₹{activeModel.lowCostPerResult} – ₹
                {activeModel.highCostPerResult} per result
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-4">
                <div>
                  <p className="text-xs text-[#8D959E]">Est. Ad Impressions / Reach</p>
                  <p className="mt-1 font-mono-tabular text-lg font-semibold text-[#F5F3EE]">
                    {(estimatedReach / 1000).toFixed(0)}K+
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#8D959E]">Recommended Daily Cap</p>
                  <p className="mt-1 font-mono-tabular text-lg font-semibold text-[#F5F3EE]">
                    {formatINR(Math.round(monthlyBudget / 30))}/day
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#A9B0B8]">
                {activeModel.note}
              </p>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleUseEstimate}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF6A] px-5 py-3 text-sm font-semibold text-[#0A0B0D] transition-colors duration-150 hover:bg-[#E4C585] min-h-[44px]"
              >
                Send This Target Plan to Adersh
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
