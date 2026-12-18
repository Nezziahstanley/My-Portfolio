import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useAwards } from '../hooks/useContent';
import { ImageLightbox } from '../components/ImageLightbox';
import type { Award } from '../types';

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

function TrophyIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 9H4a2 2 0 0 1-2-2V5h4" />
      <path d="M18 9h2a2 2 0 0 0 2-2V5h-4" />
      <path d="M6 5h12v5a6 6 0 0 1-12 0V5Z" />
      <path d="M12 16v4" />
      <path d="M8 21h8" />
    </svg>
  );
}

function MedalIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="9" r="6" />
      <path d="m8.5 14-1 7 4.5-2.5 4.5 2.5-1-7" />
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
   DATE HELPERS — month + year aware
============================================================ */

const MONTHS: Record<string, number> = {
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
  july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
  jan: 1, feb: 2, mar: 3, apr: 4, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12
};

function parseDateParts(date: string | null): { year: number; month: number; raw: string } {
  if (!date) return { year: 0, month: 0, raw: 'Undated' };

  const yearMatch = date.match(/\d{4}/);
  const year = yearMatch ? Number(yearMatch[0]) : 0;

  const lower = date.toLowerCase();
  let month = 0;
  for (const [name, num] of Object.entries(MONTHS)) {
    if (lower.includes(name)) {
      month = num;
      break;
    }
  }
  if (month === 0 && year > 0) month = 12;

  return { year, month, raw: date };
}

function compareDates(a: Award, b: Award): number {
  const da = parseDateParts(a.awarded_date);
  const db = parseDateParts(b.awarded_date);
  if (db.year !== da.year) return db.year - da.year;
  return db.month - da.month;
}

function extractYear(date: string | null): string {
  const { year } = parseDateParts(date);
  return year > 0 ? String(year) : 'Undated';
}

/* ============================================================
   VISUAL HELPERS
============================================================ */

const AWARD_TONE = [
  'from-[#00D2FF]/20 to-[#2563EB]/10',
  'from-[#2563EB]/20 to-[#60A5FA]/10',
  'from-cyan-400/20 to-blue-500/10',
  'from-[#0092BC]/20 to-[#2563EB]/10'
];

function awardInitials(title: string): string {
  const stop = new Set(['of', 'the', 'and', 'for', 'in', 'a', '—', '–']);
  const words = title
    .replace(/[—–-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 0 && !stop.has(w.toLowerCase()));
  if (words.length === 0) return 'A';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function isMajorAward(title: string): boolean {
  return /winner|overall best/i.test(title);
}

/* ============================================================
   PAGE
============================================================ */

export function Awards() {
  useDocumentMeta(
    'Awards',
    'Awards and achievements of Vincent Stanley Azubuike — FPUINVENT 2026 Overall Best, SUG Parliament honour, and ASUP conference certificates.'
  );

  const { data: awards, loading } = useAwards();
  const [activeYear, setActiveYear] = useState<string>('all');
  const [lightbox, setLightbox] = useState<{
    url: string;
    title: string;
    subtitle?: string;
    description?: string;
  } | null>(null);

  const majorAward = awards.find((a) => isMajorAward(a.title));

  const grouped = useMemo(() => {
    const map = new Map<string, Award[]>();
    const sorted = [...awards].sort(compareDates);
    for (const award of sorted) {
      const year = extractYear(award.awarded_date);
      if (!map.has(year)) map.set(year, []);
      map.get(year)!.push(award);
    }
    return Array.from(map.entries()).sort((a, b) => {
      const ya = Number(a[0]);
      const yb = Number(b[0]);
      return (Number.isNaN(yb) ? 0 : yb) - (Number.isNaN(ya) ? 0 : ya);
    });
  }, [awards]);

  const years = grouped.map(([year]) => year);
  const visibleGroups =
    activeYear === 'all' ? grouped : grouped.filter(([year]) => year === activeYear);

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
              <Eyebrow light>Awards and Achievements</Eyebrow>
              <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]">
                Recognition
                <span className="mt-1 block bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#60A5FA] bg-clip-text text-transparent">
                  along the way.
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Awards, certificates of honour and academic recognitions earned through technology work, leadership and research.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-white">{awards.length}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Total recognitions
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-[#00D2FF]">
                  {years[0] ?? '2026'}
                </p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Latest year
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-white">{years.length}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Years active
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#00D2FF] to-transparent opacity-70" />
      </section>

      {/* ==================== FEATURED AWARD ==================== */}
      {majorAward && (
        <section className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-3xl border border-[#A5EEFB] bg-gradient-to-br from-[#E6FAFE] via-white to-[#F9FBFE] p-8 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#00D2FF]/10 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-[#2563EB]/10 blur-2xl"
            />

            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#A5EEFB] bg-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0092BC]">
                  <TrophyIcon className="h-3.5 w-3.5" />
                  Featured Achievement
                </span>

                <h2 className="font-display mt-5 text-3xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-4xl lg:text-5xl">
                  Overall Best
                  <span className="mt-1 block text-[#00A9D6]">FPUINVENT 2026</span>
                </h2>

                {majorAward.description && (
                  <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
                    {majorAward.description}
                  </p>
                )}

                {majorAward.awarded_date && (
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                    Awarded {majorAward.awarded_date}
                  </p>
                )}
              </div>

              <div className="relative mx-auto flex h-32 w-32 items-center justify-center rounded-3xl border border-[#00D2FF]/30 bg-[#0B1220] shadow-2xl shadow-[#00D2FF]/20 sm:h-40 sm:w-40">
                {majorAward.image_url ? (
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        url: majorAward.image_url!,
                        title: majorAward.title,
                        subtitle: majorAward.awarded_date ?? undefined,
                        description: majorAward.description || undefined
                      })
                    }
                    aria-label={`View ${majorAward.title}`}
                    className="h-full w-full cursor-zoom-in overflow-hidden rounded-3xl"
                  >
                    <img
                      src={majorAward.image_url}
                      alt={majorAward.title}
                      className="h-full w-full object-cover transition hover:opacity-90"
                    />
                  </button>
                ) : (
                  <>
                    <div className="absolute inset-3 rounded-2xl border border-white/10" />
                    <TrophyIcon className="h-12 w-12 text-[#00D2FF] sm:h-16 sm:w-16" />
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== YEAR FILTER ==================== */}
      <section className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>By Year</Eyebrow>
            <h2 className="font-display text-3xl font-black tracking-tight text-[#0B1220] sm:text-4xl">
              Recognitions timeline
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-500">
            Grouped by year and ordered by month — newest first. Filter to focus on a specific year.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveYear('all')}
            aria-pressed={activeYear === 'all'}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
              activeYear === 'all'
                ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF]/60 hover:text-[#00A9D6]'
            }`}
          >
            All years
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                activeYear === 'all'
                  ? 'bg-[#0B1220]/10 text-[#0B1220]'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {awards.length}
            </span>
          </button>

          {years.map((year) => {
            const count = grouped.find(([y]) => y === year)?.[1].length ?? 0;
            return (
              <button
                key={year}
                type="button"
                onClick={() => setActiveYear(year)}
                aria-pressed={activeYear === year}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  activeYear === year
                    ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF]/60 hover:text-[#00A9D6]'
                }`}
              >
                {year}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                    activeYear === year
                      ? 'bg-[#0B1220]/10 text-[#0B1220]'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== GROUPED AWARDS ==================== */}
      <section className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-24">
        {loading ? (
          <AwardsSkeleton />
        ) : (
          <div className="space-y-16">
            {visibleGroups.map(([year, list]) => (
              <div key={year}>
                <div className="mb-6 flex items-center gap-4">
                  <span className="font-display text-4xl font-black tracking-tight text-[#0B1220] sm:text-5xl">
                    {year}
                  </span>
                  <span className="h-px flex-1 bg-slate-200" />
                  <span className="shrink-0 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                    {list.length} {list.length === 1 ? 'recognition' : 'recognitions'}
                  </span>
                </div>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((award, index) => (
                    <AwardCard
                      key={award.id}
                      award={award}
                      index={index}
                      onImageClick={() =>
                        award.image_url &&
                        setLightbox({
                          url: award.image_url,
                          title: award.title,
                          subtitle: award.awarded_date ?? undefined,
                          description: award.description || undefined
                        })
                      }
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="mt-12 max-w-3xl border-t border-slate-200 pt-6 text-xs leading-7 text-slate-500">
          Only recognitions formally awarded by their respective institutions or organisers are shown. Click any certificate image to view it larger.
        </p>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="border-t border-slate-200 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Keep Exploring</Eyebrow>
          <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-4xl">
            See what's behind the recognition
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
            Explore the projects and academic work that led to these achievements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#00A9D6]"
            >
              View projects
              <RightArrow className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/education"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:border-[#00D2FF] hover:text-[#00A9D6]"
            >
              See education
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <ImageLightbox
          imageUrl={lightbox.url}
          title={lightbox.title}
          subtitle={lightbox.subtitle}
          description={lightbox.description}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}

/* ============================================================
   SUBCOMPONENTS
============================================================ */

function AwardCard({
  award,
  index,
  onImageClick
}: {
  award: Award;
  index: number;
  onImageClick: () => void;
}) {
  const tone = AWARD_TONE[index % AWARD_TONE.length];
  const hasImage = Boolean(award.image_url);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00D2FF]/50 hover:shadow-xl hover:shadow-slate-900/5">
      <div
        className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br ${tone} bg-[#0B1220]`}
      >
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        />

        {hasImage ? (
          <button
            type="button"
            onClick={onImageClick}
            aria-label={`View ${award.title}`}
            className="relative h-full w-full cursor-zoom-in"
          >
            <img
              src={award.image_url ?? ''}
              alt={award.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </button>
        ) : (
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#00D2FF]/30 bg-[#0B1220]/70 shadow-2xl shadow-[#00D2FF]/10 transition duration-500 group-hover:rotate-3 group-hover:scale-110">
            <span className="text-xl font-black tracking-tight text-[#00D2FF]">
              {awardInitials(award.title)}
            </span>
          </div>
        )}

        {award.awarded_date && (
          <span className="pointer-events-none absolute right-3 top-3 rounded-lg border border-white/20 bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B1220]">
            {award.awarded_date}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-[#00A9D6]">
          <MedalIcon className="h-4 w-4" />
          <span className="text-[10px] font-black uppercase tracking-widest">Recognition</span>
        </div>

        <h3 className="font-display mt-3 text-lg font-black leading-tight tracking-tight text-[#0B1220]">
          {award.title}
        </h3>

        {award.description && (
          <p className="mt-2 text-sm leading-7 text-slate-500">{award.description}</p>
        )}

        {hasImage && (
          <button
            type="button"
            onClick={onImageClick}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00A9D6] hover:underline"
          >
            Click image to view larger
          </button>
        )}
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00D2FF] transition-all duration-300 group-hover:w-full" />
    </article>
  );
}

function AwardsSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white"
        />
      ))}
    </div>
  );
}