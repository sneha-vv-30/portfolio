import { ArrowRight, BookOpen, CheckCircle2, Share2, ShieldCheck, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/portfolioData';
import { MagneticWrapper, SpotlightCard } from './MotionPrimitives';

function ArticleReaderModal({
  article,
  copiedId,
  onCopyLink,
  onClose,
}: {
  article: BlogArticle;
  copiedId: string | null;
  onCopyLink: (id: string) => void;
  onClose: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: scrollRef });
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 30 });

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.article
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#121417] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div>
            <p className="text-xs text-[#9CA3AF]">
              {article.category} <span aria-hidden="true">·</span> {article.publishedAt}{' '}
              <span aria-hidden="true">·</span> {article.readTime}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-[#F5F3EE]">
              {article.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#0A0B0D] text-[#F5F3EE] hover:border-[#D4AF6A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Live Article Reading Progress */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-[#D4AF6A]"
        />

        <div ref={scrollRef} className="max-h-[70vh] space-y-6 overflow-y-auto px-6 py-6">
          <div className="rounded-xl border border-white/10 bg-[#0A0B0D] p-4">
            <p className="text-xs font-semibold text-[#D4AF6A]">Key Takeaways</p>
            <ul className="mt-2.5 space-y-1.5 text-sm text-[#D1D5DB]">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF6A]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {article.sections.map((sec) => (
            <section key={sec.heading}>
              <h4 className="font-display text-base font-bold text-[#F5F3EE]">
                {sec.heading}
              </h4>
              <p className="mt-2 text-sm leading-[1.7] text-[#C8CFD6]">{sec.body}</p>
            </section>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <p className="text-xs text-[#9CA3AF]">Written by Adersh V</p>
            <button
              type="button"
              onClick={() => onCopyLink(article.id)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#0A0B0D] px-3.5 py-2 text-xs font-semibold text-[#F5F3EE] hover:border-[#D4AF6A]"
            >
              <Share2 className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
              {copiedId === article.id ? 'Link Copied' : 'Copy Share Link'}
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function BlogInsights() {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [newsletterFeedback, setNewsletterFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  async function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNewsletterFeedback(null);

    const trimmedEmail = newsletterEmail.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setNewsletterFeedback({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }
    if (!newsletterConsent) {
      setNewsletterFeedback({
        type: 'error',
        text: 'Please confirm permission to receive monthly marketing notes.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmedEmail,
          consent: newsletterConsent,
          companyWebsite,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!response.ok) {
        setNewsletterFeedback({
          type: 'error',
          text: data.error ?? 'Subscription failed. Please verify your email and try again.',
        });
      } else {
        setNewsletterFeedback({
          type: 'success',
          text:
            data.message ??
            'Subscribed. You will receive concise campaign notes once a month.',
        });
        setNewsletterEmail('');
        setNewsletterConsent(false);
      }
    } catch {
      setNewsletterFeedback({
        type: 'error',
        text: 'Network error while subscribing. Please try again shortly.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyArticleLink(articleId: string) {
    const shareUrl = `${window.location.origin}/#insights`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopiedId(articleId);
    setTimeout(() => setCopiedId(null), 2000);
  }

  return (
    <section id="insights" className="border-b border-white/10 bg-[#0E1014] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#D4AF6A]">
            Industry Insights &amp; Playbooks
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F3EE] text-balance sm:text-4xl">
            Notes on Meta Ads, local SEO, and conversion funnels
          </h2>
          <p className="mt-3 text-base text-[#A9B0B8]">
            Field notes written for founders, marketing managers, and fellow strategists looking for tested regional growth benchmarks.
          </p>
        </div>

        {/* Blog Article Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {BLOG_ARTICLES.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#14171C] p-6 transition-colors duration-200 hover:border-[#D4AF6A]/45">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#8D959E]">
                      {article.category} <span aria-hidden="true">·</span> {article.publishedAt}{' '}
                      <span aria-hidden="true">·</span> {article.readTime}
                    </p>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#F5F3EE]">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A9B0B8]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="group inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#D4AF6A] transition-colors hover:text-[#E8CB8B] hover:underline hover:underline-offset-4 whitespace-nowrap"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      Read Article
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>

        {/* Newsletter Signup Widget */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <SpotlightCard
            tiltStrength={2}
            className="mt-12 rounded-2xl border border-[#D4AF6A]/35 bg-[#121417] p-6 text-[#F5F3EE] sm:p-9"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold text-[#D4AF6A]">
                  Monthly Growth Dispatch
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-balance">
                  Get real campaign breakdowns and SEO notes in your inbox
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A9B0B8]">
                  One concise email per month sharing ad cost benchmarks, Kerala market insights, and practical retention workflows. Zero spam.
                </p>
              </div>

              <div className="lg:col-span-6">
                <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-3">
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="newsletter-company-website">Company Website</label>
                    <input
                      id="newsletter-company-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={companyWebsite}
                      onChange={(e) => setCompanyWebsite(e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0A0B0D] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#7D858E] focus:border-[#D4AF6A] focus:outline-none"
                    />
                    <MagneticWrapper strength={0.18}>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#D4AF6A] px-5 py-3 text-sm font-semibold text-[#0A0B0D] transition-colors duration-150 hover:bg-[#E4C585] disabled:opacity-60 whitespace-nowrap shrink-0"
                      >
                        {submitting ? 'Subscribing...' : 'Subscribe'}
                      </button>
                    </MagneticWrapper>
                  </div>

                  <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#A9B0B8]">
                    <input
                      type="checkbox"
                      checked={newsletterConsent}
                      onChange={(e) => setNewsletterConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-white/30 bg-[#0A0B0D] accent-[#D4AF6A]"
                    />
                    <span>
                      I consent to receive monthly marketing notes from Adersh V. Data is stored securely and never shared with third parties.
                    </span>
                  </label>

                  {newsletterFeedback && (
                    <motion.div
                      role="status"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                        newsletterFeedback.type === 'success'
                          ? 'border-[#D4AF6A]/40 bg-[#1B221D] text-[#E6F4EE]'
                          : 'border-[#E57373]/40 bg-[#2B1517] text-[#FDE8E8]'
                      }`}
                    >
                      {newsletterFeedback.type === 'success' ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                      ) : (
                        <ShieldCheck className="h-4 w-4 shrink-0 text-[#E57373]" aria-hidden="true" />
                      )}
                      <span>{newsletterFeedback.text}</span>
                    </motion.div>
                  )}
                </form>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <ArticleReaderModal
            article={selectedArticle}
            copiedId={copiedId}
            onCopyLink={handleCopyArticleLink}
            onClose={() => setSelectedArticle(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
