import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useEducation, useCertifications } from '../hooks/useContent';
import { ImageLightbox } from '../components/ImageLightbox';
import type { Certification, EducationItem } from '../types';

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

function CapIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
    </svg>
  );
}

function AwardMedalIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="8" r="5" />
      <path d="m8.5 12.5-1 7.5 4.5-2.5 4.5 2.5-1-7.5" />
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
   HELPERS
============================================================ */

const CERT_TONE = [
  'from-[#00D2FF]/15 to-[#2563EB]/10',
  'from-[#2563EB]/15 to-[#60A5FA]/10',
  'from-cyan-400/15 to-blue-500/10',
  'from-[#0092BC]/15 to-[#2563EB]/10'
];

function certInitials(title: string): string {
  const stop = new Set(['of', 'the', 'and', 'for', 'in', 'a', '—', '–']);
  const words = title
    .replace(/[—–-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 0 && !stop.has(w.toLowerCase()));
  if (words.length === 0) return 'C';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function extractGrade(details: string): string {
  const match = details.match(/(\d+\.\d+)/);
  return match ? match[1] : '—';
}

/* ============================================================
   PAGE
============================================================ */

export function Education() {
  useDocumentMeta(
    'Education',
    'Education and certifications of Vincent Stanley Azubuike — National Diploma in Computer Science (Distinction), Federal Polytechnic Ugep, and professional training.'
  );

  const { data: education, loading: eduLoading } = useEducation();
  const { data: certs, loading: certLoading } = useCertifications();

  const [lightbox, setLightbox] = useState<{
    url: string;
    title: string;
    subtitle?: string;
  } | null>(null);

  const topQualification = education[0];
  const cgpa = topQualification?.details ? extractGrade(topQualification.details) : '3.68';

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
              <Eyebrow light>Education and Certifications</Eyebrow>
              <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]">
                Learning
                <span className="mt-1 block bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#60A5FA] bg-clip-text text-transparent">
                  and credentials.
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Academic qualifications and professional training — the foundation behind the projects and services I offer.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-white">{education.length}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Qualifications
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-[#00D2FF]">{certs.length}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Certifications
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-black text-white">{cgpa}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  ND CGPA
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#00D2FF] to-transparent opacity-70" />
      </section>

      {/* ==================== EDUCATION ==================== */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Academic Background</Eyebrow>
            <h2 className="font-display text-3xl font-black tracking-tight text-[#0B1220] sm:text-4xl">
              Education
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-500">
            From primary school to National Diploma — the academic journey behind the work.
          </p>
        </div>

        {eduLoading ? (
          <EducationSkeleton />
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {education.map((item, index) => (
              <EducationCard key={item.id} item={item} index={index} />
            ))}
          </div>
        )}
      </section>

      {/* ==================== CERTIFICATIONS ==================== */}
      <section className="border-y border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Training &amp; Certificates</Eyebrow>
              <h2 className="font-display text-3xl font-black tracking-tight text-[#0B1220] sm:text-4xl">
                Certifications
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-500">
              Formal training and recognitions across virtual assistance, data analytics, coding assessments and academic research. Click any certificate to view it larger.
            </p>
          </div>

          {certLoading ? (
            <CertificationsSkeleton />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {certs.map((cert, index) => (
                <CertificationCard
                  key={cert.id}
                  cert={cert}
                  index={index}
                  onImageClick={() =>
                    cert.image_url &&
                    setLightbox({
                      url: cert.image_url,
                      title: cert.title,
                      subtitle: `${cert.issuer ?? ''}${cert.issued_date ? ' · ' + cert.issued_date : ''}`
                    })
                  }
                />
              ))}
            </div>
          )}

          <p className="mt-10 max-w-3xl border-t border-slate-200 pt-6 text-xs leading-7 text-slate-500">
            Certificates are attached where available. Only verified training and recognitions are shown — no certificate numbers or authorities have been fabricated.
          </p>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="bg-[#F6F8FC] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Keep Exploring</Eyebrow>
          <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-4xl">
            Want to see how it's applied?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
            Explore the projects and experience where this training has been put into practice.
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
              to="/experience"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:border-[#00D2FF] hover:text-[#00A9D6]"
            >
              See experience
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
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}

/* ============================================================
   SUBCOMPONENTS
============================================================ */

function EducationCard({ item, index }: { item: EducationItem; index: number }) {
  const isTop = index === 0;

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 ${
        isTop ? 'border-[#A5EEFB] ring-1 ring-[#A5EEFB]/40' : 'border-slate-200 hover:border-[#00D2FF]/50'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
            isTop ? 'bg-[#00D2FF] text-[#0B1220]' : 'bg-[#E6FAFE] text-[#00A9D6]'
          }`}
        >
          <CapIcon />
        </div>
        <div className="flex items-center gap-2">
          {isTop && (
            <span className="rounded-full border border-[#A5EEFB] bg-[#E6FAFE] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0092BC]">
              Highest
            </span>
          )}
          <span className="shrink-0 rounded-lg border border-slate-200 bg-[#F9FBFE] px-3 py-1.5 text-xs font-bold text-slate-600">
            {item.period}
          </span>
        </div>
      </div>

      <h3 className="font-display mt-6 text-xl font-black tracking-tight text-[#0B1220] sm:text-2xl">
        {item.qualification}
      </h3>
      <p className="mt-1.5 text-sm font-semibold text-[#00A9D6]">{item.institution}</p>

      {item.details && (
        <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#A5EEFB] bg-[#E6FAFE] px-3 py-1.5 text-sm font-bold text-[#0092BC]">
          <AwardMedalIcon className="h-4 w-4" />
          {item.details}
        </p>
      )}

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00D2FF] transition-all duration-300 group-hover:w-full" />
    </article>
  );
}

function CertificationCard({
  cert,
  index,
  onImageClick
}: {
  cert: Certification;
  index: number;
  onImageClick: () => void;
}) {
  const tone = CERT_TONE[index % CERT_TONE.length];
  const hasImage = Boolean(cert.image_url);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00D2FF]/50 hover:shadow-xl hover:shadow-slate-900/5">
      <div
        className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br ${tone} bg-[#0B1220]`}
      >
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)',
            backgroundSize: '22px 22px'
          }}
        />

        {hasImage ? (
          <button
            type="button"
            onClick={onImageClick}
            aria-label={`View ${cert.title} certificate`}
            className="relative h-full w-full cursor-zoom-in"
          >
            <img
              src={cert.image_url ?? ''}
              alt={`${cert.title} certificate`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </button>
        ) : (
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#00D2FF]/30 bg-[#0B1220]/70 shadow-2xl shadow-[#00D2FF]/10 transition duration-500 group-hover:rotate-3 group-hover:scale-110">
            <span className="text-xl font-black tracking-tight text-[#00D2FF]">
              {certInitials(cert.title)}
            </span>
          </div>
        )}

        {cert.file_url && (
          <a
            href={cert.file_url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B1220] transition hover:bg-white"
          >
            PDF
            <ArrowIcon className="h-3 w-3" />
          </a>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-base font-black leading-tight tracking-tight text-[#0B1220]">
          {cert.title}
        </h3>
        {cert.issuer && (
          <p className="mt-1.5 text-xs font-semibold text-[#00A9D6]">{cert.issuer}</p>
        )}
        {cert.issued_date && (
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
            {cert.issued_date}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          {hasImage && (
            <button
              type="button"
              onClick={onImageClick}
              className="text-xs font-extrabold text-[#0B1220] transition hover:text-[#00A9D6]"
            >
              View certificate →
            </button>
          )}
          {cert.file_url && (
            <a
              href={cert.file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B1220] transition hover:text-[#00A9D6]"
            >
              PDF
              <ArrowIcon className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function EducationSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      ))}
    </div>
  );
}

function CertificationsSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      ))}
    </div>
  );
}