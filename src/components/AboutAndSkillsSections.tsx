import {
  Activity,
  BarChart3,
  Bot,
  Braces,
  BrainCircuit,
  Cloud,
  Code2,
  Container,
  Cpu,
  CreditCard,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Mail,
  MessageSquareCode,
  Search,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
} from 'lucide-react';
import { type ComponentType, useEffect, useRef, useState } from 'react';

const ABOUT_STATEMENT =
  'I am a Full Stack AI Engineer who turns business requirements into production LLM applications, multi-channel RAG chatbots, semantic search engines, and Next.js web platforms—from interface and APIs to Dockerized Google Cloud Run deployments.';

const ABOUT_WORDS = ABOUT_STATEMENT.split(' ');


interface SkillEntry {
  name: string;
  Icon: ComponentType<{ className?: string }>;
}

interface SkillPillar {
  id: 'genai' | 'frontend' | 'backend' | 'ml';
  index: string;
  title: string;
  subtitle: string;
  PillarIcon: ComponentType<{ className?: string }>;
  highlight?: boolean;
  skills: SkillEntry[];
}

const SKILL_PILLARS: SkillPillar[] = [
  {
    id: 'genai',
    index: '01',
    title: 'Generative AI, RAG & Agents',
    subtitle: 'Document ingestion, semantic retrieval & multi-channel orchestration',
    PillarIcon: Sparkles,
    highlight: true,
    skills: [
      { name: 'OpenAI APIs', Icon: Sparkles },
      { name: 'LangChain', Icon: Workflow },
      { name: 'RAG Pipelines', Icon: Layers },
      { name: 'FAISS & Embeddings', Icon: Search },
      { name: 'AI Agents', Icon: Bot },
      { name: 'n8n Automation', Icon: Webhook },
      { name: 'Prompt Engineering', Icon: Terminal },
      { name: 'Multilingual Bots', Icon: MessageSquareCode },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend & Mobile Apps',
    subtitle: 'High-craft interfaces, App Router SSR & native iOS builds',
    PillarIcon: Code2,
    skills: [
      { name: 'Next.js', Icon: Globe },
      { name: 'React.js', Icon: Code2 },
      { name: 'TypeScript', Icon: Braces },
      { name: 'JavaScript (ES6+)', Icon: FileCode2 },
      { name: 'HTML5 & CSS3', Icon: Layers },
      { name: 'Swift (iOS)', Icon: Smartphone },
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend, Cloud & Payments',
    subtitle: 'APIs, containerized deployment, databases & server-verified billing',
    PillarIcon: Server,
    skills: [
      { name: 'Python & REST APIs', Icon: Server },
      { name: 'Google Cloud Run', Icon: Cloud },
      { name: 'Docker', Icon: Container },
      { name: 'Firebase & Auth', Icon: Flame },
      { name: 'MongoDB & MySQL', Icon: Database },
      { name: 'RBAC Security', Icon: Lock },
      { name: 'Razorpay HMAC', Icon: CreditCard },
      { name: 'Cloudinary & EmailJS', Icon: Mail },
    ],
  },
  {
    id: 'ml',
    index: '04',
    title: 'Machine Learning & Data',
    subtitle: 'Deep learning imaging pipelines, classical ML & analytics',
    PillarIcon: BrainCircuit,
    skills: [
      { name: 'TensorFlow & Keras', Icon: Cpu },
      { name: 'CNN & VGG16', Icon: BrainCircuit },
      { name: 'Scikit-learn (RF/SVM)', Icon: Activity },
      { name: 'Pandas & NumPy', Icon: BarChart3 },
      { name: 'Tableau & Matplotlib', Icon: BarChart3 },
      { name: 'Git & OOP', Icon: GitBranch },
    ],
  },
];

const TOTAL_SKILLS = SKILL_PILLARS.reduce((sum, pillar) => sum + pillar.skills.length, 0);

export function AboutAndSkillsSections() {
  const aboutTrackRef = useRef<HTMLDivElement | null>(null);
  const skillsRef = useRef<HTMLElement | null>(null);
  const [aboutProgress, setAboutProgress] = useState(0);
  const [skillsVisible, setSkillsVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setAboutProgress(1);
      setSkillsVisible(true);
      return;
    }

    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      if (aboutTrackRef.current) {
        const rect = aboutTrackRef.current.getBoundingClientRect();
        const total = Math.max(1, rect.height - window.innerHeight);
        const raw = -rect.top / total;
        setAboutProgress(Math.min(1, Math.max(0, raw)));
      }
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

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSkillsVisible(true);
        }
      },
      { threshold: 0, rootMargin: '0px 0px -20% 0px' }
    );
    if (skillsRef.current) observer.observe(skillsRef.current);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      data-surface="cream"
      className="relative z-20 -mt-[12svh] md:-mt-[15vh] rounded-t-[32px] md:rounded-t-[48px] bg-[#F6EEDF] text-[#2A1C15] shadow-[0_-24px_60px_rgba(42,28,21,0.12)]"
    >
      {/* ABOUT SECTION: Pinned scroll-linked word fill */}
      <section id="about" ref={aboutTrackRef} className="relative md:h-[210vh]">
        <div className="md:sticky md:top-0 md:min-h-screen flex items-center py-16 md:py-28">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 md:px-12 w-full">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#8A5A19] mb-4 md:mb-6">
              About Me
            </div>

            <p className="font-display font-bold tracking-tight text-[clamp(1.5rem,5.2vw,3.5rem)] leading-[1.2] text-balance max-w-5xl">
              {ABOUT_WORDS.map((word, idx) => {
                const threshold = idx / ABOUT_WORDS.length;
                const local = Math.min(1, Math.max(0, (aboutProgress - threshold * 0.85) / 0.15));
                const opacity = 0.18 + local * 0.82;
                return (
                  <span
                    key={`${word}-${idx}`}
                    className="inline-block mr-[0.26em] transition-opacity duration-100"
                    style={{ opacity }}
                  >
                    {word}
                  </span>
                );
              })}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-[#8A5A19]">
              <span>10+ Full-Stack Web Apps Delivered</span>
              <span aria-hidden="true">·</span>
              <span>1-Week Client Prototype Velocity</span>
              <span aria-hidden="true">·</span>
              <span>Bengaluru, Karnataka</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION: Editorial index of capability domains */}
      <section
        id="skills"
        aria-label="Technical Skills"
        ref={skillsRef}
        className="pt-20 md:pt-28 pb-24 md:pb-32 border-t border-[#2A1C15]/12"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 md:px-12">
          {/* Header */}
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end mb-12 md:mb-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8A5A19] mb-3">
                Technical Capabilities
              </p>
              <h2 className="font-display font-extrabold tracking-tight text-[clamp(2.1rem,5.4vw,4.25rem)] leading-[1.02] text-[#2A1C15] text-balance max-w-3xl">
                Tools &amp; systems I build with.
              </h2>
            </div>
            <dl className="flex gap-8 sm:gap-12">
              {[
                { value: String(SKILL_PILLARS.length).padStart(2, '0'), label: 'Domains' },
                { value: String(TOTAL_SKILLS), label: 'Tools in production' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse">
                  <dt className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#8A5A19] mt-1">
                    {stat.label}
                  </dt>
                  <dd className="font-display font-extrabold text-4xl md:text-5xl tracking-tight tabular-nums text-[#2A1C15]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Domain rows */}
          <ol className="border-b border-[#2A1C15]/15">
            {SKILL_PILLARS.map((pillar, idx) => {
              const PillarIcon = pillar.PillarIcon;
              return (
                <li
                  key={pillar.id}
                  className={`group relative border-t border-[#2A1C15]/15 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    skillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                >
                  <div className="grid gap-3 md:gap-8 py-8 md:py-10 md:grid-cols-[88px_minmax(0,0.9fr)_minmax(0,1.3fr)] md:items-start">
                    {/* Index */}
                    <div className="flex items-center gap-3 md:block">
                      <span className="font-display font-extrabold text-4xl md:text-6xl leading-none tracking-tight tabular-nums text-[#2A1C15]/15 transition-colors duration-300 group-hover:text-[#E9AA1B]">
                        {pillar.index}
                      </span>
                    </div>

                    {/* Title */}
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-[#E9AA1B] border-[1.5px] border-[#2A1C15] text-[#2A1C15] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:-rotate-6">
                          <PillarIcon className="w-[18px] h-[18px]" />
                        </span>
                        {pillar.highlight && (
                          <span className="px-2.5 py-1 rounded-full bg-[#2A1C15] text-[#F6EEDF] text-[10px] font-mono font-semibold uppercase tracking-widest">
                            Primary focus
                          </span>
                        )}
                      </div>
                      <h3 className="mt-4 font-display font-bold text-2xl md:text-[1.75rem] leading-tight tracking-tight text-[#2A1C15]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#8A5A19] leading-relaxed max-w-sm">
                        {pillar.subtitle}
                      </p>
                    </div>

                    {/* Skills */}
                    <ul className="flex flex-wrap gap-2 md:pt-1">
                      {pillar.skills.map(({ name, Icon }) => (
                        <li
                          key={name}
                          className="inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full bg-[#FBF6EA] border border-[#2A1C15]/12 text-[13px] font-semibold text-[#2A1C15] transition-colors duration-200 hover:bg-[#2A1C15] hover:text-[#F6EEDF] hover:border-[#2A1C15]"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#E9AA1B]/40 flex items-center justify-center shrink-0">
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

      </section>
    </div>
  );
}
