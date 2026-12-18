import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { RESUME } from '../data/resumeData';

// Two A4 pages at 96dpi (794 × 1123 px). Shared by the on-site modal and the PDF export.
export const PAGE_W = 794;
export const PAGE_H = 1123;

const INK = '#2A1C15';
const GOLD = '#E9AA1B';
const CREAM = '#F6EEDF';
const RUST = '#8A5A19';

function Page({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`resume-page relative overflow-hidden bg-[#FBF6EA] text-[#2A1C15] ${className}`}
      style={{ width: PAGE_W, height: PAGE_H }}
    >
      {children}
    </div>
  );
}

function SectionTitle({ index, children, light = false }: { index: string; children: ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 mb-3.5">
      <span
        className="font-mono text-[9.5px] font-semibold tracking-widest"
        style={{ color: light ? GOLD : RUST }}
      >
        {index}
      </span>
      <h3
        className="font-display font-extrabold text-[15px] uppercase tracking-[0.08em] leading-none"
        style={{ color: light ? CREAM : INK }}
      >
        {children}
      </h3>
      <span className="flex-1 h-px" style={{ background: light ? `${CREAM}33` : `${INK}26` }} />
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-[5px]">
      {items.map((item) => (
        <li key={item} className="relative pl-4 text-[11px] leading-[1.5] text-[#2A1C15]/85">
          <span className="absolute left-0 top-[6px] w-[6px] h-[6px] rounded-[1.5px]" style={{ background: GOLD }} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function StackTags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1">
      {items.map((s) => (
        <span
          key={s}
          className="px-1.5 py-[1px] rounded-[4px] text-[9.5px] font-mono font-medium"
          style={{ background: `${GOLD}38`, color: INK }}
        >
          {s}
        </span>
      ))}
    </div>
  );
}

function shortUrl(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export function ResumeSheet() {
  const r = RESUME;
  const contactItems = [
    { Icon: Mail, label: r.contact.email, href: `mailto:${r.contact.email}` },
    { Icon: Phone, label: r.contact.phone, href: `tel:${r.contact.phone.replace(/\s+/g, '')}` },
    { Icon: Linkedin, label: r.contact.linkedinLabel, href: r.contact.linkedin },
    { Icon: MapPin, label: r.contact.location },
  ];

  return (
    <div className="resume-sheet flex flex-col items-center gap-8 print:gap-0 font-sans">
      {/* ───────────── PAGE 1 ───────────── */}
      <Page className="flex flex-col">
        {/* Header */}
        <header className="relative h-[268px] shrink-0 px-11 pt-10" style={{ background: GOLD }}>
          {/* Decorative rings */}
          <div
            className="absolute -right-24 -top-28 w-[360px] h-[360px] rounded-full border-[1.5px]"
            style={{ borderColor: `${INK}22` }}
          />
          <div
            className="absolute -right-10 -top-14 w-[240px] h-[240px] rounded-full border-[1.5px]"
            style={{ borderColor: `${INK}1a` }}
          />

          <div className="relative flex items-start gap-7">
            <div className="relative shrink-0">
              <div
                className="w-[150px] h-[150px] rounded-full overflow-hidden border-[3px]"
                style={{ borderColor: INK, boxShadow: `6px 6px 0 ${INK}` }}
              >
                <img src={r.photo} alt={r.name} className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="pt-3 min-w-0">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em]" style={{ color: `${INK}b3` }}>
                Résumé · {new Date().getFullYear()}
              </p>
              <h1 className="mt-2 font-display font-extrabold text-[46px] leading-[0.95] tracking-tight" style={{ color: INK }}>
                Polishetty
                <br />
                Phani Sri
              </h1>
              <div className="mt-3.5 flex items-center gap-2.5">
                <span
                  className="px-3 py-1 rounded-full text-[11.5px] font-semibold"
                  style={{ background: INK, color: CREAM }}
                >
                  {r.title}
                </span>
                <span className="text-[17px] leading-none" style={{ fontFamily: 'var(--font-script)', color: INK }}>
                  {r.focus}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Contact + stats band */}
        <div className="shrink-0 px-11 py-3.5 flex items-center justify-between gap-4" style={{ background: INK, color: CREAM }}>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
            {contactItems.map(({ Icon, label, href }) => {
              const content = (
                <>
                  <Icon className="w-3 h-3 shrink-0" style={{ color: GOLD }} />
                  <span className="truncate">{label}</span>
                </>
              );
              return href ? (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[10.5px] min-w-0 hover:underline">
                  {content}
                </a>
              ) : (
                <span key={label} className="flex items-center gap-2 text-[10.5px] min-w-0">
                  {content}
                </span>
              );
            })}
          </div>
          <div className="flex gap-5 shrink-0">
            {r.highlights.map((h) => (
              <div key={h.label} className="text-right">
                <div className="font-display font-extrabold text-[22px] leading-none" style={{ color: GOLD }}>
                  {h.value}
                </div>
                <div className="mt-1 font-mono text-[8px] uppercase tracking-widest" style={{ color: `${CREAM}b3` }}>
                  {h.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-[minmax(0,1fr)_236px] flex-1 min-h-0">
          {/* Main column */}
          <div className="px-11 pt-8 pb-8">
            <section>
              <SectionTitle index="01">Profile</SectionTitle>
              <p className="text-[11.5px] leading-[1.62] text-[#2A1C15]/85">{r.summary}</p>
            </section>

            <section className="mt-7">
              <SectionTitle index="02">Experience</SectionTitle>
              {r.experience.map((exp) => (
                <div key={exp.company}>
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-display font-bold text-[15px] leading-tight">{exp.role}</h4>
                    <span className="font-mono text-[9.5px] font-semibold whitespace-nowrap" style={{ color: RUST }}>
                      {exp.period}
                    </span>
                  </div>
                  <div className="mt-0.5 mb-3 flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: RUST }}>
                    <a href={exp.companyUrl} target="_blank" rel="noreferrer" className="underline decoration-[#E9AA1B] decoration-2 underline-offset-2">
                      {exp.company}
                    </a>
                    <span>· {exp.location}</span>
                  </div>
                  <Bullets items={exp.bullets} />
                </div>
              ))}
            </section>

            <section className="mt-7">
              <SectionTitle index="03">Education</SectionTitle>
              <ol className="relative border-l-[1.5px] ml-1 space-y-3.5" style={{ borderColor: `${INK}26` }}>
                {r.education.map((ed, i) => (
                  <li key={ed.school} className="relative pl-5">
                    <span
                      className="absolute -left-[6px] top-[3px] w-[10px] h-[10px] rounded-full border-[1.5px]"
                      style={{ borderColor: INK, background: i === 0 ? GOLD : '#FBF6EA' }}
                    />
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-display font-bold text-[12.5px]">{ed.school}</span>
                      <span className="font-mono text-[9.5px] whitespace-nowrap" style={{ color: RUST }}>
                        {ed.date}
                      </span>
                    </div>
                    <div className="text-[10.5px] text-[#2A1C15]/75">
                      {ed.detail} · {ed.place} · <span className="font-semibold text-[#2A1C15]">{ed.score}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-7 grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-5">
              <div>
                <SectionTitle index="05">Certification</SectionTitle>
                {r.certifications.map((c) => (
                  <div key={c} className="flex items-start gap-2.5">
                    <span
                      className="mt-0.5 w-6 h-6 rounded-md flex items-center justify-center shrink-0 font-display font-extrabold text-[10px]"
                      style={{ background: GOLD, color: INK }}
                    >
                      AI
                    </span>
                    <span className="font-display font-bold text-[12px] leading-snug">{c}</span>
                  </div>
                ))}
              </div>
              <div>
                <SectionTitle index="06">Languages</SectionTitle>
                <div className="flex flex-wrap gap-1.5">
                  {r.languages.map((l) => (
                    <span
                      key={l}
                      className="px-2.5 py-[3px] rounded-full text-[11px] font-semibold"
                      style={{ background: INK, color: CREAM }}
                    >
                      {l}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Side column: skills */}
          <aside className="px-6 pt-8 pb-8" style={{ background: '#F1E5CD' }}>
            <SectionTitle index="04">Skills</SectionTitle>
            <div className="space-y-3.5">
              {r.skills.map((group) => (
                <div key={group.group}>
                  <div className="font-mono text-[9px] font-semibold uppercase tracking-widest mb-1.5" style={{ color: RUST }}>
                    {group.group}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-[7px] py-[2px] rounded-full border text-[9.5px] font-medium bg-[#FBF6EA]"
                        style={{ borderColor: `${INK}24` }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </Page>

      {/* ───────────── PAGE 2 ───────────── */}
      <Page>
        {/* Slim running header */}
        <div className="h-[58px] px-11 flex items-center justify-between" style={{ background: INK, color: CREAM }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden border-2" style={{ borderColor: GOLD }}>
              <img src={r.photo} alt="" className="w-full h-full object-cover" />
            </div>
            <span className="font-display font-bold text-[14px]">{r.name}</span>
            <span className="text-[11px]" style={{ color: `${CREAM}99` }}>
              {r.title} · {r.focus}
            </span>
          </div>
          <span className="font-mono text-[9px] tracking-widest" style={{ color: GOLD }}>
            02 / 02
          </span>
        </div>

        <div className="px-11 pt-7">
          <SectionTitle index="07">Professional Projects — IM Solutions</SectionTitle>

          <div className="space-y-3">
            {r.projects.map((p, i) => (
              <article
                key={p.name}
                className="rounded-[14px] border-[1.5px] px-4 py-3.5"
                style={
                  i === 0
                    ? { borderColor: INK, background: '#FFFDF7', boxShadow: `4px 4px 0 ${INK}` }
                    : { borderColor: `${INK}22` }
                }
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      {i === 0 && (
                        <span
                          className="px-1.5 py-[1px] rounded-[4px] font-mono text-[8.5px] font-semibold uppercase tracking-widest"
                          style={{ background: INK, color: GOLD }}
                        >
                          Flagship
                        </span>
                      )}
                      <h4 className="font-display font-bold text-[14.5px] leading-tight">{p.name}</h4>
                    </div>
                    <div className="mt-0.5 text-[10.5px] italic" style={{ color: RUST }}>
                      {p.kind}
                    </div>
                  </div>
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 font-mono text-[9px] font-semibold whitespace-nowrap underline decoration-[#E9AA1B] decoration-2 underline-offset-2"
                    >
                      {shortUrl(p.url)}
                      <ArrowUpRight className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
                <div className="mt-2 mb-2.5">
                  <StackTags items={p.stack} />
                </div>
                <Bullets items={p.bullets} />
              </article>
            ))}
          </div>

          <section className="mt-6">
            <SectionTitle index="08">Selected Client Projects</SectionTitle>
            <div className="grid grid-cols-2 gap-3">
              {r.clientProjects.map((c) => (
                <a
                  key={c.name}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-[12px] px-3.5 py-3"
                  style={{ background: '#F1E5CD' }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display font-bold text-[13px]">{c.name}</span>
                    <span className="inline-flex items-center gap-0.5 font-mono text-[8.5px] text-[#2A1C15]/60 whitespace-nowrap">
                      {shortUrl(c.url)}
                      <ArrowUpRight className="w-2.5 h-2.5" style={{ color: RUST }} />
                    </span>
                  </div>
                  <div className="font-mono text-[8.5px] uppercase tracking-wider mt-0.5" style={{ color: RUST }}>
                    {c.kind}
                  </div>
                  <p className="mt-1.5 text-[10.5px] leading-[1.45] text-[#2A1C15]/80">{c.text}</p>
                </a>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <SectionTitle index="09">Academic Projects</SectionTitle>
            <div className="grid grid-cols-3 gap-3">
              {r.academic.map((a) => (
                <div key={a.name} className="border-t-[2px] pt-2" style={{ borderColor: GOLD }}>
                  <div className="font-display font-bold text-[12px] leading-snug">{a.name}</div>
                  <div className="font-mono text-[8.5px] uppercase tracking-wider mt-0.5" style={{ color: RUST }}>
                    {a.kind}
                  </div>
                  <p className="mt-1 text-[10px] leading-[1.45] text-[#2A1C15]/80">{a.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer band */}
        <footer
          className="absolute left-0 right-0 bottom-0 h-[52px] px-11 flex items-center justify-between"
          style={{ background: GOLD }}
        >
          <div className="flex items-center gap-4 font-mono text-[9.5px] font-medium" style={{ color: INK }}>
            <span>{r.contact.email}</span>
            <span style={{ color: `${INK}66` }}>/</span>
            <span>{r.contact.phone}</span>
          </div>
          <div className="text-[24px] leading-none" style={{ fontFamily: 'var(--font-script)', color: INK }}>
            Phani Sri
          </div>
        </footer>
      </Page>
    </div>
  );
}
