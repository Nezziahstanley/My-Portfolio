import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

function RightArrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-[2px] w-8 rounded-full bg-[#00D2FF]" />
      <span className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#00A9D6]">
        {children}
      </span>
    </div>
  );
}

export function About() {
  useDocumentMeta(
    'About',
    'About Vincent Stanley Azubuike — Computer Science graduate, web developer and founder of Stanley Tech Connect.'
  );

  const profile = [
    { label: 'Name', value: 'Vincent Stanley Azubuike' },
    { label: 'Location', value: 'Cross River State, Nigeria' },
    { label: 'Education', value: 'National Diploma in Computer Science' },
    { label: 'Main specialization', value: 'Web Development' },
    { label: 'Other interests', value: 'Virtual Assistance & Graphics Design' },
    { label: 'Professional interests', value: 'Software development, technology & digital innovation' }
  ];

  const pillars = [
    {
      number: '01',
      title: 'Build',
      detail:
        'Responsive websites, practical web applications and database-driven tools that solve real problems.'
    },
    {
      number: '02',
      title: 'Support',
      detail:
        'Virtual assistance, data entry, research, documentation and everyday technology support for businesses and individuals.'
    },
    {
      number: '03',
      title: 'Design',
      detail:
        'Promotional graphics, social media designs, posters and basic branding materials that communicate clearly.'
    },
    {
      number: '04',
      title: 'Learn',
      detail:
        'Continuous learning through practical projects, research and independent technology work.'
    }
  ];

  return (
    <div className="overflow-hidden bg-[#F6F8FC]">
      {/* HERO */}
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
          <div className="max-w-3xl">
            <Eyebrow>About Me</Eyebrow>
            <h1 className="font-display text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Vincent Stanley
              <span className="mt-1 block bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#60A5FA] bg-clip-text text-transparent">
                Azubuike.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              A Computer Science graduate, web developer and the founder of Stanley Tech Connect — building practical digital solutions, supporting businesses and learning through real-world projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#00D2FF] px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:bg-white"
              >
                View My Projects
                <RightArrow className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#00D2FF]/50 hover:bg-[#00D2FF]/10"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#00D2FF] to-transparent opacity-70" />
      </section>

      {/* QUICK FACTS */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-6 px-5 py-10 sm:px-8 md:grid-cols-4 lg:px-12">
          {[
            { value: 'ND', label: 'Computer Science' },
            { value: '15', label: 'Freelance Apps Built' },
            { value: '2026', label: 'FPUINVENT Winner' },
            { value: 'STC', label: 'Founder' }
          ].map((s) => (
            <div key={s.label}>
              <p className="font-display text-2xl font-black tracking-tight text-[#0B1220] sm:text-3xl">
                {s.value}
              </p>
              <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 sm:text-xs">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BIOGRAPHY + PROFILE CARD */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <Eyebrow>My Story</Eyebrow>
            <h2 className="font-display max-w-xl text-3xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-4xl">
              Technology, curiosity and a bias for building.
            </h2>

            <div className="mt-8 space-y-6 text-base leading-8 text-slate-600">
              <p>
                My name is Vincent Stanley Azubuike. I am a Computer Science graduate with a National Diploma from Federal Polytechnic Ugep, Nigeria.
              </p>
              <p>
                I am passionate about web development, software development, technology, digital productivity and creative problem-solving.
              </p>
              <p>
                I have practical experience developing websites and web applications, supporting computer operations, managing digital tasks and working with clients and students on technology-related projects.
              </p>
              <p>
                Through <span className="font-semibold text-[#0B1220]">Stanley Tech Connect</span>, my independent technology initiative, I am developing practical digital solutions and expanding my contribution to technology and digital skills development.
              </p>
              <p>
                I also have experience in virtual assistance, customer support, data entry, research and graphic design.
              </p>
              <p>
                I believe in continuous learning, practical experience and building technology that solves real problems.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/experience"
                className="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-extrabold text-[#0B1220] transition hover:border-[#00D2FF]/60 hover:text-[#00A9D6]"
              >
                See my experience
                <RightArrow className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/skills"
                className="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-extrabold text-[#0B1220] transition hover:border-[#00D2FF]/60 hover:text-[#00A9D6]"
              >
                View my skills
                <RightArrow className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Profile card */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#00D2FF]/10 to-[#2563EB]/10 blur-2xl" />
              <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5">
                <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00D2FF]/15 to-[#2563EB]/15 text-xl font-black text-[#00A9D6]">
                    VA
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00A9D6]">
                      Profile
                    </p>
                    <p className="mt-0.5 text-base font-black text-[#0B1220]">
                      Vincent Stanley Azubuike
                    </p>
                  </div>
                </div>

                <dl className="mt-6 space-y-4 text-sm">
                  {profile.slice(1).map((item) => (
                    <div key={item.label}>
                      <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        {item.label}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0B1220]">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* PILLARS */}
      <section className="border-y border-slate-200 bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <Eyebrow>What I Do</Eyebrow>
            <h2 className="font-display text-4xl font-black tracking-tight text-[#0B1220] sm:text-5xl">
              Four things that shape
              <span className="text-[#00A9D6]"> my work.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {pillars.map((p) => (
              <div
                key={p.number}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F9FBFE] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#00D2FF]/50 hover:bg-white hover:shadow-xl hover:shadow-[#0B1220]/5"
              >
                <span className="text-xs font-black tracking-widest text-[#00A9D6]">
                  {p.number}
                </span>
                <h3 className="mt-6 text-xl font-extrabold text-[#0B1220]">{p.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{p.detail}</p>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00D2FF] transition-all duration-300 group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STC CALLOUT */}
      <section className="bg-[#F6F8FC] py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[30px] bg-[#0B1220] p-8 text-white sm:p-12 lg:p-16">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-[#00D2FF]/20" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-12 h-52 w-52 rounded-full border border-[#00D2FF]/20" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#2563EB]/20 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div>
                <Eyebrow>Independent Initiative</Eyebrow>
                <h2 className="font-display max-w-2xl text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                  Stanley Tech Connect
                </h2>
                <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
                  A founder-led technology initiative focused on web development, software solutions, IT support and digital skills development. Not a registered limited liability company — an independent effort to build practical digital solutions and support technology learning.
                </p>
                <a
                  href="https://stanley-tech-connect.onrender.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#00D2FF] px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:bg-white"
                >
                  Visit Stanley Tech Connect
                  <RightArrow />
                </a>
              </div>

              <div className="relative mx-auto flex h-40 w-40 items-center justify-center rounded-[28px] border border-[#00D2FF]/30 bg-gradient-to-br from-[#00D2FF]/20 to-[#2563EB]/20 shadow-2xl shadow-[#00D2FF]/10 lg:h-48 lg:w-48">
                <div className="absolute inset-3 rounded-[22px] border border-white/10" />
                <span className="text-4xl font-black tracking-tighter text-[#00D2FF] lg:text-5xl">
                  STC
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}