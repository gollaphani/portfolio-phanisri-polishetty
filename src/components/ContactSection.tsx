import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [popped, setPopped] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPopped(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPopped(true);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const phoneHref = `tel:${PROFILE.mobile.replace(/\s+/g, '')}`;
  const year = new Date().getFullYear();

  const channels = [
    { label: 'LinkedIn', value: 'Connect & message', href: PROFILE.linkedin, external: true },
    { label: 'Phone', value: PROFILE.mobile, href: phoneHref, external: false },
  ];

  return (
    <footer
      id="contact"
      ref={sectionRef}
      data-surface="yellow"
      className="relative z-10 -mt-8 md:-mt-12 rounded-t-[32px] md:rounded-t-[48px] bg-[#E9AA1B] text-[#2A1C15] shadow-[0_-24px_60px_rgba(42,28,21,0.12)] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 md:px-12 pt-20 md:pt-28 pb-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16 lg:items-center">
          {/* Left: headline + email */}
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#2A1C15]/75">
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-[#2A1C15] animate-ping opacity-40" />
                <span className="relative w-2 h-2 rounded-full bg-[#2A1C15]" />
              </span>
              Say hello · {PROFILE.location}
            </p>

            <h2 className="mt-5 font-display font-extrabold tracking-tight leading-[0.95] text-[clamp(2.75rem,8vw,6.5rem)] text-balance">
              Let’s build
              <br />
              what’s{' '}
              <span
                className="font-normal text-[#F6EEDF] [text-shadow:0_2px_0_#2A1C15]"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                next.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-base md:text-lg text-[#2A1C15]/80 leading-relaxed">
              Have an LLM product, RAG assistant or web platform in mind? I reply to every message.
            </p>

            {/* Email block */}
            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center justify-between gap-4 pl-6 pr-2 py-2 rounded-full bg-[#2A1C15] text-[#F6EEDF] font-semibold text-base sm:text-lg hover:bg-[#3d291f] transition-colors min-w-0"
              >
                <span className="truncate">{PROFILE.email}</span>
                <span className="w-10 h-10 rounded-full bg-[#E9AA1B] text-[#2A1C15] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center justify-center gap-1.5 h-12 px-5 text-sm font-semibold rounded-full border-[1.5px] border-[#2A1C15] text-[#2A1C15] hover:bg-[#2A1C15] hover:text-[#F6EEDF] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
          </div>

          {/* Right: portrait card */}
          <div className="rounded-[28px] bg-[#F6EEDF] border-[1.5px] border-[#2A1C15] p-5 sm:p-6 shadow-[8px_8px_0_#2A1C15]">
            <div className="flex items-center gap-4">
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-[2.5px] border-[#2A1C15] bg-[#E9AA1B] shrink-0 ${
                  popped ? 'animate-pop-bounce' : 'opacity-0'
                }`}
              >
                <img
                  src="/src/assets/images/phani_hero_portrait_1797587943032.jpg"
                  alt={PROFILE.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_30%] scale-[1.35]"
                />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-xl leading-tight">{PROFILE.shortName}</div>
                <div className="text-sm text-[#8A5A19]">{PROFILE.role}</div>
                <div className="text-xs font-mono text-[#8A5A19] mt-1">{PROFILE.specialty}</div>
              </div>
            </div>

            <ul className="mt-6 divide-y divide-[#2A1C15]/12 border-y border-[#2A1C15]/12">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex items-center justify-between gap-4 py-3.5 hover:pl-1 transition-all"
                  >
                    <span>
                      <span className="block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#8A5A19]">
                        {channel.label}
                      </span>
                      <span className="block text-sm font-semibold tabular-nums">{channel.value}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#8A5A19] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2A1C15]" />
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onOpenResume}
              className="group mt-5 w-full inline-flex items-center justify-between pl-5 pr-2 py-2 text-sm font-semibold bg-[#E9AA1B] border-[1.5px] border-[#2A1C15] text-[#2A1C15] rounded-full hover:bg-[#2A1C15] hover:text-[#F6EEDF] transition-colors cursor-pointer"
            >
              <span>View resume</span>
              <span className="w-8 h-8 rounded-full bg-[#2A1C15] text-[#E9AA1B] flex items-center justify-center transition-transform duration-200 group-hover:rotate-45 group-hover:bg-[#E9AA1B] group-hover:text-[#2A1C15]">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>

        {/* Signature + footer bar */}
        <div className="mt-20 md:mt-28 border-t-[1.5px] border-[#2A1C15]/80 pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div
            className="text-4xl md:text-6xl leading-none text-[#2A1C15]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {PROFILE.name}
          </div>
          <div className="flex items-center gap-5 text-xs font-mono font-medium text-[#2A1C15]/75">
            <span>© {year}</span>
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="inline-flex items-center gap-1 hover:text-[#2A1C15] underline-offset-4 hover:underline">
              Back to top
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
