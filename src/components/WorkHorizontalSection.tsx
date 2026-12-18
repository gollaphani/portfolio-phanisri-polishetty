import { ArrowUpRight, Check, CheckSquare, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const WORK_HEADING_WORDS = 'Interactive systems, shipped end to end.'.split(' ');

type ChannelKey = 'WhatsApp' | 'Web' | 'IG' | 'Email';

const CHANNEL_THREADS: Record<
  ChannelKey,
  {
    sender: string;
    query: string;
    aiReply: string;
    summary: string;
    latency: string;
  }
> = {
  WhatsApp: {
    sender: '+91 98450 ••••• · Enterprise Lead',
    query: 'Can your API ingest our 40-page PDF policy and book demos automatically?',
    aiReply: 'Yes — FAISS indexes PDFs in seconds and triggers n8n calendar booking.',
    summary: 'Handover ready: Requested SOC-2 PDF ingestion & custom Slack webhook.',
    latency: '310 ms',
  },
  Web: {
    sender: 'Visitor #418 · Pricing Page',
    query: 'Do you support Razorpay GST invoices for annual team plans?',
    aiReply: 'Annual subscriptions verify via HMAC signature and email PDF GST invoices.',
    summary: 'Billing verified: Payment intent #pay_Q9x28L matched server webhook.',
    latency: '245 ms',
  },
  IG: {
    sender: '@studio.bengaluru · DM',
    query: 'Kannada & Telugu support work out of the box?',
    aiReply: 'Auto-detects visitor script and replies natively in Kannada, Telugu, or English.',
    summary: 'Language lock: Telugu → RAG retrieval grounded on regional FAQ.',
    latency: '290 ms',
  },
  Email: {
    sender: 'ops@clientcorp.in · Inbound Thread',
    query: 'Need RBAC roles for 6 support agents sharing one inbox.',
    aiReply: 'Assigned Reviewer & Admin roles synced across Email OTP and Google Sign-In.',
    summary: 'RBAC ticket logged: 6 seats provisioned under Team Workspace.',
    latency: '380 ms',
  },
};

const HUMAN_OS_MODULES = {
  '1:1': [
    { id: 'm1', title: 'Executive Baseline & Energy Audit', duration: 'Week 01', pct: 100 },
    { id: 'm2', title: 'Deep Work Cadence & Calendar Lock', duration: 'Week 02', pct: 78 },
    { id: 'm3', title: 'Decision Frameworks & Delegation', duration: 'Week 03', pct: 45 },
  ],
  Cohort: [
    { id: 'c1', title: 'Cohort Onboarding & Peer Pods', duration: 'Session 01', pct: 100 },
    { id: 'c2', title: 'Operating Rituals Workshop', duration: 'Session 02', pct: 86 },
    { id: 'c3', title: 'Live Accountability Review', duration: 'Session 03', pct: 62 },
  ],
};

const CLIENT_AND_RD_ITEMS = [
  {
    id: 'muliya',
    name: 'Muliya Jewellery',
    tag: 'E-Commerce · Admin CMS',
    stack: 'Next.js · REST APIs · Vercel',
    detail: 'Luxury jewellery storefront with custom inventory catalog CRUD and order workflows.',
    metric: '140+ SKUs synced',
    url: 'https://muliya-jet.vercel.app/',
  },
  {
    id: 'harmony',
    name: 'Heart of Harmony',
    tag: 'Real Estate · NRI Portal',
    stack: 'Next.js · International Forms',
    detail: 'Architectural property showcase with country-code NRI inquiry capture and floor breakdowns.',
    metric: 'Global lead routing',
    url: 'https://heartofharmony.vercel.app/',
  },
  {
    id: 'imsolutions',
    name: 'IM Solutions Corporate',
    tag: 'Agency Flagship',
    stack: 'Next.js · Interactive Layouts',
    detail: 'Corporate web platform with scroll-driven sections and responsive service architecture.',
    metric: 'Production Live',
    url: 'https://imsolutions-dev.vercel.app/',
  },
  {
    id: 'velvet',
    name: 'Velvet Chair',
    tag: 'Boutique Salon',
    stack: 'Next.js · Treatment Menus',
    detail: 'Editorial salon web platform featuring structured service menus and booking flows.',
    metric: 'Mobile-first UI',
    url: 'https://velvetchair-1.vercel.app/',
  },
  {
    id: 'guruchatra',
    name: 'Guru-Chatra (iOS)',
    tag: 'Native Mobile · Biometrics',
    stack: 'Swift · Face Recognition',
    detail: 'Native iOS academic portal handling study material uploads and face-verified attendance.',
    metric: 'Face ID Attendance',
  },
  {
    id: 'braintumor',
    name: 'Brain Tumor Detection',
    tag: 'Deep Learning · Imaging',
    stack: 'TensorFlow · Keras · VGG16',
    detail: 'CNN + VGG16 transfer-learning classification pipeline for MRI and CT tumor detection.',
    metric: 'MRI / CT Classifier',
  },
];

export function WorkHorizontalSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [panX, setPanX] = useState(0);
  const [headingProgress, setHeadingProgress] = useState(0);

  // Card 1 state: RAG channel switcher & verification checks
  const [channel, setChannel] = useState<ChannelKey>('WhatsApp');
  const [invoiceChecked, setInvoiceChecked] = useState(true);

  // Card 2 state: The Human OS track toggle & completed modules
  const [trackMode, setTrackMode] = useState<'1:1' | 'Cohort'>('1:1');
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>({
    m1: true,
    c1: true,
  });

  // Card 3 state: Redlyn comparison slider & QA checklist
  const [diffSplit, setDiffSplit] = useState(54);
  const [qaTasks, setQaTasks] = useState([
    { id: 'q1', label: 'Hero baseline spacing aligned (1440px)', done: true },
    { id: 'q2', label: 'EmailJS stakeholder alert on comment', done: true },
    { id: 'q3', label: 'Mobile nav drawer contrast checked', done: false },
  ]);

  // Card 4 state: Client & R&D switcher
  const [selectedBuildId, setSelectedBuildId] = useState(CLIENT_AND_RD_ITEMS[0].id);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPanX(0);
      setHeadingProgress(1);
      return;
    }

    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      if (!sectionRef.current || !trackRef.current) return;

      // Heading word fill: runs as the section scrolls up into view
      const enterRect = sectionRef.current.getBoundingClientRect();
      const start = window.innerHeight * 0.9;
      const end = window.innerHeight * (window.innerWidth < 1024 ? 0.35 : 0.05);
      setHeadingProgress(Math.min(1, Math.max(0, (start - enterRect.top) / (start - end))));

      if (window.innerWidth < 1024) {
        setPanX(0);
        return;
      }

      const rect = sectionRef.current.getBoundingClientRect();
      const totalScroll = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / totalScroll));
      const maxTravel = Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 96);
      setPanX(progress * maxTravel);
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

  const currentChannel = CHANNEL_THREADS[channel];
  const activeModules = HUMAN_OS_MODULES[trackMode];
  const activeBuild =
    CLIENT_AND_RD_ITEMS.find((item) => item.id === selectedBuildId) ?? CLIENT_AND_RD_ITEMS[0];

  return (
    <section
      id="work"
      ref={sectionRef}
      data-surface="cream"
      className="relative lg:h-[290vh] bg-[#F6EEDF] text-[#2A1C15]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden flex flex-col justify-center py-20 lg:py-0">
        <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 md:px-12 mb-8 lg:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8A5A19] mb-2">
              Selected Work
            </p>
            <h2
              aria-label="Interactive systems, shipped end to end."
              className="font-display font-extrabold tracking-tight text-3xl md:text-5xl text-[#2A1C15]"
            >
              {WORK_HEADING_WORDS.map((word, idx) => {
                const threshold = idx / WORK_HEADING_WORDS.length;
                const local = Math.min(1, Math.max(0, (headingProgress - threshold * 0.85) / 0.15));
                return (
                  <span
                    key={`${word}-${idx}`}
                    aria-hidden="true"
                    className="inline-block mr-[0.26em] transition-opacity duration-100"
                    style={{ opacity: 0.18 + local * 0.82 }}
                  >
                    {word}
                  </span>
                );
              })}
            </h2>
          </div>
          <p className="text-sm text-[#8A5A19] max-w-sm">
            Try the live controls inside each Turmeric card—real interactions modeled directly on the
            production builds.
          </p>
        </div>

        {/* Horizontal Panning Track on Desktop, Clean Vertical Stack on Mobile */}
        <div className="w-full overflow-visible px-5 sm:px-8 md:px-12">
          <div
            ref={trackRef}
            className="flex flex-col lg:flex-row gap-6 lg:gap-8 will-change-transform"
            style={{ transform: `translate3d(-${panX}px, 0, 0)` }}
          >
            {/* CARD 01: AI Business Knowledge Chatbot Platform */}
            <article
              data-surface="yellow"
              className="w-full lg:w-[540px] shrink-0 rounded-[24px] md:rounded-[28px] bg-[#E9AA1B] text-[#2A1C15] p-5 sm:p-6 md:p-8 flex flex-col justify-between shadow-[0_18px_45px_rgba(42,28,21,0.08)]"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2A1C15]/75">
                    01 · 2025 · Full Stack AI
                  </span>
                  <span className="font-mono text-xs text-[#2A1C15]/75">
                    Python · LangChain · FAISS · Cloud Run
                  </span>
                </div>
                <h3 className="mt-2 font-display font-extrabold text-2xl md:text-[1.7rem] leading-tight">
                  AI Business Knowledge Chatbot
                </h3>
                <p className="mt-1.5 text-sm text-[#2A1C15]/85">
                  Multilingual RAG inbox routing 6 channels with AI handover summaries &amp; Razorpay
                  verification.
                </p>

                {/* Real working small UI: Channel router + Razorpay verification */}
                <div className="mt-5 rounded-2xl bg-[#F6EEDF] p-4 space-y-3.5 text-[#2A1C15]">
                  <div className="flex items-center justify-between gap-2">
                    <div role="tablist" aria-label="Chatbot channels" className="flex flex-wrap gap-1.5">
                      {(['WhatsApp', 'Web', 'IG', 'Email'] as ChannelKey[]).map((key) => (
                        <button
                          key={key}
                          type="button"
                          role="tab"
                          aria-selected={channel === key}
                          onClick={() => setChannel(key)}
                          className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                            channel === key
                              ? 'bg-[#2A1C15] text-[#F6EEDF]'
                              : 'bg-[#E9AA1B]/35 text-[#2A1C15] hover:bg-[#E9AA1B]/60'
                          }`}
                        >
                          {key}
                        </button>
                      ))}
                    </div>
                    <span className="font-mono text-[11px] font-medium text-[#8A5A19] tabular-nums">
                      {currentChannel.latency}
                    </span>
                  </div>

                  <div className="rounded-xl bg-white/65 p-3 space-y-2 border border-[#2A1C15]/10">
                    <div className="font-mono text-[11px] text-[#8A5A19]">{currentChannel.sender}</div>
                    <p className="text-xs font-medium text-[#2A1C15]">“{currentChannel.query}”</p>
                    <p className="text-xs text-[#2A1C15]/85 pl-2.5 border-l-2 border-[#E9AA1B]">
                      {currentChannel.aiReply}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                    <span className="text-[#8A5A19] min-w-0 truncate">{currentChannel.summary}</span>
                    <button
                      type="button"
                      onClick={() => setInvoiceChecked((v) => !v)}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2A1C15] shrink-0 cursor-pointer"
                    >
                      {invoiceChecked ? (
                        <CheckSquare className="w-3.5 h-3.5" />
                      ) : (
                        <Square className="w-3.5 h-3.5" />
                      )}
                      HMAC Verified
                    </button>
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 02: The Human OS */}
            <article
              data-surface="yellow"
              className="w-full lg:w-[540px] shrink-0 rounded-[28px] bg-[#E9AA1B] text-[#2A1C15] p-6 md:p-8 flex flex-col justify-between shadow-[0_18px_45px_rgba(42,28,21,0.08)]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2A1C15]/75">
                    02 · 2025 · Next.js &amp; Firebase
                  </span>
                  <a
                    href="https://tag-mango-olive.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#2A1C15] hover:underline"
                  >
                    Live site
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <h3 className="mt-2 font-display font-extrabold text-2xl md:text-[1.7rem] leading-tight">
                  The Human OS
                </h3>
                <p className="mt-1.5 text-sm text-[#2A1C15]/85">
                  Executive coaching &amp; cohort platform with learner portal, Cloudinary media, and
                  programme toggles.
                </p>

                {/* Real working small UI: Track toggle + clickable progress modules */}
                <div className="mt-5 rounded-2xl bg-[#F6EEDF] p-4 space-y-3.5 text-[#2A1C15]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#8A5A19]">Programme Track</span>
                    <div className="inline-flex rounded-lg bg-[#2A1C15]/10 p-0.5">
                      {(['1:1', 'Cohort'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setTrackMode(mode)}
                          className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                            trackMode === mode
                              ? 'bg-[#2A1C15] text-[#F6EEDF]'
                              : 'text-[#2A1C15] hover:bg-[#2A1C15]/10'
                          }`}
                        >
                          {mode} Track
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {activeModules.map((mod) => {
                      const done = Boolean(completedIds[mod.id]);
                      const pct = done ? 100 : mod.pct;
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() =>
                            setCompletedIds((prev) => ({ ...prev, [mod.id]: !prev[mod.id] }))
                          }
                          className="w-full text-left rounded-xl bg-white/65 p-2.5 border border-[#2A1C15]/10 hover:border-[#2A1C15]/35 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold flex items-center gap-1.5">
                              {done ? (
                                <Check className="w-3.5 h-3.5 text-[#2A1C15]" />
                              ) : (
                                <span className="w-3.5 h-3.5 rounded border border-[#2A1C15]/40 inline-block" />
                              )}
                              {mod.title}
                            </span>
                            <span className="font-mono text-[11px] text-[#8A5A19] tabular-nums">
                              {mod.duration} · {pct}%
                            </span>
                          </div>
                          <div className="mt-2 h-1.5 w-full rounded-full bg-[#2A1C15]/12 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#2A1C15] transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 03: Redlyn */}
            <article
              data-surface="yellow"
              className="w-full lg:w-[540px] shrink-0 rounded-[28px] bg-[#E9AA1B] text-[#2A1C15] p-6 md:p-8 flex flex-col justify-between shadow-[0_18px_45px_rgba(42,28,21,0.08)]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2A1C15]/75">
                    03 · 2025 · Firestore &amp; EmailJS
                  </span>
                  <a
                    href="https://redlyn-d.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#2A1C15] hover:underline"
                  >
                    Live site
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <h3 className="mt-2 font-display font-extrabold text-2xl md:text-[1.7rem] leading-tight">
                  Redlyn
                </h3>
                <p className="mt-1.5 text-sm text-[#2A1C15]/85">
                  Agency QA workspace with side-by-side screenshot diff, team activity logs &amp;
                  automated alerts.
                </p>

                {/* Real working small UI: Interactive Before/After comparison slider + QA list */}
                <div className="mt-5 rounded-2xl bg-[#F6EEDF] p-4 space-y-3 text-[#2A1C15]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold">Visual Diff Inspector</span>
                    <span className="font-mono text-[11px] text-[#8A5A19] tabular-nums">
                      Split {diffSplit}%
                    </span>
                  </div>

                  <div className="relative h-20 rounded-xl overflow-hidden border border-[#2A1C15]/15 bg-[#2A1C15] select-none">
                    {/* After Layer */}
                    <div className="absolute inset-0 bg-[#FBF6EA] p-3 flex flex-col justify-between text-[11px] text-[#2A1C15]">
                      <div className="flex justify-between font-mono text-[#8A5A19]">
                        <span>AFTER · v2.4</span>
                        <span>ALIGNED</span>
                      </div>
                      <div className="h-3 w-3/4 rounded bg-[#E9AA1B]" />
                      <div className="h-2 w-1/2 rounded bg-[#2A1C15]/25" />
                    </div>
                    {/* Before Layer clipped by range */}
                    <div
                      className="absolute inset-0 bg-[#2A1C15] text-[#F6EEDF] p-3 flex flex-col justify-between text-[11px]"
                      style={{ clipPath: `inset(0 ${100 - diffSplit}% 0 0)` }}
                    >
                      <div className="flex justify-between font-mono text-[#E9AA1B]">
                        <span>BEFORE · v2.1</span>
                        <span>+18px OFFSET</span>
                      </div>
                      <div className="h-3 w-2/3 rounded bg-[#E9AA1B]/55" />
                      <div className="h-2 w-2/5 rounded bg-[#F6EEDF]/30" />
                    </div>
                    {/* Divider line */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 bottom-0 w-0.5 bg-[#E9AA1B]"
                      style={{ left: `${diffSplit}%` }}
                    />
                  </div>

                  <input
                    type="range"
                    aria-label="Compare before and after layout"
                    min={15}
                    max={85}
                    value={diffSplit}
                    onChange={(e) => setDiffSplit(Number(e.target.value))}
                    className="w-full accent-[#2A1C15] cursor-pointer"
                  />

                  <div className="space-y-1.5">
                    {qaTasks.map((task) => (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() =>
                          setQaTasks((prev) =>
                            prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t))
                          )
                        }
                        className="w-full flex items-center gap-2 text-left text-xs py-1 cursor-pointer"
                      >
                        {task.done ? (
                          <CheckSquare className="w-3.5 h-3.5 text-[#2A1C15] shrink-0" />
                        ) : (
                          <Square className="w-3.5 h-3.5 text-[#8A5A19] shrink-0" />
                        )}
                        <span className={task.done ? 'line-through text-[#8A5A19]' : 'text-[#2A1C15]'}>
                          {task.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 04: Client & Academic Index */}
            <article
              data-surface="yellow"
              className="w-full lg:w-[540px] shrink-0 rounded-[28px] bg-[#E9AA1B] text-[#2A1C15] p-6 md:p-8 flex flex-col justify-between shadow-[0_18px_45px_rgba(42,28,21,0.08)]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2A1C15]/75">
                    04 · 2024–2025 · Client &amp; R&amp;D
                  </span>
                  <span className="font-mono text-xs text-[#2A1C15]/75">6 Builds</span>
                </div>
                <h3 className="mt-2 font-display font-extrabold text-2xl md:text-[1.7rem] leading-tight">
                  Client Stores, Portals &amp; ML
                </h3>
                <p className="mt-1.5 text-sm text-[#2A1C15]/85">
                  Select any build below to inspect architecture, stack, and live deployment links.
                </p>

                {/* Real working small UI: Interactive build switcher */}
                <div className="mt-5 rounded-2xl bg-[#F6EEDF] p-4 space-y-3.5 text-[#2A1C15]">
                  <div className="grid grid-cols-2 gap-1.5">
                    {CLIENT_AND_RD_ITEMS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedBuildId(item.id)}
                        className={`px-2.5 py-2 rounded-lg text-left text-xs font-semibold transition-colors truncate cursor-pointer ${
                          selectedBuildId === item.id
                            ? 'bg-[#2A1C15] text-[#F6EEDF]'
                            : 'bg-white/65 text-[#2A1C15] hover:bg-[#E9AA1B]/35'
                        }`}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-xl bg-white/75 p-3.5 border border-[#2A1C15]/10 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#8A5A19]">
                        {activeBuild.tag}
                      </span>
                      <span className="font-mono text-[11px] text-[#2A1C15]">
                        {activeBuild.metric}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#2A1C15]">{activeBuild.detail}</p>
                    <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#8A5A19]">
                      <span>{activeBuild.stack}</span>
                      {activeBuild.url && (
                        <a
                          href={activeBuild.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-sans font-bold text-[#2A1C15] hover:underline shrink-0"
                        >
                          Open
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
