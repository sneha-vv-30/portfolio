import { ExternalLink, Instagram, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { CLIENT_ACCOUNTS, TESTIMONIALS } from '../data/portfolioData';

export function TestimonialsAndClients() {
  return (
    <section id="testimonials" className="border-b border-white/10 bg-[#0A0B0D] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Testimonials */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#D4AF6A]">Client Impact &amp; Feedback</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F3EE] text-balance sm:text-4xl">
            Trusted by growth-focused teams across retail &amp; education
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.company}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121417] p-6 transition-colors duration-200 hover:border-[#D4AF6A]/45 sm:p-7"
            >
              <div>
                <Quote className="h-5 w-5 text-[#D4AF6A]" aria-hidden="true" />
                <p className="mt-4 text-sm leading-relaxed text-[#D1D5DB]">
                  “{item.quote}”
                </p>
              </div>
              <footer className="mt-6 border-t border-white/10 pt-4">
                <p className="font-display text-sm font-bold text-[#F5F3EE]">
                  {item.author}
                </p>
                <p className="text-xs text-[#9CA3AF]">
                  {item.role} <span aria-hidden="true">·</span> {item.company}
                </p>
                <p className="mt-2 font-mono-tabular text-xs font-medium text-[#D4AF6A]">
                  {item.outcome}
                </p>
              </footer>
            </motion.blockquote>
          ))}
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
                transition={{
                  duration: 0.3,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121417] p-5 transition-colors duration-200 hover:border-[#D4AF6A]/40"
              >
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
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
