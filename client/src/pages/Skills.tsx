import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSkills } from '../hooks/useContent';
import type { Skill, SkillCategory } from '../types';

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

const LEVEL_LABELS: Record<Skill['level'], string> = {
  foundational: 'Foundational',
  working: 'Working',
  strong: 'Strong practical'
};

const LEVEL_STYLES: Record<Skill['level'], string> = {
  foundational: 'border-slate-200 bg-slate-50 text-slate-500',
  working: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]',
  strong: 'border-[#A5EEFB] bg-[#E6FAFE] text-[#0092BC]'
};

const LEVEL_DOTS: Record<Skill['level'], string> = {
  foundational: 'bg-slate-400',
  working: 'bg-[#2563EB]',
  strong: 'bg-[#00A9D6]'
};

const FALLBACK: SkillCategory[] = [
  {
    id: 1,
    name: 'Soft Skills',
    skills: [
      { id: 's1', name: 'Time Management', level: 'working' },
      { id: 's2', name: 'Attention to Detail', level: 'working' },
      { id: 's3', name: 'Communication', level: 'working' },
      { id: 's4', name: 'Problem-Solving', level: 'working' },
      { id: 's5', name: 'Adaptability', level: 'working' },
      { id: 's6', name: 'Team Collaboration', level: 'working' }
    ]
  },
  {
    id: 2,
    name: 'Technical Proficiency',
    skills: [
      { id: 't1', name: 'HTML5', level: 'strong' },
      { id: 't2', name: 'CSS3', level: 'strong' },
      { id: 't3', name: 'JavaScript', level: 'strong' },
      { id: 't4', name: 'React', level: 'working' },
      { id: 't5', name: 'TypeScript', level: 'working' },
      { id: 't6', name: 'Tailwind CSS', level: 'working' },
      { id: 't7', name: 'PHP', level: 'strong' },
      { id: 't8', name: 'MySQL', level: 'strong' },
      { id: 't9', name: 'Supabase', level: 'working' },
      { id: 't10', name: 'PostgreSQL', level: 'working' },
      { id: 't11', name: 'Git and GitHub', level: 'working' },
      { id: 't12', name: 'Website Deployment and Maintenance', level: 'working' },
      { id: 't13', name: 'Database Management', level: 'working' },
      { id: 't14', name: 'Microsoft Office', level: 'working' },
      { id: 't15', name: 'Google Workspace', level: 'working' }
    ]
  },
  {
    id: 3,
    name: 'Graphics and Creative Design',
    skills: [
      { id: 'g1', name: 'Canva Design', level: 'strong' },
      { id: 'g2', name: 'CorelDRAW', level: 'working' },
      { id: 'g3', name: 'Microsoft Publisher', level: 'working' },
      { id: 'g4', name: 'Digital Content Design', level: 'working' },
      { id: 'g5', name: 'Visual Communication', level: 'working' }
    ]
  },
  {
    id: 4,
    name: 'Administrative and Productivity',
    skills: [
      { id: 'a1', name: 'Data Entry', level: 'strong' },
      { id: 'a2', name: 'Internet Research', level: 'strong' },
      { id: 'a3', name: 'Document Preparation', level: 'working' },
      { id: 'a4', name: 'Email Management', level: 'working' },
      { id: 'a5', name: 'Customer Service', level: 'working' },
      { id: 'a6', name: 'Administrative Support', level: 'working' },
      { id: 'a7', name: 'Records Management', level: 'working' },
      { id: 'a8', name: 'Basic Data Analysis', level: 'working' },
      { id: 'a9', name: 'Spreadsheet Management', level: 'working' }
    ]
  }
];

export function Skills() {
  useDocumentMeta(
    'Skills',
    'Technical, creative and administrative capabilities of Vincent Stanley Azubuike — web development, virtual assistance and graphics design.'
  );

  const { data: fromDb, loading } = useSkills();
  const categories: SkillCategory[] =
    !loading && fromDb.length > 0 && fromDb.some((c) => c.skills.length > 0)
      ? fromDb
      : FALLBACK;

  const counts = {
    total: categories.reduce((sum, c) => sum + c.skills.length, 0),
    strong: categories.reduce(
      (sum, c) => sum + c.skills.filter((s) => s.level === 'strong').length,
      0
    ),
    working: categories.reduce(
      (sum, c) => sum + c.skills.filter((s) => s.level === 'working').length,
      0
    ),
    foundational: categories.reduce(
      (sum, c) => sum + c.skills.filter((s) => s.level === 'foundational').length,
      0
    )
  };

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
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="max-w-3xl">
              <Eyebrow light>Skills and Expertise</Eyebrow>
              <h1 className="font-display text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Skills that
                <span className="mt-1 block bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#60A5FA] bg-clip-text text-transparent">
                  build and support.
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                A working set of capabilities across web development, virtual assistance and creative design — shaped by hands-on projects rather than theory.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 lg:grid-cols-1">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-white">{counts.total}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Skills
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-[#00D2FF]">{counts.strong}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Strong practical
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-white">{categories.length}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Categories
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#00D2FF] to-transparent opacity-70" />
      </section>

      {/* LEGEND */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8 lg:px-12">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            Proficiency levels
          </p>
          <div className="flex flex-wrap gap-2">
            {(['strong', 'working', 'foundational'] as const).map((lv) => (
              <span
                key={lv}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${LEVEL_STYLES[lv]}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${LEVEL_DOTS[lv]}`} />
                {LEVEL_LABELS[lv]}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          {categories.map((cat, index) => (
            <SkillCategoryCard key={cat.id} category={cat} index={index} />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-8">
          <p className="max-w-2xl text-xs leading-7 text-slate-500">
            Levels reflect practical confidence — not percentage scores. Every skill listed here has been used in real projects, coursework or client work.
          </p>
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 text-sm font-extrabold text-[#0B1220] transition hover:text-[#00A9D6]"
          >
            See the work
            <RightArrow className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function SkillCategoryCard({
  category,
  index
}: {
  category: SkillCategory;
  index: number;
}) {
  const strongCount = category.skills.filter((s) => s.level === 'strong').length;
  const workingCount = category.skills.filter((s) => s.level === 'working').length;
  const foundationalCount = category.skills.filter((s) => s.level === 'foundational').length;

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 sm:p-9">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#00A9D6]">
            {String(index + 1).padStart(2, '0')}
          </p>
          <h2 className="font-display mt-2 text-2xl font-black tracking-tight text-[#0B1220]">
            {category.name}
          </h2>
        </div>
        <div className="text-right">
          <p className="font-display text-3xl font-black text-[#0B1220]">
            {category.skills.length}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
            skills
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill.id}
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${LEVEL_STYLES[skill.level]}`}
            title={LEVEL_LABELS[skill.level]}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${LEVEL_DOTS[skill.level]}`} />
            {skill.name}
          </span>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-5 text-xs text-slate-500">
        {strongCount > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00A9D6]" />
            <span className="font-bold text-[#0B1220]">{strongCount}</span> strong
          </span>
        )}
        {workingCount > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            <span className="font-bold text-[#0B1220]">{workingCount}</span> working
          </span>
        )}
        {foundationalCount > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
            <span className="font-bold text-[#0B1220]">{foundationalCount}</span> foundational
          </span>
        )}
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00D2FF] transition-all duration-300 group-hover:w-full" />
    </article>
  );
}