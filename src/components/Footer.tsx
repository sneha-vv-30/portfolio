import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08090B] py-10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-[#F5F3EE] hover:text-[#D4AF6A]"
            >
              {PROFILE.name}
            </a>
            <p className="mt-1 text-xs text-[#8D959E]">
              {PROFILE.role} <span aria-hidden="true">·</span> {PROFILE.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#A9B0B8]">
            <a href="#work" className="hover:text-[#F5F3EE] hover:underline hover:decoration-[#D4AF6A]">
              Campaigns
            </a>
            <a href="#capabilities" className="hover:text-[#F5F3EE] hover:underline hover:decoration-[#D4AF6A]">
              Capabilities
            </a>
            <a href="#testimonials" className="hover:text-[#F5F3EE] hover:underline hover:decoration-[#D4AF6A]">
              Testimonials
            </a>
            <a href="#insights" className="hover:text-[#F5F3EE] hover:underline hover:decoration-[#D4AF6A]">
              Insights
            </a>
            <a href="#contact" className="hover:text-[#F5F3EE] hover:underline hover:decoration-[#D4AF6A]">
              Contact
            </a>
            <a
              href={PROFILE.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5F3EE] hover:underline hover:decoration-[#D4AF6A]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5F3EE] hover:underline hover:decoration-[#D4AF6A]"
            >
              {PROFILE.website}
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#7D858E] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <p>
            {PROFILE.email} <span aria-hidden="true">·</span> {PROFILE.phone}
          </p>
        </div>
      </div>
    </footer>
  );
}
