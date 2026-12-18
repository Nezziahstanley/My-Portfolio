import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  useSettings,
  useExperience,
  useEducation,
  useCertifications,
  useAwards
} from '../hooks/useContent';

/* ============================================================
   ICONS
============================================================ */

function RightArrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function DownloadIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function PrintIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 9V2h12v7" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  );
}

function MailIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function MapPinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function GithubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12v3.14c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .78 0 1.75v20.5C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0Z" />
    </svg>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-[2px] w-8 rounded-full bg-[#00D2FF]" />
      <span
        className={`text-[11px] font-extrabold uppercase tracking-[0.24em] ${
          light ? 'text-[#00D2FF]' : 'text-[#00A9D6]'
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function SectionTitle({
  number,
  title,
  printSafe = false
}: {
  number: string;
  title: string;
  printSafe?: boolean;
}) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span
        className={`font-display text-[11px] font-black tracking-widest ${
          printSafe ? 'text-[#0092BC]' : 'text-[#00A9D6]'
        }`}
      >
        {number}
      </span>
      <span className="h-px flex-1 bg-slate-200" />
      <span
        className={`text-[11px] font-black uppercase tracking-[0.22em] ${
          printSafe ? 'text-[#0092BC]' : 'text-[#00A9D6]'
        }`}
      >
        {title}
      </span>
    </div>
  );
}

/* ============================================================
   HELPERS
============================================================ */

function formatPeriod(start: string, end: string | null): string {
  return end ? `${start} – ${end}` : `${start} – Present`;
}

const SKILL_GROUPS = [
  {
    title: 'Web Development',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'PHP', 'Node.js']
  },
  {
    title: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'Supabase']
  },
  {
    title: 'IT & Operations',
    items: ['Computer operations', 'Troubleshooting', 'Technical support', 'Deployment']
  },
  {
    title: 'Administration',
    items: ['Data entry', 'Documentation', 'Research', 'Records management', 'Customer service']
  },
  {
    title: 'Graphics',
    items: ['Canva', 'CorelDRAW', 'Microsoft Publisher', 'Visual communication']
  }
];

/* ============================================================
   PAGE
============================================================ */

export function CV() {
  useDocumentMeta(
    'CV',
    'Curriculum Vitae of Vincent Stanley Azubuike — web developer, virtual assistant and graphics designer.'
  );

  const { settings } = useSettings();
  const { data: experiences } = useExperience();
  const { data: education } = useEducation();
  const { data: certs } = useCertifications();
  const { data: awards } = useAwards();

  const hasPdf = Boolean(settings.cv_url);

  return (
    <div className="overflow-hidden bg-[#F6F8FC] print:bg-white">
      {/* ==================== HERO ==================== */}
      <section className="relative isolate overflow-hidden bg-[#0B1220] text-white print:hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(0,210,255,0.12),transparent_30%),radial-gradient(circle_at_15%_85%,rgba(37,99,235,0.15),transparent_35%)]" />
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)',
              backgroundSize: '60px 60px'
            }}
          />
          <div aria-hidden="true" className="absolute -right-48 top-10 h-[550px] w-[550px] rounded-full border border-[#00D2FF]/10" />
          <div aria-hidden="true" className="absolute -right-28 top-28 h-[400px] w-[400px] rounded-full border border-[#00D2FF]/10" />
        </div>

        <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-20 sm:px-8 lg:px-12 lg:pt-28 lg:pb-24">
          <div className="max-w-3xl">
            <Eyebrow light>Curriculum Vitae</Eyebrow>
            <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]">
              My full
              <span className="mt-1 block bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#60A5FA] bg-clip-text text-transparent">
                professional profile.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              Review the full CV online or save a PDF copy. All facts below reflect my real experience, education and recognitions.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {hasPdf ? (
                <a
                  href={settings.cv_url ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#00D2FF] px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:bg-white"
                >
                  <DownloadIcon />
                  Download PDF CV
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#00D2FF] px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:bg-white"
                >
                  <PrintIcon />
                  Save as PDF
                </button>
              )}
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#00D2FF]/50 hover:bg-[#00D2FF]/10"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#00D2FF] to-transparent opacity-70" />
      </section>

      {/* ==================== CV BODY ==================== */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20 print:p-0">
        <article className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm print:rounded-none print:border-0 print:shadow-none">
          {/* CV Header */}
          <header className="relative border-b border-slate-200 bg-[#0B1220] p-8 text-white sm:p-10 lg:p-12 print:bg-white print:text-[#0B1220]">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-5">
                <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#00D2FF]/30 bg-[#00D2FF]/10 text-2xl font-black text-[#00D2FF] sm:flex print:border-slate-300 print:bg-[#F6F8FC] print:text-[#0092BC]">
                  VA
                </div>
                <div>
                  <h2 className="font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                    Vincent Stanley Azubuike
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-[#00D2FF] print:text-[#0092BC]">
                    Web Developer · Virtual Assistant · Graphics Designer
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300 print:text-slate-700">
                    <a
                      href={`mailto:${settings.email}`}
                      className="inline-flex items-center gap-2 transition hover:text-[#00D2FF]"
                    >
                      <MailIcon className="h-4 w-4" />
                      {settings.email}
                    </a>
                    {settings.location && (
                      <span className="inline-flex items-center gap-2">
                        <MapPinIcon className="h-4 w-4" />
                        {settings.location}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3 sm:flex-col sm:items-end">
                <a
                  href={settings.linkedin_url ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-slate-200 transition hover:border-[#00D2FF]/40 hover:text-[#00D2FF] print:border-slate-300 print:bg-white print:text-slate-700"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={settings.github_url ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-slate-200 transition hover:border-[#00D2FF]/40 hover:text-[#00D2FF] print:border-slate-300 print:bg-white print:text-slate-700"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </div>
            </div>
          </header>

          {/* CV Body */}
          <div className="grid gap-10 p-8 sm:p-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14 lg:p-12">
            {/* LEFT COLUMN */}
            <div className="space-y-10">
              {/* Profile */}
              <section>
                <SectionTitle number="01" title="Profile" printSafe />
                <p className="text-sm leading-7 text-slate-700">
                  {settings.intro}
                </p>
              </section>

              {/* Experience */}
              <section>
                <SectionTitle number="02" title="Experience" printSafe />
                {experiences.length === 0 ? (
                  <p className="text-sm text-slate-500">Experience details available on request.</p>
                ) : (
                  <ul className="mt-4 space-y-6">
                    {experiences.map((e) => (
                      <li key={e.id} className="border-l-2 border-[#00D2FF]/30 pl-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-black text-[#0B1220]">{e.role}</p>
                          <span className="text-xs font-semibold text-slate-500">
                            {formatPeriod(e.start_date, e.end_date)}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#00A9D6]">
                          {e.organization}
                        </p>
                        {e.description && (
                          <p className="mt-1.5 text-sm leading-7 text-slate-600">
                            {e.description}
                          </p>
                        )}
                        {e.bullets && e.bullets.length > 0 && (
                          <ul className="mt-2 space-y-1.5">
                            {e.bullets.map((b, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-sm leading-6 text-slate-600"
                              >
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#00D2FF]" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {/* Education */}
              <section>
                <SectionTitle number="03" title="Education" printSafe />
                {education.length === 0 ? (
                  <p className="text-sm text-slate-500">Education details available on request.</p>
                ) : (
                  <ul className="mt-4 space-y-4">
                    {education.map((e) => (
                      <li key={e.id} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-black text-[#0B1220]">
                            {e.qualification}
                          </p>
                          <span className="text-xs font-semibold text-slate-500">
                            {e.period}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600">{e.institution}</p>
                        {e.details && (
                          <p className="mt-1.5 inline-flex items-center rounded-md border border-[#A5EEFB] bg-[#E6FAFE] px-2 py-0.5 text-xs font-bold text-[#0092BC]">
                            {e.details}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-10">
              {/* Core Skills */}
              <section>
                <SectionTitle number="04" title="Core Skills" printSafe />
                <div className="mt-4 space-y-5">
                  {SKILL_GROUPS.map((group, i) => (
                    <div
                      key={group.title}
                      className={i !== SKILL_GROUPS.length - 1 ? 'border-b border-slate-100 pb-4' : ''}
                    >
                      <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
                        {group.title}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-slate-200 bg-[#F9FBFE] px-2.5 py-1 text-xs font-semibold text-slate-700"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Certifications */}
              <section>
                <SectionTitle number="05" title="Certifications" printSafe />
                {certs.length === 0 ? (
                  <p className="text-sm text-slate-500">Certifications available on request.</p>
                ) : (
                  <ul className="mt-4 space-y-3 text-sm">
                    {certs.map((c) => (
                      <li
                        key={c.id}
                        className="border-l-2 border-[#00D2FF]/30 pl-3"
                      >
                        <p className="font-semibold text-[#0B1220]">{c.title}</p>
                        <p className="text-xs text-slate-500">
                          {c.issuer}
                          {c.issued_date ? ` · ${c.issued_date}` : ''}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {/* Awards */}
              <section>
                <SectionTitle number="06" title="Awards" printSafe />
                {awards.length === 0 ? (
                  <p className="text-sm text-slate-500">Awards available on request.</p>
                ) : (
                  <ul className="mt-4 space-y-3 text-sm">
                    {awards.map((a) => (
                      <li
                        key={a.id}
                        className="border-l-2 border-[#00D2FF]/30 pl-3"
                      >
                        <p className="font-semibold text-[#0B1220]">{a.title}</p>
                        <p className="text-xs text-slate-500">
                          {a.awarded_date}
                          {a.description ? ` · ${a.description}` : ''}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </div>

          {/* CV Footer */}
          <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-[#F9FBFE] px-8 py-5 text-xs text-slate-500 sm:px-10 lg:px-12 print:bg-white">
            <p>
              <span className="font-semibold text-[#0B1220]">Vincent Stanley Azubuike</span>
              {' · '}
              Cross River State, Nigeria
            </p>
            <p>© {new Date().getFullYear()} · All rights reserved</p>
          </footer>
        </article>

        {/* Bottom actions */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 print:hidden">
          {hasPdf ? (
            <a
              href={settings.cv_url ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#00A9D6]"
            >
              <DownloadIcon />
              Download PDF CV
            </a>
          ) : (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#00A9D6]"
            >
              <PrintIcon />
              Save as PDF
            </button>
          )}
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:border-[#00D2FF] hover:text-[#00A9D6]"
          >
            Get in touch
            <RightArrow />
          </Link>
        </div>
      </section>
    </div>
  );
}