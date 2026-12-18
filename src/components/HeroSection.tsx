import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section
      id="hero"
      data-surface="yellow"
      className="relative h-[112svh] md:h-[115vh] bg-[#E6A115]"
    >
      {/* Pinned Full-Screen Hero matched seamlessly to portrait backdrop (#E6A115) */}
      <div className="sticky top-0 h-[100svh] md:h-screen w-full overflow-hidden bg-[#E6A115]">
        {/* Full-Bleed Portrait Layer: top-anchored & melted smoothly at bottom on mobile, right-nudged full-height on desktop */}
        <div className="hero-reveal absolute inset-0 z-0 pointer-events-none flex items-start lg:items-end justify-center lg:justify-end">
          {/* Mobile / Tablet Image Container (0..72svh, melted seamlessly into bottom wall) */}
          <div className="lg:hidden relative w-full h-[70svh] sm:h-[74svh]">
            <img
              src="/src/assets/images/phani_hero_portrait_1797587943032.jpg"
              alt={PROFILE.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_18%] select-none"
              style={{
                maskImage: 'linear-gradient(to bottom, black 56%, transparent 98%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 56%, transparent 98%)',
              }}
            />
          </div>

          {/* Desktop Image Container (full height, cleanly shifted right away from bottom-left copy) */}
          <div className="hidden lg:flex relative h-full w-[82%] xl:w-[78%] translate-x-[10%] xl:translate-x-[8%] items-end justify-center">
            <img
              src="/src/assets/images/phani_hero_portrait_1797587943032.jpg"
              alt={PROFILE.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_20%] select-none"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 16%, black 92%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 16%, black 92%, transparent 100%)',
              }}
            />
          </div>
        </div>

        {/* Soft readability fade strictly behind bottom-left / bottom text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] lg:h-full lg:inset-y-0 lg:right-auto lg:w-[44%] z-10 bg-gradient-to-t from-[#E6A115] via-[#E6A115]/85 to-transparent lg:bg-gradient-to-r lg:from-[#E6A115] lg:via-[#E6A115]/60 lg:to-transparent"
        />

        {/* Bottom-Left Hero Typography & Actions */}
        <div className="relative z-20 h-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 pb-9 sm:pb-12 md:pb-16 flex flex-col justify-end">
          <div className="max-w-md xl:max-w-lg">
            <p className="hero-reveal text-sm sm:text-base md:text-lg font-medium text-[#2A1C15] mb-0.5 md:mb-1">
              Hi, I’m
            </p>

            <h1
              className="hero-reveal text-[clamp(2.65rem,10.5vw,5.4rem)] leading-[0.98] text-[#2A1C15] drop-shadow-[0_6px_18px_rgba(42,28,21,0.16)]"
              style={{
                fontFamily: 'var(--font-script)',
                animationDelay: '70ms',
              }}
            >
              {PROFILE.name}
            </h1>

            <p
              className="hero-reveal mt-2.5 md:mt-3 text-sm md:text-base font-medium leading-relaxed text-[#2A1C15]/90 max-w-md"
              style={{ animationDelay: '140ms' }}
            >
              Full Stack AI Engineer in Bengaluru. Building LLM-powered apps, multi-channel RAG
              chatbots, AI agents, and Next.js platforms end to end.
            </p>

            <div
              className="hero-reveal mt-5 md:mt-6 flex flex-wrap items-center gap-3 md:gap-3.5"
              style={{ animationDelay: '210ms' }}
            >
              <button
                type="button"
                onClick={onOpenResume}
                className="group inline-flex items-center gap-2.5 pl-4 md:pl-5 pr-2 py-2 text-sm font-semibold bg-[#2A1C15] text-[#F6EEDF] rounded-full hover:bg-[#3d291f] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A1C15]"
              >
                <span>Resume</span>
                <span className="w-7 h-7 rounded-full bg-[#E9AA1B] text-[#2A1C15] flex items-center justify-center transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 md:px-6 py-2.5 text-sm font-semibold text-[#2A1C15] border-[1.5px] border-[#2A1C15] rounded-full hover:bg-[#2A1C15] hover:text-[#F6EEDF] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A1C15]"
              >
                Let’s talk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
