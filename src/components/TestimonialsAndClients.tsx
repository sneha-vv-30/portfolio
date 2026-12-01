import { ChevronLeft, ChevronRight, ExternalLink, Instagram, Quote } from 'lucide-react';
import { AnimatePresence, motion, type PanInfo, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { CLIENT_ACCOUNTS, TESTIMONIALS } from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';

export function TestimonialsAndClients() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();

  const currentTestimonial = TESTIMONIALS[activeIdx];

  function goTo(nextIdx: number) {
    const normalized = (nextIdx + TESTIMONIALS.length) % TESTIMONIALS.length;
    setDirection(nextIdx >= activeIdx ? 1 : -1);
    setActiveIdx(normalized);
  }

  function handleDragEnd(_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      goTo(activeIdx + 1);
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      goTo(activeIdx - 1);
    }
  }

  return (
    <section id="testimonials" className="border-b border-white/10 bg-[#0A0B0D] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Testimonials Header + Controls */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#D4AF6A]">Client Impact &amp; Feedback</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F3EE] text-balance sm:text-4xl">
              Trusted by growth-focused teams across retail &amp; education
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => goTo(activeIdx - 1)}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#121417] text-[#F5F3EE] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-mono-tabular px-2 text-xs text-[#9CA3AF]">
              0{activeIdx + 1} / 0{TESTIMONIALS.length}
            </span>
            <button
              type="button"
              onClick={() => goTo(activeIdx + 1)}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#121417] text-[#F5F3EE] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Swipeable / Draggable Testimonial Stage + Selector Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121417]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.blockquote
                  key={currentTestimonial.company}
                  custom={direction}
                  drag={shouldReduceMotion ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={handleDragEnd}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, x: direction > 0 ? 36 : -36 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: 0, x: direction > 0 ? -36 : 36 }
                  }
                  transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                  className="flex min-h-[260px] cursor-grab flex-col justify-between p-6 active:cursor-grabbing sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Quote className="h-6 w-6 text-[#D4AF6A]" aria-hidden="true" />
                      <span className="text-xs text-[#7D858E]">
                        Drag or use arrows to browse
                      </span>
                    </div>
                    <p className="mt-5 text-base leading-relaxed text-[#E5E7EB] sm:text-lg">
                      “{currentTestimonial.quote}”
                    </p>
                  </div>

                  <footer className="mt-6 flex flex-wrap items-baseline justify-between gap-4 border-t border-white/10 pt-4">
                    <div>
                      <p className="font-display text-sm font-bold text-[#F5F3EE]">
                        {currentTestimonial.author}
                      </p>
                      <p className="text-xs text-[#9CA3AF]">
                        {currentTestimonial.role} <span aria-hidden="true">·</span>{' '}
                        {currentTestimonial.company}
                      </p>
                    </div>
                    <p className="font-mono-tabular text-xs font-medium text-[#D4AF6A]">
                      {currentTestimonial.outcome}
                    </p>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>

          {/* Interactive Client Selector Column */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-4">
            {TESTIMONIALS.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.company}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-pressed={isActive}
                  className={`group relative flex flex-1 flex-col justify-center rounded-xl border p-4 text-left transition-colors duration-150 ${
                    isActive
                      ? 'border-[#D4AF6A] bg-[#16191F]'
                      : 'border-white/10 bg-[#121417] hover:border-white/25'
                  }`}
                >
                  <p className="font-display text-sm font-bold text-[#F5F3EE]">
                    {item.company}
                  </p>
                  <p className="mt-1 font-mono-tabular text-xs text-[#D4AF6A]">
                    {item.outcome}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Social Media Accounts Managed */}
        <div className="mt-16 border-t border-white/10 pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#D4AF6A]">
                Social Media Page Handling
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#F5F3EE] sm:text-2xl">
                Selected client accounts managed for growth &amp; brand consistency
              </h3>
            </div>
            <p className="text-sm text-[#9CA3AF]">
              Content planning <span aria-hidden="true">·</span> Creative execution{' '}
              <span aria-hidden="true">·</span> Community engagement
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENT_ACCOUNTS.map((account, idx) => (
              <motion.div
                key={account.handle}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{
                  duration: 0.3,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <SpotlightCard className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#121417] p-5 transition-colors duration-200 hover:border-[#D4AF6A]/45">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-display text-base font-bold text-[#F5F3EE]">
                            {account.brand}
                          </h4>
                          <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#A9B0B8]">
                            <Instagram className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
                            {account.handle}
                          </p>
                        </div>
                        {account.website && (
                          <a
                            href={`https://${account.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${account.brand} website`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#0A0B0D] text-[#F5F3EE] transition-colors hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>

                      <p className="mt-2 text-xs text-[#8D959E]">{account.niche}</p>
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-3.5">
                      <div className="flex items-baseline gap-5 font-mono-tabular text-xs">
                        <div>
                          <span className="font-semibold text-[#D4AF6A]">{account.followers}</span>{' '}
                          <span className="text-[#8D959E]">followers</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#F5F3EE]">{account.posts}</span>{' '}
                          <span className="text-[#8D959E]">posts</span>
                        </div>
                      </div>
                      <p className="mt-1.5 text-xs text-[#C8CFD6]">{account.highlight}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
