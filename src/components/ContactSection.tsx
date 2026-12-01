import {
  CheckCircle2,
  ExternalLink,
  Globe,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type FormEvent, useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { MagneticWrapper, SpotlightCard } from './MotionPrimitives';

const SERVICE_OPTIONS = [
  'Meta Ads & Performance Marketing',
  'Search Engine Optimization (SEO)',
  'Social Media Management & Content',
  'WhatsApp & Lead Retention Funnel',
  'Full-Stack Brand Retainer',
];

interface ContactSectionProps {
  prefilledPlan?: { service: string; message: string; nonce: number } | null;
}

export function ContactSection({ prefilledPlan }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
    referenceId?: string;
  } | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!prefilledPlan) return;
    setService(prefilledPlan.service);
    setMessage(prefilledPlan.message);
  }, [prefilledPlan]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (name.trim().length < 2) {
      setFeedback({ type: 'error', text: 'Please enter your full name.' });
      return;
    }
    if (!email.trim().includes('@')) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (message.trim().length < 10) {
      setFeedback({
        type: 'error',
        text: 'Please share a brief overview of your goals (at least 10 characters).',
      });
      return;
    }
    if (!consent) {
      setFeedback({
        type: 'error',
        text: 'Please confirm data processing consent so Adersh can reply.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          service,
          message,
          consent,
          companyWebsite,
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setFeedback({
          type: 'error',
          text: data.error ?? 'Unable to send your message. Please verify your inputs.',
        });
      } else {
        setFeedback({
          type: 'success',
          text:
            data.message ??
            'Inquiry received securely. Adersh will reply within 24 hours.',
          referenceId: data.referenceId,
        });
        setName('');
        setEmail('');
        setPhone('');
        setCompany('');
        setMessage('');
        setConsent(false);
      }
    } catch {
      setFeedback({
        type: 'error',
        text: 'Connection error while submitting. Please email adershakd11@gmail.com directly.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="bg-[#0A0B0D] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#D4AF6A]">Get In Touch</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F3EE] text-balance sm:text-4xl">
              Ready to grow your leads, sales, and brand visibility?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A9B0B8] sm:text-base">
              Share your business objective—whether launching Meta conversion campaigns, improving regional Google rankings, or structuring a WhatsApp retention funnel.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
              <motion.a
                href={PROFILE.phoneHref}
                whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="group flex items-center gap-3 text-[#E5E7EB] transition-colors hover:text-[#D4AF6A]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#121417] text-[#D4AF6A] transition-colors group-hover:border-[#D4AF6A]/60">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#8D959E]">Phone / Direct Call</p>
                  <p className="font-mono-tabular font-semibold">{PROFILE.phone}</p>
                </div>
              </motion.a>

              <motion.a
                href={`mailto:${PROFILE.email}`}
                whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="group flex items-center gap-3 text-[#E5E7EB] transition-colors hover:text-[#D4AF6A]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#121417] text-[#D4AF6A] transition-colors group-hover:border-[#D4AF6A]/60">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#8D959E]">Email</p>
                  <p className="font-semibold">{PROFILE.email}</p>
                </div>
              </motion.a>

              <motion.a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="group flex items-center gap-3 text-[#E5E7EB] transition-colors hover:text-[#D4AF6A]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#121417] text-[#D4AF6A] transition-colors group-hover:border-[#D4AF6A]/60">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#8D959E]">WhatsApp Consultation</p>
                  <p className="inline-flex items-center gap-1 font-semibold">
                    Message on WhatsApp
                    <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </p>
                </div>
              </motion.a>

              <motion.a
                href={PROFILE.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="group flex items-center gap-3 text-[#E5E7EB] transition-colors hover:text-[#D4AF6A]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#121417] text-[#D4AF6A] transition-colors group-hover:border-[#D4AF6A]/60">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#8D959E]">LinkedIn</p>
                  <p className="inline-flex items-center gap-1 font-semibold">
                    Adersh Akd
                    <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </p>
                </div>
              </motion.a>

              <div className="flex items-center gap-3 text-[#E5E7EB]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#121417] text-[#D4AF6A]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#8D959E]">Base Locations</p>
                  <p className="font-semibold">{PROFILE.location}</p>
                </div>
              </div>

              <motion.a
                href={PROFILE.websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="group flex items-center gap-3 text-[#E5E7EB] transition-colors hover:text-[#D4AF6A]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#121417] text-[#D4AF6A] transition-colors group-hover:border-[#D4AF6A]/60">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#8D959E]">Personal Brand Domain</p>
                  <p className="font-semibold">{PROFILE.website}</p>
                </div>
              </motion.a>
            </div>
          </div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard
              tiltStrength={1.8}
              className="rounded-2xl border border-white/10 bg-[#121417] p-6 sm:p-8"
            >
              <form onSubmit={handleSubmit} noValidate>
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <h3 className="font-display text-lg font-bold text-[#F5F3EE]">
                    Request a Campaign Consultation
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#9CA3AF]">
                    <Lock className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
                    Protected Submission
                  </span>
                </div>

                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-company-website">Company Website</label>
                  <input
                    id="contact-company-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#D1D5DB]">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#6B7280] focus:border-[#D4AF6A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#D1D5DB]">
                      Work or Personal Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#6B7280] focus:border-[#D4AF6A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#D1D5DB]">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      maxLength={24}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#6B7280] focus:border-[#D4AF6A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-semibold text-[#D1D5DB]">
                      Business / Brand Name (Optional)
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      maxLength={120}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Brand or organization"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#6B7280] focus:border-[#D4AF6A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-[#D1D5DB]">
                    Primary Focus
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F3EE] focus:border-[#D4AF6A] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#D1D5DB]">
                    Campaign Goals &amp; Timeline *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your product or service, target audience, and monthly growth goals..."
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#6B7280] focus:border-[#D4AF6A] focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#9CA3AF]">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-white/30 bg-[#0A0B0D] accent-[#D4AF6A]"
                    />
                    <span>
                      I agree to let Adersh V store and process my inquiry details strictly to reply regarding this consultation. Your information is sanitized, rate-protected, and never sold or shared.
                    </span>
                  </label>
                </div>

                {feedback && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                      feedback.type === 'success'
                        ? 'border-[#D4AF6A]/45 bg-[#1B221D] text-[#E6F4EE]'
                        : 'border-[#E57373]/40 bg-[#2B1517] text-[#FDE8E8]'
                    }`}
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                    <div>
                      <p className="font-medium">{feedback.text}</p>
                      {feedback.referenceId && (
                        <p className="mt-0.5 font-mono-tabular text-xs opacity-80">
                          Reference: {feedback.referenceId}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}

                <div className="mt-6">
                  <MagneticWrapper strength={0.18} className="w-full sm:w-auto">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#0A0B0D] transition-colors duration-150 hover:bg-[#E4C585] disabled:opacity-60 sm:w-auto"
                    >
                      <Send
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      {submitting ? 'Sending Inquiry...' : 'Send Consultation Request'}
                    </button>
                  </MagneticWrapper>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
