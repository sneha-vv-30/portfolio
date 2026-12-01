import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CAPABILITIES,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  TOOLS_AND_SKILLS,
} from '../data/portfolioData';

export function CapabilitiesAndCredentials() {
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
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl border border-white/10 bg-[#14171C] p-6 transition-colors duration-200 hover:border-[#D4AF6A]/45 sm:p-7"
            >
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
            </motion.div>
          ))}
        </div>

        {/* Experience & Education Split */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Experience Column */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-[#F5F3EE]">
              <Briefcase className="h-5 w-5 text-[#D4AF6A]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold tracking-tight">
                Professional Experience
              </h3>
            </div>

            <div className="mt-5 space-y-5">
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
                  className="rounded-2xl border border-white/10 bg-[#14171C] p-6"
                >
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
                </motion.div>
              ))}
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
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-white/10 bg-[#14171C] p-5"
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
                  </div>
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
              <div className="mt-4 rounded-2xl border border-white/10 bg-[#14171C] p-5">
                <ul className="divide-y divide-white/10 text-sm">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={cert.name}
                      className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                    >
                      <span className="font-medium text-[#F5F3EE]">{cert.name}</span>
                      <span className="text-xs text-[#9CA3AF]">{cert.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D4AF6A]/30 bg-[#121417] p-6">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
