import { ArrowRight, ExternalLink, Globe, Linkedin, Mail, Phone } from 'lucide-react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { InteractiveTiltFrame, MagneticWrapper, SpotlightCard } from './MotionPrimitives';

function AnimatedStatValue({ raw }: { raw: string }) {
  const [display, setDisplay] = useState(raw);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(raw);
      return;
    }
    const match = raw.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) return;
    const prefix = match[1];
    const target = Number(match[2]);
    const suffix = match[3];
    const hasDecimal = match[2].includes('.');

    const controls = animate(0, target, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const formatted = hasDecimal ? latest.toFixed(1) : Math.round(latest).toString();
        setDisplay(`${prefix}${formatted}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [raw, shouldReduceMotion]);

  return <span>{display}</span>;
}

const ROTATING_OUTCOMES = [
  'measurable revenue.',
  'qualified student leads.',
  'sub-₹250 e-commerce sales.',
  '#1 local search visibility.',
];

const MARQUEE_ITEMS = [
  'Meta Ads Architecture',
  'Local SEO #1 Ranking',
  'WhatsApp Retention Funnels',
  '9.6M+ Organic & Paid Views',
  '30+ Client Brands Partnered',
  '200+ Projects Delivered',
];

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [marqueeHovered, setMarqueeHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Pointer-tracking subtle ambient light in hero
  const glowX = useSpring(useMotionValue(720), { stiffness: 90, damping: 24 });
  const glowY = useSpring(useMotionValue(180), { stiffness: 90, damping: 24 });
  const ambientBackground = useMotionTemplate`radial-gradient(560px circle at ${glowX}px ${glowY}px, rgba(212, 175, 106, 0.12), rgba(10, 11, 13, 0) 72%)`;

  // Scroll-linked subtle parallax on the portrait frame
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_OUTCOMES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  function handleHeroMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (shouldReduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    glowX.set(e.clientX - rect.left);
    glowY.set(e.clientY - rect.top);
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleHeroMouseMove}
      className="relative overflow-hidden border-b border-white/10 bg-[#0A0B0D]"
    >
      {/* Interactive pointer-following warm studio ambient highlight */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { background: ambientBackground }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14 lg:pb-16">
        {/* Split-screen hero */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between py-2 lg:col-span-7"
          >
            <div>
              <p className="text-sm font-medium tracking-wide text-[#D4AF6A]">
                {PROFILE.role} <span aria-hidden="true">·</span> {PROFILE.location}
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#F5F3EE] text-balance">
                Data-driven campaigns that turn attention into{' '}
                <span className="relative inline-block min-w-[260px] align-bottom text-[#D4AF6A]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_OUTCOMES[phraseIndex]}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -14 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block"
                    >
                      {ROTATING_OUTCOMES[phraseIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>

              {/* Interactive outcome selector dots */}
              <div
                className="mt-3 flex items-center gap-2"
                role="group"
                aria-label="Preview campaign outcomes"
              >
                {ROTATING_OUTCOMES.map((phrase, idx) => {
                  const active = idx === phraseIndex;
                  return (
                    <button
                      key={phrase}
                      type="button"
                      onClick={() => setPhraseIndex(idx)}
                      aria-label={`Highlight: ${phrase}`}
                      aria-pressed={active}
                      className="group relative flex h-6 items-center px-0.5 focus-visible:outline-none"
                    >
                      <span
                        className={`block h-[3px] rounded-full transition-all duration-300 ${
                          active
                            ? 'w-8 bg-[#D4AF6A]'
                            : 'w-3 bg-white/20 group-hover:bg-white/45'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 max-w-[62ch] text-base leading-[1.68] text-[#D1D5DB] sm:text-[17px]">
                {PROFILE.bio}
              </p>
              <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.68] text-[#9CA3AF]">
                {PROFILE.summaryExtended}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <MagneticWrapper strength={0.22}>
                  <a
                    href="#contact"
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#0A0B0D] transition-colors duration-150 hover:bg-[#E4C585] whitespace-nowrap shrink-0"
                  >
                    Book Strategy Call
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </MagneticWrapper>
                <MagneticWrapper strength={0.16}>
                  <a
                    href="#work"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#14171C] px-5 py-3 text-sm font-semibold text-[#F5F3EE] transition-colors duration-150 hover:border-[#D4AF6A]/60 hover:bg-[#1B1F26] whitespace-nowrap shrink-0"
                  >
                    Explore Campaign Results
                  </a>
                </MagneticWrapper>
              </div>
            </div>

            {/* Social & direct networking links */}
            <div className="mt-8 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#A9B0B8]">
                <a
                  href={PROFILE.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F5F3EE] transition-transform duration-150 hover:-translate-y-0.5 hover:text-[#D4AF6A] whitespace-nowrap"
                >
                  <Linkedin className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
                  LinkedIn
                  <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F5F3EE] transition-transform duration-150 hover:-translate-y-0.5 hover:text-[#D4AF6A] whitespace-nowrap"
                >
                  <Globe className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
                  {PROFILE.website}
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 transition-transform duration-150 hover:-translate-y-0.5 hover:text-[#F5F3EE] whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono-tabular transition-transform duration-150 hover:-translate-y-0.5 hover:text-[#F5F3EE] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
                  {PROFILE.phone}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Tilt + Scroll Parallax Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={shouldReduceMotion ? undefined : { y: portraitScrollY }}
            className="lg:col-span-5"
          >
            <InteractiveTiltFrame className="h-full">
              <div className="group relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-white/15 bg-[#121417] transition-colors duration-200 hover:border-[#D4AF6A]/45">
                {!imgFailed ? (
                  <img
                    src={PROFILE.portraitSrc}
                    alt="Adersh V — Digital Marketer and Growth Strategist"
                    referrerPolicy="no-referrer"
                    loading="eager"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-[#121417] p-8 text-center text-[#F5F3EE]">
                    <span className="font-display text-4xl font-bold tracking-tight text-[#D4AF6A]">
                      AV
                    </span>
                    <span className="mt-2 text-sm text-[#A9B0B8]">{PROFILE.name}</span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07080A] via-[#07080A]/75 to-transparent px-6 py-5 text-[#F5F3EE]">
                  <p className="font-display text-base font-semibold">{PROFILE.name}</p>
                  <p className="text-xs text-[#C8CFD6]">
                    Digital Marketing Strategist at Qoncept Ads <span aria-hidden="true">·</span> Kochi &amp; Alappuzha
                  </p>
                </div>
              </div>
            </InteractiveTiltFrame>
          </motion.div>
        </div>

        {/* Full-width 4-column interactive KPI strip below hero split */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 lg:grid-cols-4 lg:gap-6">
          {HERO_METRICS.map((metric, idx) => (
            <motion.a
              key={metric.label}
              href={idx === 3 ? '#capabilities' : '#work'}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{
                duration: 0.35,
                delay: 0.08 + idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block rounded-xl focus-visible:outline-none"
            >
              <SpotlightCard
                tiltStrength={6}
                className="h-full rounded-xl border border-white/10 bg-[#121417] p-5 transition-colors duration-200 hover:border-[#D4AF6A]/50"
              >
                <p className="font-display text-3xl font-bold tracking-tight text-[#D4AF6A] tabular-nums sm:text-4xl">
                  <AnimatedStatValue raw={metric.value} />
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#F5F3EE]">{metric.label}</p>
                <p className="mt-0.5 text-xs text-[#8D959E]">{metric.context}</p>
              </SpotlightCard>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Draggable & Hover-Responsive Editorial Marquee Ribbon */}
      <div
        className="overflow-hidden border-t border-white/10 bg-[#111317] py-3"
        onMouseEnter={() => setMarqueeHovered(true)}
        onMouseLeave={() => setMarqueeHovered(false)}
      >
        <motion.div
          drag={shouldReduceMotion ? false : 'x'}
          dragConstraints={{ left: -240, right: 240 }}
          dragElastic={0.15}
          className="cursor-grab active:cursor-grabbing"
        >
          <div
            className="animate-marquee items-center gap-8 text-xs font-medium tracking-wider text-[#A9B0B8]"
            style={{
              animationPlayState: marqueeHovered ? 'paused' : 'running',
            }}
          >
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap select-none">
                <span className="text-[#E5DFD3]">{item}</span>
                <span aria-hidden="true" className="text-[#D4AF6A]">
                  ·
                </span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
