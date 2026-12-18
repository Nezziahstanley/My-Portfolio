import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useExperience } from '../hooks/useContent';
import type { Experience as ExperienceItem } from '../types';

function RightArrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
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

function isCurrent(end: string | null): boolean {
  return !end || end.toLowerCase() === 'present';
}

/* ============================================================
   FALLBACK — used when Supabase has no rows yet
============================================================ */

const FALLBACK: ExperienceItem[] = [
  {
    id: 'exp-stc',
    role: 'Founder & Web Developer',
    organization: 'Stanley Tech Connect (STC)',
    start_date: 'October 2025',
    end_date: null,
    description: 'Independent technology initiative focused on digital solutions and technology services.',
    bullets: [
      'Founded an independent technology initiative focused on digital solutions and technology services.',
      'Design and develop responsive websites and web applications.',
      'Work on frontend and backend integration, databases and deployment.',
      'Provide website development, IT support and digital technology services.',
      'Explore technology training and practical digital solutions.'
    ]
  },
  {
    id: 'exp-freelance',
    role: 'Freelance Web Application Developer',
    organization: 'Independent Projects',
    start_date: '2026',
    end_date: null,
    description: 'Freelance web application development for individual student clients across different domains.',
    bullets: [
      'Developed and tested approximately 15 student-related software projects.',
      'Built web applications with frontend interfaces, backend functionality and database integration.',
      'Used HTML, CSS, JavaScript, PHP and MySQL across projects.',
      'Tested and demonstrated applications locally using XAMPP.'
    ]
  },
  {
    id: 'exp-pacific',
    role: 'Web Developer',
    organization: 'Pacific Computer and Management College',
    start_date: '2024',
    end_date: '2025',
    description: '',
    bullets: [
      'Worked on web development-related activities.',
      'Applied website design and development skills.',
      'Gained practical exposure to computer and technology operations.'
    ]
  },
  {
    id: 'exp-tf03',
    role: 'Manager / Computer Operator',
    organization: 'TF-03 Gora Business Center',
    start_date: '2022',
    end_date: null,
    description: '',
    bullets: [
      'Supported business-centre operations.',
      'Handled computer operations and customer services.',
      'Assisted with document processing and related digital services.'
    ]
  },
  {
    id: 'exp-emab',
    role: 'Computer Operator',
    organization: 'Emab Plaza',
    start_date: '2022',
    end_date: null,
    description: '',
    bullets: [
      'Handled computer-related operations and customer requests.',
      'Assisted with digital services and general computer tasks.'
    ]
  },
  {
    id: 'exp-legend',
    role: 'Manager / Computer Operator',
    organization: 'Legend Computers and Schools Accessories',
    start_date: '2021',
    end_date: null,
    description: '',
    bullets: [
      'Managed daily computer business operations.',
      'Assisted customers with computer-related services.',
      'Handled computer operations and document-related tasks.',
      'Supported the management of computer and school accessory services.'
    ]
  },
  {
    id: 'exp-it',
    role: 'Industrial Training (IT)',
    organization: 'Federal Polytechnic Ugep',
    start_date: '1 year',
    end_date: null,
    description: 'Industrial Training connected to Computer Science education.',
    bullets: [
      'Completed Industrial Training connected to Computer Science education.',
      'Gained practical exposure to IT and computer-related activities.'
    ]
  }
];

const SELECTED_PROJECTS = [
  { name: 'SmartAcademic', description: 'Academic technology platform' },
  { name: 'FPU School Systems', description: 'School management platform' },
  { name: 'Stanley Tech Connect', description: 'Independent technology initiative' },
  { name: 'SkillTrace', description: 'Proposed skills evidence and digital credentials platform' }
];

const TRAINING = [
  {
    institution: 'Express Tech Academy',
    title: 'Virtual Assistant Training',
    detail: 'Six-week programme — graduated September 5, 2026'
  },
  {
    institution: 'BRIHCON',
    title: 'Basic Data Analytics Training',
    detail: ''
  },
  {
    institution: 'Merited Favour Cyber Cafe',
    title: 'Computer Training',
    detail: ''
  },
  {
    institution: 'Express Tech Academy',
    title: 'Virtual Assistant Scholarship Class',
    detail: ''
  }
];

/* ============================================================
   PAGE
============================================================ */

export function Experience() {
  useDocumentMeta(
    'Experience',
    'Professional experience of Vincent Stanley Azubuike — Stanley Tech Connect, freelance web development, IT operations and industrial training.'
  );

  const { data, loading } = useExperience();
  const items: ExperienceItem[] =
    !loading && data.length > 0 ? data : FALLBACK;

  return (
    <div className="overflow-hidden bg-[#F6F8FC]">
      {/* ==================== HERO ==================== */}
      <section className="relative isolate overflow-hidden bg-[#0B1220] text-white">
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
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div className="max-w-3xl">
              <Eyebrow light>Professional Experience</Eyebrow>
              <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]">
                Where I've
                <span className="mt-1 block bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#60A5FA] bg-clip-text text-transparent">
                  worked and built.
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                From computer operations and client-facing roles to building an independent technology initiative — a record of the work I've done so far.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-white">{items.length}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Experience entries
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-[#00D2FF]">15</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Freelance apps
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-white">STC</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Founded
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#00D2FF] to-transparent opacity-70" />
      </section>

      {/* ==================== TIMELINE ==================== */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mb-12 max-w-2xl">
          <Eyebrow>Timeline</Eyebrow>
          <h2 className="font-display text-3xl font-black tracking-tight text-[#0B1220] sm:text-4xl">
            Roles & responsibilities
          </h2>
        </div>

        {loading ? (
          <Skeleton />
        ) : (
          <ol className="relative">
            <span
              aria-hidden="true"
              className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-[#00D2FF]/40 via-slate-200 to-transparent"
            />
            {items.map((item, index) => (
              <ExperienceRow key={item.id} item={item} index={index} total={items.length} />
            ))}
          </ol>
        )}

        <p className="mt-12 max-w-3xl border-t border-slate-200 pt-6 text-xs leading-7 text-slate-500">
          Freelance web application projects were locally tested and demonstrated using XAMPP and were not publicly hosted. Stanley Tech Connect is a founder-led, independent technology initiative — not a registered limited liability company. Exact dates for some past roles were not recorded.
        </p>
      </section>

      {/* ==================== SELECTED PROJECTS ==================== */}
      <section className="border-y border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <Eyebrow>Independent & Freelance Work</Eyebrow>
              <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-4xl">
                Selected independent projects
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-500">
              A subset of the independent and freelance applications I've designed, built and tested. Full portfolio is on the Projects page.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {SELECTED_PROJECTS.map((p, i) => (
              <Link
                key={p.name}
                to="/projects"
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F9FBFE] p-6 transition hover:-translate-y-1 hover:border-[#00D2FF]/50 hover:bg-white hover:shadow-xl hover:shadow-[#0B1220]/5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#00A9D6]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <ArrowIcon className="h-4 w-4 text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00A9D6]" />
                </div>
                <h3 className="font-display mt-4 text-lg font-black text-[#0B1220] transition group-hover:text-[#00A9D6]">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-500">{p.description}</p>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00D2FF] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TRAINING ==================== */}
      <section className="bg-[#F6F8FC] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <Eyebrow>Training & Development</Eyebrow>
              <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-4xl">
                Professional training
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-500">
              These are training experiences, not employment positions.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {TRAINING.map((t) => (
              <div
                key={`${t.institution}-${t.title}`}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#00D2FF]/50 hover:shadow-md"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  {t.institution}
                </p>
                <h3 className="font-display mt-2 text-lg font-black text-[#0B1220]">
                  {t.title}
                </h3>
                {t.detail && (
                  <p className="mt-1.5 text-sm text-slate-500">{t.detail}</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Additional professional capabilities
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                'Virtual assistance',
                'Administrative support',
                'Data entry',
                'Online research',
                'Document preparation',
                'Email management',
                'Canva',
                'CorelDRAW',
                'Microsoft Publisher',
                'Customer service',
                'Computer operations'
              ].map((c) => (
                <span
                  key={c}
                  className="rounded-lg border border-slate-200 bg-[#F9FBFE] px-3 py-1.5 text-xs font-semibold text-slate-600"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="border-t border-slate-200 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Next Steps</Eyebrow>
          <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-4xl">
            Want to work together?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
            Whether it's a web application, a website or ongoing technical support, I'd be glad to hear about what you're trying to solve.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#00A9D6]"
            >
              Start a conversation
              <RightArrow className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:border-[#00D2FF] hover:text-[#00A9D6]"
            >
              See the projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== ROW ==================== */

function ExperienceRow({
  item,
  index,
  total
}: {
  item: ExperienceItem;
  index: number;
  total: number;
}) {
  const current = isCurrent(item.end_date);
  const isFounder = item.organization.includes('Stanley Tech Connect');
  const isTraining = item.role.toLowerCase().includes('industrial training');

  return (
    <li className="relative pb-10 pl-12 last:pb-0">
      <span
        aria-hidden="true"
        className={`absolute left-[10px] top-2 flex h-4 w-4 items-center justify-center rounded-full ring-4 ${
          current ? 'bg-[#00D2FF] ring-[#00D2FF]/15' : 'bg-white ring-slate-200'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            current ? 'bg-white' : 'bg-slate-300'
          }`}
        />
      </span>

      <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00D2FF]/50 hover:shadow-xl hover:shadow-slate-900/5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              {current && !isTraining && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A5EEFB] bg-[#E6FAFE] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0092BC]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00A9D6]" />
                  Current
                </span>
              )}
              {isFounder && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A5EEFB] bg-[#E6FAFE] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0092BC]">
                  Founder
                </span>
              )}
              {isTraining && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Training
                </span>
              )}
            </div>

            <h3 className="font-display mt-2 text-xl font-black tracking-tight text-[#0B1220] sm:text-2xl">
              {item.role}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#00A9D6]">
              {item.organization}
            </p>
          </div>

          <span className="shrink-0 rounded-lg border border-slate-200 bg-[#F9FBFE] px-3 py-1.5 text-xs font-bold text-slate-600">
            {item.end_date ? `${item.start_date} – ${item.end_date}` : `${item.start_date} – Present`}
          </span>
        </div>

        {item.description && (
          <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
        )}

        {item.bullets && item.bullets.length > 0 && (
          <ul className="mt-4 space-y-2.5">
            {item.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3 text-sm leading-7 text-slate-600">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D2FF]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00D2FF] transition-all duration-300 group-hover:w-full" />
      </article>
    </li>
  );
}

function Skeleton() {
  return (
    <div className="space-y-6">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="ml-12 h-40 animate-pulse rounded-2xl border border-slate-200 bg-white"
        />
      ))}
    </div>
  );
}