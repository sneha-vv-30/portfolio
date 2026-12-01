import {
  ArrowUpRight,
  BarChart3,
  Check,
  Layers,
  Table2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  CASE_STUDIES,
  type CampaignCategory,
  type CaseStudy,
} from '../data/portfolioData';
import { MagneticWrapper, SpotlightCard } from './MotionPrimitives';

const FILTERS: { id: CampaignCategory; label: string }[] = [
  { id: 'all', label: 'All Campaigns' },
  { id: 'ecommerce-sales', label: 'E-Commerce Sales' },
  { id: 'lead-generation', label: 'Lead Generation' },
  { id: 'brand-organic', label: 'Brand & Organic' },
];

function parseNumericMetric(raw: string): number {
  const upper = raw.trim().toUpperCase();
  const num = parseFloat(upper.replace(/[^0-9.]/g, '')) || 0;
  if (upper.includes('M')) return num * 1_000_000;
  if (upper.includes('K')) return num * 1_000;
  return num;
}

export function CampaignShowcase() {
  const [activeFilter, setActiveFilter] = useState<CampaignCategory>('all');
  const [dataView, setDataView] = useState<'table' | 'bars'>('table');
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [selectedProof, setSelectedProof] = useState<{
    title: string;
    image: string;
    caption: string;
  } | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const visibleStudies: CaseStudy[] =
    activeFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === activeFilter);

  useEffect(() => {
    if (!selectedProof) {
      setZoomed(false);
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProof(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProof]);

  return (
    <section id="work" className="border-b border-white/10 bg-[#0A0B0D] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#D4AF6A]">
              Selected Campaign Case Studies
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F3EE] text-balance sm:text-4xl">
              Verified acquisition metrics across e-commerce, education &amp; retail
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Toggle: Table vs Animated Bars */}
            <div
              role="group"
              aria-label="Campaign data display mode"
              className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#121417] p-1"
            >
              <button
                type="button"
                onClick={() => setDataView('table')}
                aria-pressed={dataView === 'table'}
                className={`relative inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  dataView === 'table'
                    ? 'text-[#0A0B0D]'
                    : 'text-[#A9B0B8] hover:text-[#F5F3EE]'
                }`}
              >
                {dataView === 'table' && (
                  <motion.span
                    layoutId="dataViewMode"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[#D4AF6A]"
                  />
                )}
                <Table2 className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">Table</span>
              </button>
              <button
                type="button"
                onClick={() => setDataView('bars')}
                aria-pressed={dataView === 'bars'}
                className={`relative inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  dataView === 'bars'
                    ? 'text-[#0A0B0D]'
                    : 'text-[#A9B0B8] hover:text-[#F5F3EE]'
                }`}
              >
                {dataView === 'bars' && (
                  <motion.span
                    layoutId="dataViewMode"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[#D4AF6A]"
                  />
                )}
                <BarChart3 className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">Visual Bars</span>
              </button>
            </div>

            {/* Interactive Filter Controls with sliding motion highlight */}
            <div
              role="tablist"
              aria-label="Filter campaigns by objective"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#121417] p-1"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] ${
                      isActive ? 'text-[#0A0B0D]' : 'text-[#A9B0B8] hover:text-[#F5F3EE]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="campaignFilterHighlight"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#D4AF6A]"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleStudies.map((study) => {
              const maxRowValue = Math.max(
                ...study.rows.map((r) => parseNumericMetric(r.results)),
                1,
              );

              return (
                <motion.article
                  layout
                  key={study.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SpotlightCard
                    tiltStrength={4}
                    className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#121417] p-6 transition-colors duration-200 hover:border-[#D4AF6A]/45 sm:p-7"
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8D959E]">
                          <span>
                            {study.categoryLabel} <span aria-hidden="true">·</span>{' '}
                            {study.industry}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F5F3EE] sm:text-2xl">
                          {study.client}
                        </h3>

                        <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-y border-white/10 py-3.5">
                          <p className="font-display text-lg font-bold text-[#D4AF6A] tabular-nums">
                            {study.headlineMetric}
                          </p>
                          <p className="text-sm font-medium text-[#C8CFD6] tabular-nums">
                            {study.secondaryMetric}
                          </p>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-[#D1D5DB]">
                          <span className="font-semibold text-[#F5F3EE]">Objective: </span>
                          {study.objective}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                          {study.summary}
                        </p>

                        <ul className="mt-4 space-y-1.5">
                          {study.strategies.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-[#D1D5DB]"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Interactive Campaign Data Breakdown: Table or Animated Bars */}
                        <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#0A0B0D]">
                          <AnimatePresence mode="wait">
                            {dataView === 'table' ? (
                              <motion.div
                                key="table"
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                                transition={{ duration: 0.18 }}
                                className="overflow-x-auto"
                              >
                                <table className="w-full text-left text-xs">
                                  <thead>
                                    <tr className="border-b border-white/10 bg-[#171A20] text-[#A9B0B8]">
                                      <th className="px-3.5 py-2.5 font-semibold">
                                        Campaign / Channel
                                      </th>
                                      <th className="px-3.5 py-2.5 text-right font-semibold">
                                        Results
                                      </th>
                                      <th className="px-3.5 py-2.5 text-right font-semibold">
                                        Cost / Metric
                                      </th>
                                      <th className="px-3.5 py-2.5 text-right font-semibold">
                                        Spend / Reach
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-white/8">
                                    {study.rows.map((row) => {
                                      const rowId = `${study.id}-${row.campaignName}`;
                                      const isHovered = hoveredRow === rowId;
                                      return (
                                        <tr
                                          key={row.campaignName}
                                          onMouseEnter={() => setHoveredRow(rowId)}
                                          onMouseLeave={() => setHoveredRow(null)}
                                          className={`text-[#E5E7EB] transition-colors duration-150 ${
                                            isHovered ? 'bg-white/[0.04]' : ''
                                          }`}
                                        >
                                          <td className="px-3.5 py-2.5 font-medium">
                                            <div
                                              className="max-w-[200px] truncate"
                                              title={row.campaignName}
                                            >
                                              {row.campaignName}
                                            </div>
                                            <div className="text-[11px] font-normal text-[#8D959E]">
                                              {row.resultType}
                                            </div>
                                          </td>
                                          <td className="px-3.5 py-2.5 text-right font-mono-tabular font-semibold text-[#D4AF6A]">
                                            {row.results}
                                          </td>
                                          <td className="px-3.5 py-2.5 text-right font-mono-tabular">
                                            {row.costPerResult}
                                          </td>
                                          <td className="px-3.5 py-2.5 text-right font-mono-tabular text-[#A9B0B8]">
                                            {row.amountSpent}
                                          </td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>
                              </motion.div>
                            ) : (
                              <motion.div
                                key="bars"
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                                transition={{ duration: 0.18 }}
                                className="space-y-3 p-4"
                              >
                                {study.rows.map((row, rIdx) => {
                                  const ratio = Math.max(
                                    0.12,
                                    parseNumericMetric(row.results) / maxRowValue,
                                  );
                                  return (
                                    <div key={row.campaignName} className="space-y-1.5">
                                      <div className="flex items-baseline justify-between gap-2 text-xs">
                                        <span className="truncate font-medium text-[#E5E7EB]">
                                          {row.campaignName}
                                        </span>
                                        <span className="font-mono-tabular shrink-0 font-semibold text-[#D4AF6A]">
                                          {row.results}{' '}
                                          <span className="font-normal text-[#8D959E]">
                                            ({row.costPerResult})
                                          </span>
                                        </span>
                                      </div>
                                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#171A20]">
                                        <motion.div
                                          initial={shouldReduceMotion ? { scaleX: ratio } : { scaleX: 0 }}
                                          animate={{ scaleX: ratio }}
                                          transition={{
                                            duration: 0.55,
                                            delay: rIdx * 0.06,
                                            ease: [0.16, 1, 0.3, 1],
                                          }}
                                          className="h-full w-full origin-left rounded-full bg-[#D4AF6A]"
                                        />
                                      </div>
                                    </div>
                                  );
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-4 pt-1">
                        <MagneticWrapper strength={0.14}>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedProof({
                                title: `${study.client} — Verified Campaign Proof`,
                                image: study.proofImage,
                                caption: study.proofCaption,
                              })
                            }
                            className="group inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#D4AF6A] transition-colors hover:text-[#E8CB8B] hover:underline hover:underline-offset-4 whitespace-nowrap"
                          >
                            <BarChart3 className="h-4 w-4" aria-hidden="true" />
                            Inspect Ads Manager Snapshot
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </MagneticWrapper>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Visual Evidence Strip: Organic Insights + Creative Direction */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightCard className="rounded-2xl border border-white/10 bg-[#121417] p-6 transition-colors duration-200 hover:border-[#D4AF6A]/45">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#8D959E]">
                    Meta Business Suite <span aria-hidden="true">·</span> Multi-Account Insights
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#F5F3EE]">
                    Organic &amp; Paid Reach Growth Across Client Pages
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedProof({
                      title: 'Meta Business Suite — Multi-Client Page Insights',
                      image: '/assets/portfolio/page-insights-proof.webp',
                      caption:
                        'Instagram & Facebook insights for Ice Bay (3.9M views), Hawaii Steel Doors (4.8M+ views), and Super Tyres (823K+ views).',
                    })
                  }
                  className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#D4AF6A] hover:underline whitespace-nowrap shrink-0"
                >
                  Enlarge
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2 text-sm text-[#9CA3AF]">
                Consistent content planning and creative hooks delivered +681% to +6,100% view growth across Instagram and Facebook properties.
              </p>
              <button
                type="button"
                onClick={() =>
                  setSelectedProof({
                    title: 'Meta Business Suite — Multi-Client Page Insights',
                    image: '/assets/portfolio/page-insights-proof.webp',
                    caption:
                      'Instagram & Facebook insights for Ice Bay, Hawaii Steel Doors, and Super Tyres.',
                  })
                }
                className="group mt-4 block w-full overflow-hidden rounded-xl border border-white/10 bg-[#0A0B0D] text-left"
              >
                <img
                  src="/assets/portfolio/page-insights-proof.webp"
                  alt="Meta Business Suite Page Insights showing millions of views for Ice Bay, Hawaii Steel Doors, and Super Tyres"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </button>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightCard className="rounded-2xl border border-white/10 bg-[#121417] p-6 transition-colors duration-200 hover:border-[#D4AF6A]/45">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#8D959E]">
                    Creative Direction <span aria-hidden="true">·</span> Social &amp; Performance Ads
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#F5F3EE]">
                    Ad Creatives &amp; Brand Campaigns Produced
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedProof({
                      title: 'Creative Direction — Social & Ad Campaigns',
                      image: '/assets/portfolio/creative-showcase.webp',
                      caption:
                        'Selected ad and social creatives produced for The Biz Incorp (Dubai), Ice Bay, Hammer Interior Solutions, Cardea Trivandrum, and Flylinks International.',
                    })
                  }
                  className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#D4AF6A] hover:underline whitespace-nowrap shrink-0"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Enlarge
                </button>
              </div>
              <p className="mt-2 text-sm text-[#9CA3AF]">
                Concept copywriting and visual direction for The Biz Incorp Dubai, Ice Bay, Hammer Interior Solutions, Cardea Trivandrum, and Flylinks.
              </p>
              <button
                type="button"
                onClick={() =>
                  setSelectedProof({
                    title: 'Creative Direction — Social & Ad Campaigns',
                    image: '/assets/portfolio/creative-showcase.webp',
                    caption:
                      'Selected ad and social creatives produced for The Biz Incorp, Ice Bay, Hammer Interior Solutions, Cardea Trivandrum, and Flylinks.',
                  })
                }
                className="group mt-4 block w-full overflow-hidden rounded-xl border border-white/10 bg-[#0A0B0D] text-left"
              >
                <img
                  src="/assets/portfolio/creative-showcase.webp"
                  alt="Social media and ad creative showcase for The Biz Incorp, Ice Bay, Hammer, Cardea, and Flylinks"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </button>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      {/* Interactive Zoomable & Draggable Proof Lightbox Modal */}
      <AnimatePresence>
        {selectedProof && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProof.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProof(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#121417] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
                <div>
                  <h4 className="font-display text-base font-bold text-[#F5F3EE]">
                    {selectedProof.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-[#9CA3AF]">{selectedProof.caption}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-label={zoomed ? 'Reset zoom' : 'Zoom in to inspect metrics'}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-[#0A0B0D] px-3 text-xs font-semibold text-[#F5F3EE] hover:border-[#D4AF6A] whitespace-nowrap"
                  >
                    {zoomed ? (
                      <>
                        <ZoomOut className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
                        1x View
                      </>
                    ) : (
                      <>
                        <ZoomIn className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
                        Zoom &amp; Pan
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProof(null)}
                    aria-label="Close proof viewer"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#0A0B0D] text-[#F5F3EE] hover:border-[#D4AF6A]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div className="max-h-[75vh] overflow-hidden bg-[#0A0B0D] p-4 sm:p-6">
                <motion.img
                  src={selectedProof.image}
                  alt={selectedProof.title}
                  referrerPolicy="no-referrer"
                  drag={zoomed && !shouldReduceMotion}
                  dragConstraints={{ left: -240, right: 240, top: -180, bottom: 180 }}
                  dragElastic={0.1}
                  animate={{ scale: zoomed ? 1.65 : 1, x: zoomed ? undefined : 0, y: zoomed ? undefined : 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  onClick={() => setZoomed((z) => !z)}
                  className={`mx-auto max-h-[65vh] w-full rounded-lg border border-white/10 bg-white object-contain select-none ${
                    zoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
                  }`}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
