import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useProjects, FREELANCE_WEBSITES, FREELANCE_STACK } from '../hooks/useContent';
import { ImageLightbox } from '../components/ImageLightbox';
import { supabase, isSupabaseConfigured } from '../services/supabase';
import type { Project } from '../types';

/* ---------------- Icons ---------------- */

function ArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function RightArrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function SearchIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function CloseIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

/* ---------------- Helpers ---------------- */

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

const STATUS_LABEL: Record<Project['status'], string> = {
  published: 'Completed',
  in_development: 'In development',
  draft: 'Draft'
};

const STATUS_STYLE: Record<Project['status'], string> = {
  published: 'border-[#A5EEFB] bg-[#E6FAFE] text-[#0092BC]',
  in_development: 'border-amber-200 bg-amber-50 text-amber-700',
  draft: 'border-slate-200 bg-slate-50 text-slate-500'
};

const STATUS_DOT: Record<Project['status'], string> = {
  published: 'bg-[#00A9D6]',
  in_development: 'bg-amber-500',
  draft: 'bg-slate-400'
};

function initialsFor(title: string): string {
  const stop = new Set(['of', 'the', 'and', 'for', 'in', 'a']);
  const words = title
    .split(/\s+/)
    .filter((w) => w.length > 0 && !stop.has(w.toLowerCase()));
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/* ---------------- Fallback freelance card shapes ---------------- */

function buildFreelanceFallback(): Project[] {
  return FREELANCE_WEBSITES.map((title, i) => ({
    id: `fallback-freelance-${i + 1}`,
    title,
    slug: `freelance-${i + 1}`,
    description:
      'Freelance student project website developed and demonstrated locally using XAMPP.',
    technologies: [...FREELANCE_STACK],
    status: 'published',
    is_featured: false,
    live_url: null,
    repo_url: null,
    image_url: null,
    category_name: 'Freelance Websites'
  }));
}

/* ---------------- Page ---------------- */

export function Projects() {
  useDocumentMeta(
    'Projects',
    'Selected web development, software and academic technology projects by Vincent Stanley Azubuike.'
  );

  const { data: projects, loading } = useProjects();
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Project | null>(null);
  const [imageLightbox, setImageLightbox] = useState<{
    url: string;
    title: string;
    description?: string;
  } | null>(null);

  /* Freelance projects loaded from DB (category = Freelance Websites) */
  const [freelanceFromDb, setFreelanceFromDb] = useState<Project[]>([]);
  const [freelanceLoading, setFreelanceLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!isSupabaseConfigured) {
        setFreelanceLoading(false);
        return;
      }
      try {
        const { data } = await supabase
          .from('projects')
          .select('*, project_categories(name)')
          .in('status', ['published', 'in_development'])
          .order('sort_order', { ascending: true });

        if (!alive) return;
        const rows = (data ?? []) as Array<Record<string, unknown>>;
        const freelanceRows = rows
          .filter(
            (r) =>
              ((r.project_categories as { name?: string } | null)?.name ?? '')
                .toLowerCase()
                .includes('freelance')
          )
          .map((r) => ({
            ...(r as unknown as Project),
            category_name: (r.project_categories as { name?: string } | null)?.name
          }));
        setFreelanceFromDb(freelanceRows);
      } catch (err) {
        console.warn('[projects] freelance fetch failed', err);
      } finally {
        if (alive) setFreelanceLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const freelanceList: Project[] =
    freelanceFromDb.length > 0 ? freelanceFromDb : buildFreelanceFallback();

  /* Filter out freelance category from the main "The portfolio" grid */
  const mainProjects = useMemo(
    () => projects.filter((p) => !p.category_name?.toLowerCase().includes('freelance')),
    [projects]
  );

  const categories = useMemo(() => {
    const set = new Set<string>();
    mainProjects.forEach((p) => p.category_name && set.add(p.category_name));
    return [
      { value: 'all', label: 'All', count: mainProjects.length },
      ...Array.from(set).map((c) => ({
        value: c,
        label: c,
        count: mainProjects.filter((p) => p.category_name === c).length
      }))
    ];
  }, [mainProjects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mainProjects.filter((p) => {
      const matchCat = category === 'all' || p.category_name === category;
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [mainProjects, category, search]);

  const liveCount = mainProjects.filter((p) => p.live_url).length;
  const inDevCount = mainProjects.filter((p) => p.status === 'in_development').length;

  const hasActiveFilter = category !== 'all' || search.trim().length > 0;
  const resetFilters = () => {
    setCategory('all');
    setSearch('');
  };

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
          <div aria-hidden="true" className="absolute -right-10 top-48 h-[250px] w-[250px] rounded-full border border-[#00D2FF]/10" />
        </div>

        <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-20 sm:px-8 lg:px-12 lg:pt-28 lg:pb-28">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="max-w-3xl">
              <Eyebrow light>Projects and Portfolio</Eyebrow>
              <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]">
                Projects built
                <span className="mt-1 block bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#60A5FA] bg-clip-text text-transparent">
                  with purpose.
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Web applications, academic technology work, research and personal builds — each one aimed at solving a real, specific problem.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4">
              <StatTile label="Featured" value={mainProjects.length} />
              <StatTile label="Live demos" value={liveCount} accent />
              <StatTile label="In development" value={inDevCount} />
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#00D2FF] to-transparent opacity-70" />
      </section>

      {/* ==================== FEATURED PROJECTS ==================== */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Selected Work</Eyebrow>
            <h2 className="font-display text-3xl font-black tracking-tight text-[#0B1220] sm:text-4xl">
              The portfolio
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-500">
            Filter by category or search by name and technology. Click any card to read the full details, or click a screenshot to view it larger.
          </p>
        </div>

        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => setCategory(c.value)}
                aria-pressed={category === c.value}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  category === c.value
                    ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF]/60 hover:text-[#00A9D6]'
                }`}
              >
                {c.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                    category === c.value
                      ? 'bg-[#0B1220]/10 text-[#0B1220]'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {c.count}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <SearchIcon />
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects…"
              aria-label="Search projects"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-10 text-sm font-medium text-[#0B1220] placeholder-slate-400 transition focus:border-[#00D2FF] focus:outline-none"
            />
            {search.length > 0 && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <ProjectsSkeleton />
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="font-display text-xl font-black text-[#0B1220]">No projects match</p>
            <p className="mt-2 text-sm text-slate-500">
              Try a different category or clear the search.
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-lg bg-[#0B1220] px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#00A9D6]"
              >
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={() => setSelected(project)}
                onImageClick={() =>
                  project.image_url &&
                  setImageLightbox({
                    url: project.image_url,
                    title: project.title,
                    description: project.description
                  })
                }
              />
            ))}
          </div>
        )}
      </section>

      {/* ==================== FREELANCE SECTION ==================== */}
      <section className="border-y border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <Eyebrow>Freelance Work</Eyebrow>
              <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-4xl">
                Selected Freelance Web Application Projects
                <span className="text-[#00A9D6]"> — 2026</span>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-500">
              Fifteen websites built for individual student clients across different real-world domains. All were developed, tested and demonstrated locally using XAMPP — they are not publicly hosted. Click any card to view screenshots and details.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {FREELANCE_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-200 bg-[#F9FBFE] px-3 py-1.5 text-xs font-bold text-slate-600"
              >
                {tech}
              </span>
            ))}
          </div>

          {freelanceLoading ? (
            <ProjectsSkeleton />
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {freelanceList.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpen={() => setSelected(project)}
                  onImageClick={() =>
                    project.image_url &&
                    setImageLightbox({
                      url: project.image_url,
                      title: project.title,
                      description: project.description
                    })
                  }
                />
              ))}
            </div>
          )}

          <p className="mt-8 max-w-3xl border-t border-slate-200 pt-6 text-xs leading-7 text-slate-500">
            Each website was developed as a self-contained project — with its own interface, backend logic and database features — and demonstrated locally to the client. No public deployment links are shown because these websites were not hosted.
          </p>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="bg-[#F6F8FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Let's Work Together</Eyebrow>
          <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-4xl">
            Have a project in mind?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
            Whether it's a website, a database-backed application or a custom web tool, I'd be glad to hear what you're trying to build.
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
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:border-[#00D2FF] hover:text-[#00A9D6]"
            >
              View services
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== MODAL ==================== */}
      {selected && (
        <ProjectModal
          project={selected}
          onClose={() => setSelected(null)}
          onImageClick={() =>
            selected.image_url &&
            setImageLightbox({
              url: selected.image_url,
              title: selected.title,
              description: selected.description
            })
          }
        />
      )}

      {/* ==================== IMAGE LIGHTBOX ==================== */}
      {imageLightbox && (
        <ImageLightbox
          imageUrl={imageLightbox.url}
          title={imageLightbox.title}
          description={imageLightbox.description}
          onClose={() => setImageLightbox(null)}
        />
      )}
    </div>
  );
}

/* ---------------- Subcomponents ---------------- */

function StatTile({ label, value, accent = false }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <p className={`font-display text-2xl font-black ${accent ? 'text-[#00D2FF]' : 'text-white'}`}>
        {value}
      </p>
      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
        {label}
      </p>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
  onImageClick
}: {
  project: Project;
  index: number;
  onOpen: () => void;
  onImageClick: () => void;
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-900/10">
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#0B1220]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(0,210,255,0.18),transparent_45%),radial-gradient(circle_at_15%_80%,rgba(37,99,235,0.20),transparent_50%)]" />
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)',
            backgroundSize: '26px 26px'
          }}
        />

        {project.image_url ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onImageClick();
            }}
            aria-label={`View ${project.title} screenshot`}
            className="relative h-full w-full cursor-zoom-in"
          >
            <img
              src={project.image_url}
              alt={`${project.title} screenshot`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </button>
        ) : (
          <>
            <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-[#00D2FF]/30 bg-[#0B1220]/70 shadow-2xl shadow-[#00D2FF]/10 transition duration-500 group-hover:rotate-3 group-hover:scale-110">
              <span className="text-2xl font-black tracking-tight text-[#00D2FF]">
                {initialsFor(project.title)}
              </span>
            </div>
            <span className="pointer-events-none absolute bottom-4 right-4 text-[10px] font-black tracking-widest text-white/30">
              PROJECT / {String(index + 1).padStart(2, '0')}
            </span>
          </>
        )}

        <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-cyan-100 backdrop-blur">
          {project.category_name ?? 'Project'}
        </span>

        <span
          className={`pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
            project.image_url ? 'border-white/20 bg-white/90 text-[#0B1220]' : STATUS_STYLE[project.status]
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[project.status]}`} />
          {STATUS_LABEL[project.status]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-black tracking-tight text-[#0B1220] transition group-hover:text-[#00A9D6]">
          {project.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
          {project.description}
        </p>

        {project.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((t) => (
              <span
                key={t}
                className="rounded-md bg-[#F1F7FA] px-2.5 py-1 text-[10px] font-bold text-slate-600"
              >
                {t}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>
        )}

        <div className="mt-auto flex gap-2 pt-6">
          <button
            type="button"
            onClick={onOpen}
            className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-extrabold text-[#0B1220] transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
          >
            View details
          </button>
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1220] px-3 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#00A9D6]"
            >
              Live demo
              <ArrowIcon className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectModal({
  project,
  onClose,
  onImageClick
}: {
  project: Project;
  onClose: () => void;
  onImageClick: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="fade-up relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex h-44 items-center justify-center overflow-hidden bg-[#0B1220]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(0,210,255,0.18),transparent_45%),radial-gradient(circle_at_15%_80%,rgba(37,99,235,0.20),transparent_50%)]" />
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)',
              backgroundSize: '26px 26px'
            }}
          />
          {project.image_url ? (
            <button
              type="button"
              onClick={onImageClick}
              aria-label={`View ${project.title} screenshot`}
              className="relative h-full w-full cursor-zoom-in"
            >
              <img
                src={project.image_url}
                alt={`${project.title} screenshot`}
                className="h-full w-full object-cover"
              />
            </button>
          ) : (
            <span className="relative text-5xl font-black tracking-tight text-[#00D2FF]">
              {initialsFor(project.title)}
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-lg border border-white/20 bg-black/30 p-2 text-white transition hover:bg-black/50"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="p-7 sm:p-9">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${STATUS_STYLE[project.status]}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[project.status]}`} />
              {STATUS_LABEL[project.status]}
            </span>
            {project.category_name && (
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                {project.category_name}
              </span>
            )}
          </div>

          <h2 className="font-display mt-4 text-2xl font-black tracking-tight text-[#0B1220] sm:text-3xl">
            {project.title}
          </h2>
          <p className="mt-4 text-sm leading-8 text-slate-600">{project.description}</p>

          {project.technologies.length > 0 && (
            <div className="mt-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Technologies
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-[#F1F7FA] px-2.5 py-1 text-xs font-bold text-slate-600"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#00A9D6]"
              >
                Open live demo
                <ArrowIcon className="h-4 w-4" />
              </a>
            )}
            {project.repo_url && (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-extrabold text-[#0B1220] transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
              >
                View source
                <ArrowIcon className="h-4 w-4" />
              </a>
            )}
            {!project.live_url && project.status === 'in_development' && (
              <p className="w-full text-xs leading-7 text-slate-500">
                This project is still in development. A live demo will be linked when it's ready.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectsSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      ))}
    </div>
  );
}