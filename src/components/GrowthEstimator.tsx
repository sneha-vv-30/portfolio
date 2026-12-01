import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import { MagneticWrapper, SpringNumber } from './MotionPrimitives';

interface BenchmarkModel {
  id: string;
  label: string;
  referenceClient: string;
  unitLabel: string;
  lowCostPerResult: number;
  highCostPerResult: number;
  defaultBudget: number;
  reachMultiplier: number;
  ctrRatio: number;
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
    ctrRatio: 0.024,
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
    ctrRatio: 0.031,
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
    ctrRatio: 0.036,
    note: 'High-intent video creatives routed directly to your admissions or sales desk.',
  },
];

const BUDGET_PRESETS = [25000, 50000, 100000, 200000];

interface GrowthEstimatorProps {
  onApplyPlan: (prefill: { service: string; message: string }) => void;
}

export function GrowthEstimator({ onApplyPlan }: GrowthEstimatorProps) {
  const [selectedId, setSelectedId] = useState<string>(MODELS[0].id);
  const [monthlyBudget, setMonthlyBudget] = useState<number>(MODELS[0].defaultBudget);
  const shouldReduceMotion = useReducedMotion();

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
  const estimatedClicks = Math.round(estimatedReach * activeModel.ctrRatio);
  const budgetRatio = (monthlyBudget - 15000) / (250000 - 15000);

  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Math.round(val));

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

  const funnelStages = [
    {
      label: 'Est. Audience Reach',
      value: `${(estimatedReach / 1000).toFixed(0)}K+`,
      scale: Math.max(0.24, Math.min(1, 0.24 + budgetRatio * 0.76)),
    },
    {
      label: 'Est. Ad Clicks & Replies',
      value: `${(estimatedClicks / 1000).toFixed(1)}K+`,
      scale: Math.max(0.18, Math.min(0.84, 0.18 + budgetRatio * 0.66)),
    },
    {
      label: activeModel.unitLabel.replace('Estimated ', ''),
      value: `${minResults.toLocaleString('en-IN')} – ${maxResults.toLocaleString('en-IN')}`,
      scale: Math.max(0.12, Math.min(0.68, 0.12 + budgetRatio * 0.56)),
    },
  ];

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
                Select your primary acquisition model and slide or pick a monthly ad budget to see real-time funnel velocity grounded in Adersh’s documented Meta Ads results.
              </p>

              {/* Category selector tabs with sliding spring highlight */}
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
                      className={`relative rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap min-h-[38px] ${
                        active
                          ? 'border-[#D4AF6A] text-[#0A0B0D]'
                          : 'border-white/12 bg-[#0A0B0D] text-[#C8CFD6] hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="estimatorModelTab"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-[7px] bg-[#D4AF6A]"
                        />
                      )}
                      <span className="relative z-10">{model.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Budget Slider + Quick Presets */}
              <div className="mt-7">
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="budget-range"
                    className="text-xs font-semibold text-[#C8CFD6]"
                  >
                    Monthly Ad Spend
                  </label>
                  <span className="font-mono-tabular text-xl font-bold text-[#D4AF6A]">
                    <SpringNumber value={monthlyBudget} formatter={formatINR} />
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

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-medium text-[#8D959E]">Quick presets:</span>
                  {BUDGET_PRESETS.map((preset) => {
                    const isSelected = monthlyBudget === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setMonthlyBudget(preset)}
                        className={`rounded-md border px-2.5 py-1 font-mono-tabular text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                          isSelected
                            ? 'border-[#D4AF6A] bg-[#D4AF6A]/15 text-[#D4AF6A]'
                            : 'border-white/10 bg-[#0A0B0D] text-[#A9B0B8] hover:border-white/25 hover:text-[#F5F3EE]'
                        }`}
                      >
                        ₹{(preset / 1000).toLocaleString('en-IN')}K
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs text-[#8D959E]">
              {activeModel.referenceClient}
            </p>
          </div>

          {/* Right Live Output Panel with animated spring counters & live funnel bars */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0A0B0D] p-6 lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#A9B0B8]">
                {activeModel.unitLabel}
              </p>
              <p className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F5F3EE] tabular-nums sm:text-5xl">
                <SpringNumber value={minResults} /> – <SpringNumber value={maxResults} />
              </p>
              <p className="mt-2 text-xs text-[#D4AF6A] font-mono-tabular">
                Benchmark Cost Range: ₹{activeModel.lowCostPerResult} – ₹
                {activeModel.highCostPerResult} per result
              </p>

              {/* Animated Real-Time Funnel Flow Bars */}
              <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
                {funnelStages.map((stage) => (
                  <div key={stage.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#9CA3AF]">{stage.label}</span>
                      <span className="font-mono-tabular font-semibold text-[#F5F3EE]">
                        {stage.value}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#171A20]">
                      <motion.div
                        animate={{ scaleX: stage.scale }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 220, damping: 26 }
                        }
                        className="h-full w-full origin-left rounded-full bg-[#D4AF6A]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 border-y border-white/10 py-4">
                <div>
                  <p className="text-xs text-[#8D959E]">Est. Ad Impressions / Reach</p>
                  <p className="mt-1 font-mono-tabular text-lg font-semibold text-[#F5F3EE]">
                    <SpringNumber
                      value={estimatedReach / 1000}
                      formatter={(v) => `${Math.round(v)}K+`}
                    />
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#8D959E]">Recommended Daily Cap</p>
                  <p className="mt-1 font-mono-tabular text-lg font-semibold text-[#F5F3EE]">
                    <SpringNumber
                      value={Math.round(monthlyBudget / 30)}
                      formatter={(v) => `${formatINR(v)}/day`}
                    />
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#A9B0B8]">
                {activeModel.note}
              </p>
            </div>

            <div className="mt-6">
              <MagneticWrapper strength={0.14} className="w-full">
                <button
                  type="button"
                  onClick={handleUseEstimate}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF6A] px-5 py-3 text-sm font-semibold text-[#0A0B0D] transition-colors duration-150 hover:bg-[#E4C585] min-h-[44px]"
                >
                  Send This Target Plan to Adersh
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </MagneticWrapper>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
