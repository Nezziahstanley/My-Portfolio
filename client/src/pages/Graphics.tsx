import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useGallery } from '../hooks/useContent';
import { ImageLightbox } from '../components/ImageLightbox';
import type { GalleryItem } from '../types';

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
   FALLBACK GALLERY
============================================================ */

const FALLBACK: GalleryItem[] = [
  { id: 'gl1', title: 'Social Media Design', description: 'Bold, on-brand visual for social feeds.', category: 'Social Media Designs', image_url: '', is_featured: true, is_placeholder: false },
  { id: 'gl2', title: 'Social Post', description: 'Feed-ready graphic optimised for engagement.', category: 'Social Media Designs', image_url: '', is_featured: false, is_placeholder: false },
  { id: 'gl3', title: 'Promotional Flyer', description: 'Print and digital flyer for promotions.', category: 'Promotional Flyers', image_url: '', is_featured: true, is_placeholder: false },
  { id: 'gl4', title: 'Event Flyer', description: 'Event announcement design with clear hierarchy.', category: 'Promotional Flyers', image_url: '', is_featured: false, is_placeholder: false },
  { id: 'gl5', title: 'Business Card', description: 'Minimal, professional card layout.', category: 'Business Graphics', image_url: '', is_featured: false, is_placeholder: false },
  { id: 'gl6', title: 'Letterhead', description: 'Clean stationery design for correspondence.', category: 'Business Graphics', image_url: '', is_featured: false, is_placeholder: false },
  { id: 'gl7', title: 'Logo Concept', description: 'Brand mark exploration.', category: 'Branding and Visual Identity', image_url: '', is_featured: true, is_placeholder: false },
  { id: 'gl8', title: 'Brand Palette', description: 'Colour system supporting the identity.', category: 'Branding and Visual Identity', image_url: '', is_featured: false, is_placeholder: false },
  { id: 'gl9', title: 'Event Poster', description: 'Poster layout for events and campaigns.', category: 'Posters', image_url: '', is_featured: false, is_placeholder: false },
  { id: 'gl10', title: 'Awareness Poster', description: 'Campaign poster with clear messaging.', category: 'Posters', image_url: '', is_featured: false, is_placeholder: false },
  { id: 'gl11', title: 'Certificate Design', description: 'Formal certificate with elegant framing.', category: 'Certificates and Document Designs', image_url: '', is_featured: true, is_placeholder: false },
  { id: 'gl12', title: 'Award Certificate', description: 'Recognition certificate ready to print.', category: 'Certificates and Document Designs', image_url: '', is_featured: false, is_placeholder: false }
];

/* ============================================================
   HELPERS
============================================================ */

const TONE = [
  'from-[#00D2FF]/15 to-[#2563EB]/10',
  'from-[#2563EB]/15 to-[#60A5FA]/10',
  'from-cyan-400/15 to-blue-500/10',
  'from-[#0092BC]/15 to-[#2563EB]/10',
  'from-indigo-400/15 to-blue-500/10'
];

function initialsFor(title: string): string {
  const stop = new Set(['of', 'the', 'and', 'for', 'in', 'a']);
  const words = title
    .split(/\s+/)
    .filter((w) => w.length > 0 && !stop.has(w.toLowerCase()));
  if (words.length === 0) return 'D';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/* ============================================================
   PAGE
============================================================ */

export function Graphics() {
  useDocumentMeta(
    'Graphics',
    'Graphics design portfolio of Vincent Stanley Azubuike — social media designs, flyers, posters, branding and certificate designs.'
  );

  const { data, loading } = useGallery();
  const items: GalleryItem[] = !loading && data.length > 0 ? data : FALLBACK;

  const [active, setActive] = useState('all');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((g) => g.category && set.add(g.category));
    return Array.from(set);
  }, [items]);

  const filtered = useMemo(
    () => (active === 'all' ? items : items.filter((g) => g.category === active)),
    [items, active]
  );

  const withImages = items.filter((g) => Boolean(g.image_url)).length;
  const displayCount = withImages > 0 ? withImages : items.length;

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
              <Eyebrow light>Graphics Design Portfolio</Eyebrow>
              <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]">
                Visual work
                <span className="mt-1 block bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#60A5FA] bg-clip-text text-transparent">
                  with purpose.
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Social media designs, flyers, posters, branding and certificate work — visual pieces built to communicate clearly.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-white">{displayCount}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Designs
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-[#00D2FF]">{categories.length}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Categories
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-white">Print</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  &amp; digital
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#00D2FF] to-transparent opacity-70" />
      </section>

      {/* ==================== GALLERY ==================== */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Portfolio</Eyebrow>
            <h2 className="font-display text-3xl font-black tracking-tight text-[#0B1220] sm:text-4xl">
              Selected designs
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-500">
            Filter by category to browse. Click any piece to view it larger.
          </p>
        </div>

        {/* Category chips */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActive('all')}
            aria-pressed={active === 'all'}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
              active === 'all'
                ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF]/60 hover:text-[#00A9D6]'
            }`}
          >
            All
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                active === 'all'
                  ? 'bg-[#0B1220]/10 text-[#0B1220]'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {items.length}
            </span>
          </button>

          {categories.map((cat) => {
            const count = items.filter((g) => g.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={active === cat}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  active === cat
                    ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF]/60 hover:text-[#00A9D6]'
                }`}
              >
                {cat}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                    active === cat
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

        {loading ? (
          <GallerySkeleton />
        ) : filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="font-display text-xl font-black text-[#0B1220]">
              No designs in this category yet
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Try another category or view all.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, index) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={index}
                onOpen={() => setLightbox(item)}
              />
            ))}
          </div>
        )}
      </section>

      {/* ==================== CTA ==================== */}
      <section className="border-t border-slate-200 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Need Design Work?</Eyebrow>
          <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-4xl">
            Let's create something
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
            Flyers, social media designs, posters, branding materials or certificates — tell me what you need and I'll take it from there.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#00A9D6]"
            >
              Request design work
              <RightArrow className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:border-[#00D2FF] hover:text-[#00A9D6]"
            >
              See all services
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && lightbox.image_url && (
        <ImageLightbox
          imageUrl={lightbox.image_url}
          title={lightbox.title}
          subtitle={lightbox.category}
          description={lightbox.description || undefined}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}

/* ============================================================
   SUBCOMPONENTS
============================================================ */

function GalleryCard({
  item,
  index,
  onOpen
}: {
  item: GalleryItem;
  index: number;
  onOpen: () => void;
}) {
  const tone = TONE[index % TONE.length];
  const hasImage = Boolean(item.image_url);

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00D2FF]/50 hover:shadow-xl hover:shadow-slate-900/5"
    >
      <div
        className={`relative flex aspect-square items-center justify-center overflow-hidden bg-gradient-to-br ${tone} bg-[#0B1220]`}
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
          <img
            src={item.image_url}
            alt={item.title}
            loading="lazy"
            className="relative h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#00D2FF]/30 bg-[#0B1220]/70 shadow-2xl shadow-[#00D2FF]/10 transition duration-500 group-hover:rotate-3 group-hover:scale-110">
            <span className="text-xl font-black tracking-tight text-[#00D2FF]">
              {initialsFor(item.title)}
            </span>
          </div>
        )}
      </div>

      <div className="p-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#00A9D6]">
          {item.category}
        </p>
        <h3 className="font-display mt-1.5 text-base font-black leading-tight tracking-tight text-[#0B1220]">
          {item.title}
        </h3>
        {item.description && (
          <p className="mt-1.5 line-clamp-2 text-xs leading-6 text-slate-500">
            {item.description}
          </p>
        )}
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00D2FF] transition-all duration-300 group-hover:w-full" />
    </button>
  );
}

function GallerySkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="aspect-square animate-pulse rounded-2xl border border-slate-200 bg-white" />
      ))}
    </div>
  );
}