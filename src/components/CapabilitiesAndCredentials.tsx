import { Award, Briefcase, GraduationCap } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { useRef, useState } from 'react';
import {
  CAPABILITIES,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  TOOLS_AND_SKILLS,
} from '../data/portfolioData';
import { SpotlightCard } from './MotionPrimitives';

const EXECUTION_STAGES = [
  {
    id: 'audit',
    step: '01',
    label: 'Audit & Positioning',
    summary:
      'Review historical ad account waste, unit economics (target CPP/CPL), competitor keywords in SEMrush, and pixel/GA4 tracking accuracy.',
    deliverable: 'Tracking & Unit-Economics Blueprint',
  },
  {
    id: 'creative',
    step: '02',
    label: 'Creative & Hook Production',
    summary:
      'Script regional Malayalam & English Reels, product-demo videos, and high-clarity ad angles designed to pass the 3-second thumb-stop benchmark.',
    deliverable: 'Multi-Angle Video & Static Ad Matrix',
  },
  {
    id: 'launch',
    step: '03',
    label: 'Funnel Launch & Optimization',
    summary:
      'Deploy consolidated Meta conversion or Instant Form campaigns paired with Click-to-WhatsApp follow-up, iterating bids daily.',
    deliverable: 'Live Prospecting + Retargeting Engine',
  },
  {
    id: 'scale',
    step: '04',
    label: 'Scale & Retention',
    summary:
      'Increase spend behind winning creative cohorts while compounding organic search rankings and WhatsApp repeat-buyer broadcasts.',
    deliverable: 'Predictable Monthly ROI Compounding',
  },
];

export function CapabilitiesAndCredentials() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const activeStage = EXECUTION_STAGES[activeStageIdx];

  return (
    <section id="capabilities" className="border-b border-white/10 bg-[#0E1014] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Core Capabilities */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#D4AF6A]">Services &amp; Capabilities</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F3EE] text-balance sm:text-4xl">
            Full-funnel marketing execution built around business outcomes
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-[#14171C] p-6 transition-colors duration-200 hover:border-[#D4AF6A]/45 sm:p-7">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-tabular text-sm font-semibold text-[#D4AF6A]">
                    {cap.number}.
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#F5F3EE] sm:text-xl">
                    {cap.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#A9B0B8]">
                  {cap.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-[#D1D5DB]">
                  {cap.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF6A]"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Interactive 4-Stage Campaign Execution Pipeline */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#121417] p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold text-[#D4AF6A]">
                Interactive Execution Workflow
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[#F5F3EE]">
                How each client account moves from audit to profitable scale
              </h3>
            </div>
            <div
              role="tablist"
              aria-label="Execution workflow stages"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0A0B0D] p-1"
            >
              {EXECUTION_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStageIdx(idx)}
                    className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[34px] ${
                      isActive ? 'text-[#0A0B0D]' : 'text-[#A9B0B8] hover:text-[#F5F3EE]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="workflowStagePill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#D4AF6A]"
                      />
                    )}
                    <span className="relative z-10">
                      {stage.step}. {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, x: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-12 sm:items-center"
            >
              <div className="sm:col-span-8">
                <p className="text-sm leading-relaxed text-[#D1D5DB]">
                  {activeStage.summary}
                </p>
              </div>
              <div className="sm:col-span-4 sm:text-right">
                <p className="text-xs text-[#8D959E]">Stage Output</p>
                <p className="mt-0.5 font-display text-sm font-semibold text-[#D4AF6A]">
                  {activeStage.deliverable}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Experience & Education Split */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Experience Column with Scroll-Drawn Vertical Spine */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-[#F5F3EE]">
              <Briefcase className="h-5 w-5 text-[#D4AF6A]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold tracking-tight">
                Professional Experience
              </h3>
            </div>

            <div ref={timelineRef} className="relative mt-5 pl-6">
              {/* Background Track */}
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-[7px] w-[2px] bg-white/10"
              />
              {/* Animated Gold Progress Spine */}
              <motion.div
                aria-hidden="true"
                style={shouldReduceMotion ? undefined : { scaleY: spineScaleY }}
                className="absolute top-3 bottom-3 left-[7px] w-[2px] origin-top bg-[#D4AF6A]"
              />

              <div className="space-y-5">
                {EXPERIENCE.map((exp, idx) => (
                  <motion.div
                    key={`${exp.company}-${exp.period}`}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[#D4AF6A] bg-[#0E1014]"
                    />
                    <SpotlightCard className="rounded-2xl border border-white/10 bg-[#14171C] p-6 transition-colors duration-200 hover:border-[#D4AF6A]/45">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-lg font-bold text-[#F5F3EE]">
                          {exp.role}
                        </h4>
                        <span className="font-mono-tabular text-xs font-medium text-[#9CA3AF]">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[#D4AF6A]">
                        {exp.company} <span aria-hidden="true">·</span>{' '}
                        <span className="font-normal text-[#9CA3AF]">{exp.location}</span>
                      </p>
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#D1D5DB]">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF6A]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Education, Certifications & Languages Column */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-[#F5F3EE]">
                <GraduationCap className="h-5 w-5 text-[#D4AF6A]" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold tracking-tight">
                  Education
                </h3>
              </div>
              <div className="mt-5 space-y-4">
                {EDUCATION.map((edu) => (
                  <SpotlightCard
                    key={edu.degree}
                    className="rounded-2xl border border-white/10 bg-[#14171C] p-5 transition-colors duration-200 hover:border-[#D4AF6A]/45"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-[#F5F3EE]">
                        {edu.degree}
                      </h4>
                      <span className="font-mono-tabular text-xs text-[#9CA3AF]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#C8CFD6]">{edu.institution}</p>
                    <p className="mt-0.5 text-xs text-[#8D959E]">{edu.location}</p>
                  </SpotlightCard>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-[#F5F3EE]">
                <Award className="h-5 w-5 text-[#D4AF6A]" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold tracking-tight">
                  Certifications
                </h3>
              </div>
              <SpotlightCard className="mt-4 rounded-2xl border border-white/10 bg-[#14171C] p-5 transition-colors duration-200 hover:border-[#D4AF6A]/45">
                <ul className="divide-y divide-white/10 text-sm">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={cert.name}
                      className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0 transition-transform duration-150 hover:translate-x-1"
                    >
                      <span className="font-medium text-[#F5F3EE]">{cert.name}</span>
                      <span className="text-xs text-[#9CA3AF]">{cert.issuer}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </div>

            <SpotlightCard className="rounded-2xl border border-[#D4AF6A]/30 bg-[#121417] p-6">
              <h4 className="font-display text-base font-bold text-[#D4AF6A]">
                Core Toolkit &amp; Languages
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB]">
                {TOOLS_AND_SKILLS.join(' · ')}
              </p>
              <div className="mt-4 border-t border-white/10 pt-4 text-xs text-[#C8CFD6]">
                <span className="font-semibold text-[#D4AF6A]">Languages: </span>
                {LANGUAGES.map((l) => `${l.language} (${l.proficiency})`).join(' · ')}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
