import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { Service } from '../types';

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

function ArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function CodeIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m8 6-6 6 6 6" />
      <path d="m16 6 6 6-6 6" />
      <path d="m14 4-4 16" />
    </svg>
  );
}

function DatabaseIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
    </svg>
  );
}

function ClipboardIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M9 12h6" />
      <path d="M9 16h6" />
    </svg>
  );
}

function PaletteIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20c1.66 0 3-1.34 3-3v-1a2 2 0 0 1 2-2h1a4 4 0 0 0 4-4c0-5.52-4.48-10-10-10Z" />
      <circle cx="7.5" cy="10.5" r="1" />
      <circle cx="11" cy="7.5" r="1" />
      <circle cx="16" cy="10.5" r="1" />
    </svg>
  );
}

function GraduationCapIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
    </svg>
  );
}

function LightbulbIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z" />
    </svg>
  );
}

function WrenchIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.7-2.7 2.3-2.3Z" />
    </svg>
  );
}

function AwardRibbonIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="8" r="5" />
      <path d="m8.5 12.5-1 7.5 4.5-2.5 4.5 2.5-1-7.5" />
    </svg>
  );
}

function ChartIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 3v18h18" />
      <path d="m7 14 4-4 3 3 5-6" />
    </svg>
  );
}

function BriefcaseIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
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

/* ============================================================
   SERVICE CATALOG
============================================================ */

const SERVICES: Service[] = [
  {
    id: 'sv1',
    title: 'Web Development',
    description:
      'Responsive websites and web applications built for real-world use — from business sites to database-driven platforms.',
    features: [
      'Responsive website development',
      'Business & portfolio websites',
      'Landing pages',
      'Web application development',
      'Website maintenance',
      'Maintenance and repairs'
    ]
  },
  {
    id: 'sv2',
    title: 'Software and Database Development',
    description:
      'Database-driven applications and backend work — designed, built and tested end to end.',
    features: [
      'Database-driven applications',
      'PHP and MySQL applications',
      'API integration',
      'Database design and management',
      'Application troubleshooting'
    ]
  },
  {
    id: 'sv3',
    title: 'Virtual Assistance',
    description:
      'Reliable digital and administrative support for businesses and individuals — remote, organised and detail-oriented.',
    features: [
      'Administrative support',
      'Data entry',
      'Internet research',
      'Document preparation',
      'Email support',
      'Customer service'
    ]
  },
  {
    id: 'sv4',
    title: 'Virtual Assistant Training',
    description:
      'Structured training for aspiring virtual assistants — covering admin tasks, research, tools and client communication.',
    features: [
      'Foundations of virtual assistance',
      'Administrative workflows',
      'Research & documentation',
      'Tools & productivity apps',
      'Client communication',
      'Practical exercises'
    ]
  },
  {
    id: 'sv5',
    title: 'Graphics Design',
    description:
      'Engaging visual designs for promotion and communication — clear, on-brand and ready to publish.',
    features: [
      'Business flyers',
      'Promotional graphics',
      'Social media designs',
      'Posters',
      'Basic branding materials'
    ]
  },
  {
    id: 'sv6',
    title: 'Computer Training',
    description:
      'Practical computer training for students, beginners and professionals — from fundamentals to Microsoft Office and Google Workspace.',
    features: [
      'Computer fundamentals',
      'Microsoft Office',
      'Google Workspace',
      'Internet & email use',
      'Digital productivity',
      'One-on-one or small group'
    ]
  },
  {
    id: 'sv7',
    title: 'IT Consulting',
    description:
      'Guidance on tools, websites, software choices and digital workflows — practical advice without the jargon.',
    features: [
      'Technology planning',
      'Software recommendation',
      'Website & tool audit',
      'Workflow automation advice',
      'Adoption guidance'
    ]
  },
  {
    id: 'sv8',
    title: 'Student Project Support',
    description:
      'Support for students building academic software and web projects — from ideation to local demonstration with XAMPP.',
    features: [
      'Project scoping & topic guidance',
      'Web application development',
      'Database design',
      'Local testing with XAMPP',
      'Documentation support',
      'Demonstration preparation'
    ]
  },
  {
    id: 'sv9',
    title: 'Certificate Design & Issuance',
    description:
      'Design and preparation of professional certificates for schools, events, workshops and recognitions.',
    features: [
      'Custom certificate templates',
      'Bulk generation',
      'Print-ready output',
      'Digital formats (PDF, PNG)',
      'Brand-aligned styling'
    ]
  },
  {
    id: 'sv10',
    title: 'Data Analysis Training',
    description:
      'Introductory data analysis training focused on spreadsheets, basic reporting and practical interpretation.',
    features: [
      'Spreadsheet fundamentals',
      'Data cleaning basics',
      'Basic formulas & functions',
      'Simple reporting',
      'Insights & interpretation',
      'Real-world exercises'
    ]
  },
  {
    id: 'sv11',
    title: 'SIWES / IT Placement',
    description:
      'Support for students seeking SIWES / Industrial Training placements — guidance, documentation and practical exposure.',
    features: [
      'Placement guidance',
      'Application support',
      'Documentation assistance',
      'Practical IT exposure',
      'Supervision coordination',
      'Completion guidance'
    ]
  }
];

const SERVICE_ICONS = [
  CodeIcon,
  DatabaseIcon,
  ClipboardIcon,
  GraduationCapIcon,
  PaletteIcon,
  LightbulbIcon,
  WrenchIcon,
  AwardRibbonIcon,
  ChartIcon,
  BriefcaseIcon
];

const SERVICE_TONE = [
  'from-[#00D2FF]/15 to-[#2563EB]/10',
  'from-[#2563EB]/15 to-[#60A5FA]/10',
  'from-cyan-400/15 to-blue-500/10',
  'from-[#0092BC]/15 to-[#2563EB]/10'
];

/* ============================================================
   PROCESS
============================================================ */

const PROCESS = [
  {
    number: '01',
    title: 'Discuss',
    detail: 'We talk through what you need, the scope and what success looks like.'
  },
  {
    number: '02',
    title: 'Plan',
    detail: 'Agree on the approach, tools and timeline before any code is written.'
  },
  {
    number: '03',
    title: 'Build',
    detail: 'Design and development — with regular check-ins and clear progress.'
  },
  {
    number: '04',
    title: 'Deliver',
    detail: 'Test, hand over and support after launch as agreed.'
  }
];

/* ============================================================
   PAGE
============================================================ */

export function Services() {
  useDocumentMeta(
    'Services',
    'Web development, software and database development, virtual assistance, computer training, IT consulting, graphics design and student project support by Vincent Stanley Azubuike.'
  );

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
              <Eyebrow light>Services</Eyebrow>
              <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]">
                What I can
                <span className="mt-1 block bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#60A5FA] bg-clip-text text-transparent">
                  help you build.
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Web development, database-backed applications, training, virtual assistance and graphics design — practical services for individuals, students and businesses.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-white">
                  {SERVICES.length}
                </p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Core services
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-[#00D2FF]">4</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Step process
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-white">Custom</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Per project
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#00D2FF] to-transparent opacity-70" />
      </section>

      {/* ==================== SERVICES GRID ==================== */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>What I Offer</Eyebrow>
            <h2 className="font-display text-3xl font-black tracking-tight text-[#0B1220] sm:text-4xl">
              Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-500">
            Practical services across development, training, support and design — each delivered with clear scope and direct communication.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <p className="mt-12 max-w-3xl border-t border-slate-200 pt-6 text-xs leading-7 text-slate-500">
          Every project is different — pricing is agreed per project. Reach out via the contact form to discuss your scope and receive a quote.
        </p>
      </section>

      {/* ==================== PROCESS ==================== */}
      <section className="border-y border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>How It Works</Eyebrow>
              <h2 className="font-display text-3xl font-black tracking-tight text-[#0B1220] sm:text-4xl">
                From idea to delivery
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-500">
              A simple, honest process — no surprise scope changes, no hidden fees.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step) => (
              <div
                key={step.number}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F9FBFE] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00D2FF]/50 hover:bg-white hover:shadow-xl hover:shadow-[#0B1220]/5"
              >
                <span className="text-xs font-black tracking-widest text-[#00A9D6]">
                  {step.number}
                </span>
                <h3 className="font-display mt-4 text-lg font-black text-[#0B1220]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-500">{step.detail}</p>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00D2FF] transition-all duration-300 group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="bg-[#F6F8FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Request a Quote</Eyebrow>
          <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-4xl">
            Tell me what you need
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
            Every project is different — pricing is agreed per project. Share what you have in mind and I'll get back to you with a clear plan.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#00A9D6]"
            >
              Request a Quote
              <RightArrow className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:border-[#00D2FF] hover:text-[#00A9D6]"
            >
              See past work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   SUBCOMPONENTS
============================================================ */

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
  const tone = SERVICE_TONE[index % SERVICE_TONE.length];

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00D2FF]/50 hover:shadow-xl hover:shadow-slate-900/5">
      <div className="flex items-start justify-between gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${tone} text-[#00A9D6]`}
        >
          <Icon />
        </div>
        <span className="text-xs font-black tracking-widest text-slate-300">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="font-display mt-6 text-xl font-black tracking-tight text-[#0B1220]">
        {service.title}
      </h3>
      <p className="mt-2 text-sm leading-7 text-slate-500">{service.description}</p>

      <ul className="mt-5 space-y-2">
        {service.features.map((f, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D2FF]" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center gap-2 border-t border-slate-100 pt-5">
        <Link
          to="/contact"
          className="group/link inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0B1220] transition hover:text-[#00A9D6]"
        >
          Request a quote
          <ArrowIcon className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </Link>
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00D2FF] transition-all duration-300 group-hover:w-full" />
    </article>
  );
}