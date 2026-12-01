import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useState } from 'react';

const NAV_LINKS = [
  { href: '#work', label: 'Campaigns' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#insights', label: 'Insights' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0B0D]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#F5F3EE] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D4AF6A]"
        >
          Adersh V
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A9B0B8]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F5F3EE] hover:underline hover:decoration-[#D4AF6A] hover:underline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#D4AF6A] px-4 py-2 text-sm font-semibold text-[#0A0B0D] transition-colors duration-150 hover:bg-[#E4C585] whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Book Strategy Call
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/15 bg-[#14171C] p-2 text-[#F5F3EE] min-h-[44px] min-w-[44px]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Hairline reading progress indicator */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-[#D4AF6A]"
      />

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#111317] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-[#F5F3EE] hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#D4AF6A] px-4 py-2.5 text-sm font-semibold text-[#0A0B0D]"
            >
              Book Strategy Call
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
