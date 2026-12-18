import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSettings, useProjects } from '../hooks/useContent';

/* ============================================================
   ICONS
============================================================ */

function ArrowIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function RightArrow({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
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
   HOME PAGE
============================================================ */

export function Home() {
  useDocumentMeta(
    'Home',
    'Portfolio of Vincent Stanley Azubuike, a Nigerian web developer, virtual assistant and graphics designer based in Cross River State.'
  );

  const { settings } = useSettings();
  const { data: projects } = useProjects();

  const featuredProjects = projects.filter((p) => p.is_featured).slice(0, 3);

  const technologies = [
    'HTML5',
    'CSS3',
    'JavaScript',
    'TypeScript',
    'React',
    'Tailwind CSS',
    'Vite',
    'Node.js',
    'Express.js',
    'PHP',
    'MySQL',
    'PostgreSQL',
    'Supabase',
    'Workbox',
    'Playwright',
    'Postman',
    'VS Code',
    'Git & GitHub',
    'Render'
  ];

  const services = [
    {
      number: '01',
      title: 'Web Development',
      description:
        'Responsive websites, modern interfaces, web applications and practical digital solutions for individuals and businesses.',
      tags: ['React', 'JavaScript', 'PHP'],
      link: '/services'
    },
    {
      number: '02',
      title: 'Software & Database Development',
      description:
        'Database-driven applications, PHP and MySQL backends, API integration, database design and application troubleshooting.',
      tags: ['PHP', 'MySQL', 'Database'],
      link: '/services'
    },
    {
      number: '03',
      title: 'Virtual Assistance',
      description:
        'Administrative assistance, data entry, online research, document preparation and organised digital support.',
      tags: ['Administration', 'Research', 'Data Entry'],
      link: '/services'
    },
    {
      number: '04',
      title: 'Graphics & Design',
      description:
        'Creative visual materials, promotional graphics, presentations and professional designs using digital tools.',
      tags: ['Canva', 'CorelDRAW', 'Publisher'],
      link: '/graphics'
    }
  ];

  const highlights = [
    { value: '15', label: 'Freelance Web Apps' },
    { value: '3', label: 'Live Deployments' },
    { value: 'ND', label: 'Computer Science' },
    { value: 'STC', label: 'Founder' }
  ];

  const statusLabel =
    settings.availability_status === 'available'
      ? 'Available for new projects'
      : settings.availability_status === 'unavailable'
      ? 'Not currently available'
      : 'Professional portfolio';

  const statusDot =
    settings.availability_status === 'available'
      ? 'bg-emerald-400'
      : settings.availability_status === 'unavailable'
      ? 'bg-rose-400'
      : 'bg-slate-500';

  return (
    <div className="overflow-hidden bg-[#F6F8FC]">
      {/* =====================================
          HERO SECTION
      ====================================== */}
      <section className="relative isolate overflow-hidden bg-[#0B1220] text-white">
        {/* Background decoration */}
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
          <div aria-hidden="true" className="absolute -right-10 top-48 h-[250px] w-[250px] rounded-full border border-[#00D2FF]/10" />
        </div>

        <div className="mx-auto grid min-h-[690px] max-w-[1440px] items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-24">
          {/* Hero text */}
          <div className="relative z-10">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#00D2FF]/20 bg-[#00D2FF]/5 px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span
                  className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${
                    settings.availability_status === 'available'
                      ? 'bg-emerald-400'
                      : settings.availability_status === 'unavailable'
                      ? 'bg-rose-400'
                      : 'bg-[#00D2FF]'
                  }`}
                />
                <span className={`relative inline-flex h-2 w-2 rounded-full ${statusDot}`} />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-100">
                {statusLabel}
              </span>
            </div>

            {/* Small greeting avatar + name */}
            <div className="mb-5 flex items-center gap-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#00D2FF]/40 bg-[#101828]">
                {settings.profile_photo_url ? (
                  <img
                    src={settings.profile_photo_url}
                    alt="Vincent Stanley Azubuike"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs font-black text-[#00D2FF]">
                    VS
                  </div>
                )}
              </div>
              <p className="text-sm font-semibold tracking-wide text-slate-400">
                Hello, I'm
              </p>
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-[76px]">
              Vincent Stanley
              <span className="mt-2 block bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#60A5FA] bg-clip-text text-transparent">
                Azubuike.
              </span>
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm font-bold text-slate-300 sm:text-base">
              <span>{settings.headline}</span>
            </div>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              {settings.intro}
            </p>

            {/* CTA buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#00D2FF] px-6 py-4 text-sm font-extrabold text-[#0B1220] shadow-xl shadow-[#00D2FF]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                View My Projects
                <RightArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00D2FF]/50 hover:bg-[#00D2FF]/10"
              >
                Hire Me
                <ArrowIcon className="h-4 w-4 text-[#00D2FF]" />
              </Link>

              <Link
                to="/cv"
                className="inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00D2FF]/50 hover:bg-[#00D2FF]/10"
              >
                Download CV
                <ArrowIcon className="h-4 w-4 text-[#00D2FF]" />
              </Link>
            </div>

            {/* Social links */}
            <div className="mt-12 flex flex-wrap items-center gap-5">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                Connect with me
              </span>
              <a
                href={settings.github_url ?? 'https://github.com/Nezziahstanley'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-slate-300 transition hover:text-[#00D2FF]"
              >
                GitHub ↗
              </a>
              <a
                href={settings.linkedin_url ?? 'https://www.linkedin.com/in/stanley-azubuike-vincent-6348a6430/'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-slate-300 transition hover:text-[#00D2FF]"
              >
                LinkedIn ↗
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="text-sm font-semibold text-slate-300 transition hover:text-[#00D2FF]"
              >
                Email ↗
              </a>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-[470px]">
            <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-[#00D2FF]/10 via-transparent to-[#2563EB]/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#14243A] to-[#0D1728] p-5 shadow-2xl shadow-black/30 sm:p-7">
              {/* Card header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#00D2FF]">
                    Personal Portfolio
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Profile Overview</p>
                </div>

                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-400" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400" />
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                </div>
              </div>

              {/* Profile identity */}
              <div className="py-9 text-center">
                <div className="relative mx-auto flex h-36 w-36 items-center justify-center rounded-full border border-[#00D2FF]/40 bg-gradient-to-br from-[#00D2FF]/20 to-[#2563EB]/20 shadow-[0_0_60px_rgba(0,210,255,0.12)]">
                  {settings.profile_photo_url ? (
                    <img
                      src={settings.profile_photo_url}
                      alt="Vincent Stanley Azubuike"
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    <>
                      <div className="absolute inset-2 rounded-full border border-dashed border-[#00D2FF]/30" />
                      <span className="bg-gradient-to-br from-white to-[#00D2FF] bg-clip-text text-5xl font-black tracking-tighter text-transparent">
                        VS
                      </span>
                    </>
                  )}
                  <span className="absolute bottom-2 right-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[#14243A] bg-[#00D2FF] text-[#0B1220]">
                    ✓
                  </span>
                </div>

                <h2 className="mt-7 text-2xl font-extrabold text-white">
                  Vincent Stanley Azubuike
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  {settings.headline || 'Web Developer & Technology Professional'}
                </p>
              </div>

              {/* Profile capabilities */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: 'Web Development', code: '01' },
                  { name: 'IT Support', code: '02' },
                  { name: 'Virtual Assistance', code: '03' },
                  { name: 'Creative Design', code: '04' }
                ].map((item) => (
                  <div
                    key={item.code}
                    className="rounded-xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-[#00D2FF]/30 hover:bg-[#00D2FF]/5"
                  >
                    <span className="text-[10px] font-bold text-[#00D2FF]">{item.code}</span>
                    <p className="mt-2 text-xs font-bold text-slate-200">{item.name}</p>
                  </div>
                ))}
              </div>

              {/* Card footer */}
              <div className="mt-5 flex items-center justify-between rounded-xl border border-[#00D2FF]/15 bg-[#00D2FF]/5 px-4 py-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Current focus
                  </p>
                  <p className="mt-1 text-sm font-bold text-white">
                    Building SkillTrace
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00D2FF]/10 text-[#00D2FF]">
                  <span className="text-xl font-black">{'</>'}</span>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -left-5 top-20 hidden rounded-xl border border-white/10 bg-[#17283D] px-4 py-3 shadow-xl sm:block">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Education
              </p>
              <p className="mt-1 text-sm font-extrabold text-white">Computer Science</p>
            </div>

            <div className="absolute -bottom-5 -right-5 hidden rounded-xl border border-[#00D2FF]/20 bg-[#11263A] px-5 py-4 shadow-xl sm:block">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#00D2FF]">
                Founder
              </p>
              <p className="mt-1 text-sm font-extrabold text-white">Stanley Tech Connect</p>
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#00D2FF] to-transparent opacity-70" />
      </section>

      {/* =====================================
          QUICK PROFILE STRIP
      ====================================== */}
      <section className="relative z-10 mx-auto -mt-1 max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 md:grid-cols-4">
          {highlights.map((item, index) => (
            <div
              key={item.label}
              className={`px-5 py-7 text-center sm:px-8 ${
                index !== 3 ? 'border-r border-slate-100' : ''
              }`}
            >
              <p className="text-2xl font-black tracking-tight text-[#0B1220] sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 sm:text-xs">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================
          INTRODUCTION
      ====================================== */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>About Me</Eyebrow>

            <h2 className="max-w-xl text-4xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-5xl">
              Technology is more than code.
              <span className="text-[#00A9D6]"> It's about solving problems.</span>
            </h2>

            <p className="mt-7 text-base leading-8 text-slate-600">
              I'm Vincent Stanley Azubuike, a Computer Science graduate with interests and practical experience across web development, IT support, digital administration and creative technology.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Through my work and independent projects, I explore how technology can make everyday processes more efficient, accessible and useful. I am also the founder of Stanley Tech Connect, an independent technology initiative.
            </p>

            <div className="mt-9">
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 text-sm font-extrabold text-[#0B1220] transition hover:text-[#00A9D6]"
              >
                More About Me
                <RightArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Expertise panel */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-gradient-to-br from-[#00D2FF]/10 to-[#2563EB]/10 blur-2xl" />

            <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00A9D6]">
                    What I Bring
                  </p>
                  <h3 className="mt-2 text-2xl font-black text-[#0B1220]">My Capabilities</h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00D2FF]/10 text-xl font-black text-[#00A9D6]">
                  VS
                </div>
              </div>

              <div className="mt-8 space-y-6">
                {[
                  {
                    title: 'Technical Development',
                    detail: 'Websites, interfaces and web applications',
                    percent: '01'
                  },
                  {
                    title: 'Technology Support',
                    detail: 'Computer operations and technical assistance',
                    percent: '02'
                  },
                  {
                    title: 'Digital Administration',
                    detail: 'Research, documentation and data management',
                    percent: '03'
                  },
                  {
                    title: 'Creative Communication',
                    detail: 'Graphics, presentations and digital content',
                    percent: '04'
                  }
                ].map((item) => (
                  <div key={item.percent} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0FAFD] text-xs font-black text-[#00A9D6]">
                      {item.percent}
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-[#0B1220]">{item.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-slate-500">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          SERVICES
      ====================================== */}
      <section className="border-y border-slate-200 bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>What I Do</Eyebrow>
              <h2 className="max-w-2xl text-4xl font-black tracking-tight text-[#0B1220] sm:text-5xl">
                Skills that create
                <span className="text-[#00A9D6]"> real value.</span>
              </h2>
            </div>

            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-extrabold text-[#0B1220] hover:text-[#00A9D6]"
            >
              View All Services
              <RightArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <Link
                key={service.number}
                to={service.link}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F9FBFE] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#00D2FF]/50 hover:bg-white hover:shadow-xl hover:shadow-[#0B1220]/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-widest text-[#00A9D6]">
                    {service.number}
                  </span>
                  <ArrowIcon className="h-5 w-5 text-slate-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#00A9D6]" />
                </div>

                <h3 className="mt-9 text-xl font-extrabold text-[#0B1220]">{service.title}</h3>

                <p className="mt-4 min-h-[112px] text-sm leading-7 text-slate-500">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-bold text-slate-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00D2FF] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          FEATURED PROJECTS (from DB)
      ====================================== */}
      <section className="bg-[#F6F8FC] py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Selected Work</Eyebrow>
              <h2 className="max-w-2xl text-4xl font-black tracking-tight text-[#0B1220] sm:text-5xl">
                Projects built with
                <span className="text-[#00A9D6]"> purpose.</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                A selection of technology initiatives and platforms that demonstrate my interests in practical software development and digital solutions.
              </p>
            </div>

            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 text-sm font-extrabold text-[#0B1220] transition hover:text-[#00A9D6]"
            >
              View All Projects
              <RightArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-900/10"
              >
                {/* Project visual */}
                <div className="relative flex h-56 items-center justify-center overflow-hidden bg-[#0B1220]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(0,210,255,0.18),transparent_45%),radial-gradient(circle_at_15%_80%,rgba(37,99,235,0.20),transparent_50%)]" />
                  <div
                    className="absolute inset-0 opacity-15"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)',
                      backgroundSize: '28px 28px'
                    }}
                  />

                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="relative h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-[#00D2FF]/30 bg-[#0B1220]/70 shadow-2xl shadow-[#00D2FF]/10 transition duration-500 group-hover:scale-110 group-hover:rotate-3">
                      <span className="text-3xl font-black tracking-tight text-[#00D2FF]">
                        {project.title.slice(0, 2).toUpperCase()}
                      </span>
                    </div>
                  )}

                  {project.category_name && (
                    <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-cyan-100 backdrop-blur">
                      {project.category_name}
                    </div>
                  )}
                </div>

                {/* Project details */}
                <div className="p-7">
                  <h3 className="text-xl font-extrabold text-[#0B1220] transition group-hover:text-[#00A9D6]">
                    {project.title}
                  </h3>

                  <p className="mt-4 min-h-[84px] text-sm leading-7 text-slate-500">
                    {project.description}
                  </p>

                  {project.technologies.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md bg-[#F1F7FA] px-3 py-1.5 text-[10px] font-bold text-slate-600"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}

                  {project.live_url ? (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex items-center gap-2 border-t border-slate-100 pt-5 text-sm font-extrabold text-[#0B1220] transition hover:text-[#00A9D6]"
                    >
                      Explore Project
                      <ArrowIcon className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      to="/projects"
                      className="mt-7 inline-flex items-center gap-2 border-t border-slate-100 pt-5 text-sm font-extrabold text-[#0B1220] transition hover:text-[#00A9D6]"
                    >
                      View Details
                      <ArrowIcon className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          TECHNOLOGY STACK
      ====================================== */}
      <section className="relative overflow-hidden bg-[#0B1220] py-24 text-white sm:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#00D2FF]/10 blur-[100px]" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <Eyebrow>Technology Stack</Eyebrow>

              <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">
                Tools I use to
                <span className="text-[#00D2FF]"> build and create.</span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-slate-400 sm:text-base">
                I work with modern web technologies, backend runtimes and digital tools to develop interfaces, connect applications to databases and deliver practical, deployable solutions.
              </p>

              <Link
                to="/skills"
                className="mt-9 inline-flex items-center gap-3 rounded-xl border border-[#00D2FF]/30 px-5 py-3.5 text-sm font-bold text-[#00D2FF] transition hover:bg-[#00D2FF] hover:text-[#0B1220]"
              >
                Explore My Skills
                <RightArrow className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-7">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-base font-extrabold">Frontend &amp; UI</h3>
                  <span className="rounded-md bg-[#00D2FF]/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#00D2FF]">
                    UI
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Vite'].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-300 transition-all duration-300 hover:border-[#00D2FF]/50 hover:bg-[#00D2FF]/10 hover:text-[#00D2FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-7">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-base font-extrabold">Backend, Database &amp; Tools</h3>
                  <span className="rounded-md bg-[#2563EB]/15 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#60A5FA]">
                    API
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {['Node.js', 'Express.js', 'PHP', 'MySQL', 'PostgreSQL', 'Supabase', 'Workbox', 'Playwright', 'Postman', 'VS Code', 'Git & GitHub', 'Render'].map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-300 transition-all duration-300 hover:border-[#60A5FA]/50 hover:bg-[#60A5FA]/10 hover:text-[#60A5FA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="mt-10 max-w-3xl border-t border-white/10 pt-7 text-xs leading-7 text-slate-500">
            Additional capabilities include Canva, CorelDRAW, Microsoft Publisher, Microsoft Office, Google Workspace, data entry, online research and document preparation.
          </p>
        </div>
      </section>

      {/* =====================================
          STANLEY TECH CONNECT
      ====================================== */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[30px] bg-[#0B1220] p-8 text-white sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-[#00D2FF]/20" />
            <div className="pointer-events-none absolute -right-4 -top-12 h-52 w-52 rounded-full border border-[#00D2FF]/20" />
            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#2563EB]/20 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div>
                <Eyebrow>My Technology Initiative</Eyebrow>

                <h2 className="max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">
                  Introducing
                  <span className="text-[#00D2FF]"> Stanley Tech Connect.</span>
                </h2>

                <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
                  An independent technology initiative focused on web development, software solutions, IT support, digital services and practical technology training.
                </p>

                <a
                  href={settings.stc_url ?? 'https://stanley-tech-connect.onrender.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#00D2FF] px-6 py-4 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-1 hover:bg-white"
                >
                  Visit Stanley Tech Connect
                  <ArrowIcon className="h-4 w-4" />
                </a>
              </div>

              <div className="relative mx-auto flex h-44 w-44 items-center justify-center rounded-[32px] border border-[#00D2FF]/30 bg-gradient-to-br from-[#00D2FF]/20 to-[#2563EB]/20 shadow-2xl shadow-[#00D2FF]/10 lg:h-52 lg:w-52">
                <div className="absolute inset-3 rounded-[25px] border border-white/10" />
                <span className="text-5xl font-black tracking-tighter text-[#00D2FF]">STC</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          CONTACT CTA
      ====================================== */}
      <section className="bg-[#F6F8FC] px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <Eyebrow>Let's Connect</Eyebrow>

          <h2 className="text-4xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-6xl">
            Have an idea?
            <span className="block text-[#00A9D6]">Let's make it happen.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-500 sm:text-base">
            Whether you need a website, technical support, digital assistance or want to discuss a collaboration, I would be glad to hear from you.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-xl bg-[#0B1220] px-7 py-4 text-sm font-extrabold text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#00A9D6]"
            >
              Start a Conversation
              <RightArrow className="h-4 w-4" />
            </Link>

            <a
              href={`mailto:${settings.email}`}
              className="inline-flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-7 py-4 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-1 hover:border-[#00D2FF] hover:text-[#00A9D6]"
            >
              Send an Email
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-10 text-xs font-semibold text-slate-400">
            Stanley Tech Connect • Web Development • Technology • Innovation
          </p>
        </div>
      </section>
    </div>
  );
}