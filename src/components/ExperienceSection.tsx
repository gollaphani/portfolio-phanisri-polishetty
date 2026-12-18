import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, LANGUAGES } from '../data/portfolioData';

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setLineProgress(1);
      return;
    }

    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewH = window.innerHeight;
      const raw = (viewH * 0.72 - rect.top) / Math.max(1, rect.height * 0.78);
      setLineProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const primaryExp = EXPERIENCE[0];

  const timelineRows = [
    {
      period: primaryExp.period,
      title: `${primaryExp.role} — ${primaryExp.company}`,
      url: primaryExp.companyUrl,
      subtitle: primaryExp.location,
      bullets: primaryExp.deliverables.slice(0, 4),
      threshold: 0.08,
    },
    {
      period: EDUCATION[0].period,
      title: EDUCATION[0].institution,
      subtitle: `${EDUCATION[0].degree} · ${EDUCATION[0].score}`,
      bullets: [
        'Capstone iOS engineering (Guru-Chatra with face-recognition attendance) and Deep Learning medical imaging (Brain Tumor CNN / VGG16).',
      ],
      threshold: 0.42,
    },
    {
      period: '2019 – 2021',
      title: 'Pre-University & Secondary Honours',
      subtitle: `${EDUCATION[1].institution} (${EDUCATION[1].score}) · ${EDUCATION[2].institution} (${EDUCATION[2].score})`,
      bullets: [
        'Consistent 95% academic distinction across Mathematics, Computer Science, and Physical Sciences.',
      ],
      threshold: 0.66,
    },
    {
      period: 'Certification & Languages',
      title: CERTIFICATIONS[0].title,
      subtitle: `${CERTIFICATIONS[0].issuer} · Languages: ${LANGUAGES.join(' & ')}`,
      bullets: [
        'Applied LLM fine-tuning, prompt orchestration, RAG vector retrieval, and production deployment practices.',
      ],
      threshold: 0.82,
    },
  ];

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-surface="cream"
      className="relative bg-[#F6EEDF] text-[#2A1C15] py-20 md:py-28 border-t border-[#2A1C15]/12"
    >
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#8A5A19] mb-2">
            Experience &amp; Education
          </p>
          <h2 className="font-display font-extrabold tracking-tight text-3xl md:text-5xl text-[#2A1C15]">
            A timeline of shipping.
          </h2>
        </div>

        {/* Drawing vertical timeline spine */}
        <div className="relative pl-8 md:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-2 md:left-3 top-2 bottom-2 w-[2px] bg-[#2A1C15]/15"
          />
          <div
            aria-hidden="true"
            className="absolute left-2 md:left-3 top-2 bottom-2 w-[2px] bg-[#2A1C15] origin-top will-change-transform"
            style={{ transform: `scaleY(${lineProgress})` }}
          />

          <div className="space-y-12 md:space-y-16">
            {timelineRows.map((row, idx) => {
              const revealed = lineProgress >= row.threshold;
              return (
                <div
                  key={idx}
                  className={`relative transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    revealed ? 'opacity-100 translate-y-0' : 'opacity-20 translate-y-5'
                  }`}
                >
                  {/* Solid timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[30px] md:-left-[42px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#2A1C15] transition-colors duration-300 ${
                      revealed ? 'bg-[#E9AA1B]' : 'bg-[#F6EEDF]'
                    }`}
                  />

                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-2 border-b border-[#2A1C15]/12">
                    <div>
                      <h3 className="font-display font-bold text-xl md:text-2xl text-[#2A1C15]">
                        {row.url ? (
                          <a
                            href={row.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-[#8A5A19] transition-colors"
                          >
                            {row.title}
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        ) : (
                          row.title
                        )}
                      </h3>
                      <p className="text-sm font-medium text-[#8A5A19] mt-0.5">{row.subtitle}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#8A5A19] shrink-0 tabular-nums">
                      {row.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm md:text-[15px] leading-relaxed text-[#2A1C15]/85">
                    {row.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#E9AA1B] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
