import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../../services/supabase';

/* ============================================================
   TYPES
============================================================ */

interface Counts {
  projects: number;
  published: number;
  draft: number;
  inDevelopment: number;
  skills: number;
  experiences: number;
  certifications: number;
  awards: number;
  gallery: number;
  messages: number;
  newMessages: number;
}

interface Message {
  id: string;
  full_name: string;
  email: string;
  subject: string;
  service: string | null;
  created_at: string;
  status: string;
}

interface SettingsStatus {
  profile_photo_url: string | null;
  cv_url: string | null;
  headline: string;
  intro: string;
  email: string;
}

interface StorageInfo {
  usedBytes: number;
  bucketCounts: Record<string, number>;
}

const ZERO: Counts = {
  projects: 0, published: 0, draft: 0, inDevelopment: 0,
  skills: 0, experiences: 0, certifications: 0, awards: 0,
  gallery: 0, messages: 0, newMessages: 0
};

const EMPTY_SETTINGS: SettingsStatus = {
  profile_photo_url: null,
  cv_url: null,
  headline: '',
  intro: '',
  email: ''
};

const ZERO_STORAGE: StorageInfo = { usedBytes: 0, bucketCounts: {} };

const BUCKETS = ['profile', 'projects', 'gallery', 'certificates', 'cv'];

/* ============================================================
   ICONS
============================================================ */

function ArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function RightArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function CheckIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function AlertIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  );
}

/* ============================================================
   HELPERS
============================================================ */

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatRelative(iso: string): string {
  const d = new Date(iso);
  const diff = Date.now() - d.getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'just now';
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day}d ago`;
  return d.toLocaleDateString();
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${units[i]}`;
}

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function todayLabel(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      timeZone: 'Africa/Lagos'
    }).format(new Date());
  } catch {
    return '';
  }
}

/* ============================================================
   PAGE
============================================================ */

export function AdminOverview() {
  const [counts, setCounts] = useState<Counts>(ZERO);
  const [recent, setRecent] = useState<Message[]>([]);
  const [settings, setSettings] = useState<SettingsStatus>(EMPTY_SETTINGS);
  const [storage, setStorage] = useState<StorageInfo>(ZERO_STORAGE);
  const [loading, setLoading] = useState(true);
  const [unreadOnly, setUnreadOnly] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!isSupabaseConfigured) { setLoading(false); return; }

      try {
        const [p, s, e, c, a, g, m, st] = await Promise.all([
          supabase.from('projects').select('status'),
          supabase.from('skills').select('id', { count: 'exact', head: true }),
          supabase.from('experiences').select('id', { count: 'exact', head: true }),
          supabase.from('certifications').select('id', { count: 'exact', head: true }),
          supabase.from('awards').select('id', { count: 'exact', head: true }),
          supabase.from('gallery_items').select('id', { count: 'exact', head: true }),
          supabase.from('contact_messages')
            .select('id, full_name, email, subject, service, created_at, status')
            .order('created_at', { ascending: false })
            .limit(20),
          supabase.from('site_settings')
            .select('profile_photo_url, cv_url, headline, intro, email')
            .eq('id', 1)
            .maybeSingle()
        ]);

        if (!alive) return;

        const projects = p.data ?? [];
        const msgs = m.data ?? [];
        setCounts({
          projects: projects.length,
          published: projects.filter((x) => x.status === 'published').length,
          draft: projects.filter((x) => x.status === 'draft').length,
          inDevelopment: projects.filter((x) => x.status === 'in_development').length,
          skills: s.count ?? 0,
          experiences: e.count ?? 0,
          certifications: c.count ?? 0,
          awards: a.count ?? 0,
          gallery: g.count ?? 0,
          messages: msgs.length,
          newMessages: msgs.filter((x) => x.status === 'new').length
        });
        setRecent(msgs);
        if (st.data) setSettings({ ...EMPTY_SETTINGS, ...st.data });

        // Storage usage (best-effort, ignore failures)
        try {
          const bucketResults = await Promise.all(
            BUCKETS.map((b) => supabase.storage.from(b).list('', { limit: 100 }))
          );
          let usedBytes = 0;
          const bucketCounts: Record<string, number> = {};
          bucketResults.forEach((r, idx) => {
            const files = r.data ?? [];
            bucketCounts[BUCKETS[idx]] = files.length;
            files.forEach((f) => {
              usedBytes += Number((f.metadata as { size?: number } | null)?.size ?? 0);
            });
          });
          if (alive) setStorage({ usedBytes, bucketCounts });
        } catch {
          /* storage listing may fail on private buckets — ignore */
        }
      } catch (err) {
        console.warn('[overview]', err);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  /* ============ DERIVED DATA ============ */

  const readinessSections = useMemo(
    () => [
      { key: 'projects', label: 'Projects added', done: counts.projects > 0, link: '/admin/projects' },
      { key: 'skills', label: 'Skills populated', done: counts.skills > 0, link: '/admin/skills' },
      { key: 'experience', label: 'Experience timeline', done: counts.experiences > 0, link: '/admin/experience' },
      { key: 'certs', label: 'Certifications & awards', done: counts.certifications > 0 || counts.awards > 0, link: '/admin/certifications' },
      { key: 'gallery', label: 'Graphics gallery', done: counts.gallery > 0, link: '/admin/gallery' }
    ],
    [counts]
  );

  const doneCount = readinessSections.filter((s) => s.done).length;
  const percent = Math.round((doneCount / readinessSections.length) * 100);

  const settingsWarnings = useMemo(() => {
    const list: { label: string; cta: string }[] = [];
    if (!settings.profile_photo_url) list.push({ label: 'Profile photo is not uploaded yet', cta: 'Upload photo' });
    if (!settings.cv_url) list.push({ label: 'CV PDF is not uploaded yet', cta: 'Upload CV' });
    if (!settings.headline) list.push({ label: 'Homepage headline is empty', cta: 'Edit headline' });
    if (!settings.intro) list.push({ label: 'Homepage intro is empty', cta: 'Edit intro' });
    return list;
  }, [settings]);

  const visibleMessages = useMemo(
    () => (unreadOnly ? recent.filter((m) => m.status === 'new') : recent.slice(0, 6)),
    [recent, unreadOnly]
  );

  /* Donut segments */
  const donutSegments = useMemo(
    () => [
      { label: 'Published', value: counts.published, color: '#00A9D6' },
      { label: 'In dev', value: counts.inDevelopment, color: '#F59E0B' },
      { label: 'Draft', value: counts.draft, color: '#94A3B8' }
    ],
    [counts]
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* ============ HEADER + GREETING ============ */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#00A9D6]">
            Overview
          </p>
          <h1 className="font-display mt-1 text-2xl font-black tracking-tight text-[#0B1220] sm:text-3xl">
            {greeting()}, Vincent.
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            {todayLabel()} · Here's what's happening across your portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1220] shadow-xs transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
          >
            View live portfolio
            <ArrowIcon className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/admin/settings"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#00A9D6]"
          >
            Site settings
            <RightArrowIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* ============ SETTINGS WARNINGS ============ */}
      {settingsWarnings.length > 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <AlertIcon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-black text-amber-900">
                Complete your site setup
              </p>
              <p className="mt-0.5 text-xs text-amber-800">
                These items are missing from your public portfolio — fix them before sharing it with clients.
              </p>
              <ul className="mt-3 space-y-1.5">
                {settingsWarnings.map((w) => (
                  <li key={w.label} className="flex items-center justify-between gap-3 text-xs text-amber-900">
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      {w.label}
                    </span>
                    <Link
                      to="/admin/settings"
                      className="shrink-0 rounded-md bg-amber-100 px-2.5 py-1 text-[11px] font-black text-amber-900 transition hover:bg-amber-200"
                    >
                      {w.cta}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ============ PRIMARY STATS + SETUP RING ============ */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Completion ring */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-1">
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
            Setup completion
          </p>
          <div className="mt-3 flex items-center gap-4">
            <DonutRing percent={percent} />
            <div className="min-w-0">
              <p className="font-display text-2xl font-black text-[#0B1220]">{percent}%</p>
              <p className="text-xs text-slate-500">
                {doneCount} of {readinessSections.length} sections ready
              </p>
            </div>
          </div>
        </div>

        <StatCard
          label="Total projects"
          value={counts.projects}
          hint={`${counts.published} published · ${counts.inDevelopment} in dev · ${counts.draft} draft`}
          accent
          emptyCta={counts.projects === 0 ? { to: '/admin/projects', label: 'Add first project' } : undefined}
        />
        <StatCard
          label="Skills listed"
          value={counts.skills}
          hint="Across technical & soft skills"
          emptyCta={counts.skills === 0 ? { to: '/admin/skills', label: 'Add skills' } : undefined}
        />
        <StatCard
          label="New enquiries"
          value={counts.newMessages}
          hint={`${counts.messages} recent messages`}
          accent
        />
      </div>

      {/* ============ DONUT + READINESS + STORAGE ============ */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Project status donut */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
              Project status
            </p>
            <span className="text-[10px] font-bold text-slate-400">
              {counts.projects} total
            </span>
          </div>

          {counts.projects === 0 ? (
            <div className="mt-6 flex flex-col items-center text-center">
              <DonutChart segments={[]} size={130} />
              <p className="mt-3 text-xs text-slate-500">No projects yet</p>
              <Link
                to="/admin/projects"
                className="mt-2 text-xs font-black text-[#00A9D6] hover:underline"
              >
                + Add your first project
              </Link>
            </div>
          ) : (
            <div className="mt-4 flex items-center gap-5">
              <DonutChart segments={donutSegments} size={130} />
              <ul className="space-y-2 text-xs">
                {donutSegments.map((s) => (
                  <li key={s.label} className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: s.color }}
                    />
                    <span className="font-semibold text-slate-600">{s.label}</span>
                    <span className="ml-auto font-black text-[#0B1220]">{s.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Readiness checklist */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
            Portfolio readiness
          </p>
          <ul className="mt-4 space-y-3 text-xs">
            {readinessSections.map((s) => (
              <li key={s.key} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  {s.done ? (
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckIcon className="h-2.5 w-2.5" />
                    </span>
                  ) : (
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                      <AlertIcon className="h-2.5 w-2.5" />
                    </span>
                  )}
                  <span className={s.done ? 'font-semibold text-[#0B1220]' : 'text-slate-600'}>
                    {s.label}
                  </span>
                </span>
                {!s.done && (
                  <Link
                    to={s.link}
                    className="shrink-0 text-[11px] font-black text-[#00A9D6] hover:underline"
                  >
                    Add
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Storage usage */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
            Storage usage
          </p>
          <p className="font-display mt-2 text-2xl font-black text-[#0B1220]">
            {formatBytes(storage.usedBytes)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            of 1 GB free tier
          </p>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#00D2FF] to-[#2563EB]"
              style={{
                width: `${Math.min(100, (storage.usedBytes / (1024 * 1024 * 1024)) * 100)}%`
              }}
            />
          </div>

          <ul className="mt-4 grid grid-cols-2 gap-1.5 text-[11px]">
            {BUCKETS.map((b) => (
              <li key={b} className="flex items-center justify-between rounded-md bg-[#F9FBFE] px-2 py-1">
                <span className="text-slate-500">{b}</span>
                <span className="font-black text-[#0B1220]">
                  {storage.bucketCounts[b] ?? 0}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ============ SECONDARY STATS ============ */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <SmallStat label="Experience" value={counts.experiences} />
        <SmallStat label="Certifications" value={counts.certifications} />
        <SmallStat label="Awards" value={counts.awards} />
      </div>

      {/* ============ RECENT ENQUIRIES + QUICK ACTIONS ============ */}
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Enquiries */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="font-display text-base font-black text-[#0B1220] sm:text-lg">
                Recent enquiries
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {counts.newMessages > 0
                  ? `${counts.newMessages} unread · latest from contact form`
                  : 'All caught up'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-600">
                <input
                  type="checkbox"
                  checked={unreadOnly}
                  onChange={(e) => setUnreadOnly(e.target.checked)}
                  className="h-3.5 w-3.5 accent-[#00A9D6]"
                />
                Unread only
              </label>
              <Link
                to="/admin/messages"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-[#0B1220] transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
              >
                All
                <RightArrowIcon className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="space-y-3 p-5 sm:p-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-14 animate-pulse rounded-xl bg-slate-100" />
              ))}
            </div>
          ) : visibleMessages.length === 0 ? (
            <div className="p-10 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6FAFE] text-[#00A9D6]">
                <CheckIcon className="h-5 w-5" />
              </div>
              <p className="font-display mt-3 text-base font-black text-[#0B1220]">
                {unreadOnly ? 'No unread messages' : 'Inbox is clear'}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {unreadOnly
                  ? 'All enquiries have been read.'
                  : 'New enquiries from the contact form will appear here.'}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {visibleMessages.map((m) => (
                <li key={m.id} className="px-5 py-4 sm:px-6">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6FAFE] text-xs font-black text-[#00A9D6]">
                      {initials(m.full_name)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-black text-[#0B1220]">
                          {m.subject}
                        </p>
                        {m.status === 'new' && (
                          <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-emerald-700">
                            New
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-500">
                        {m.full_name} · {m.email}
                        {m.service ? ` · ${m.service}` : ''}
                      </p>
                    </div>
                    <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-slate-400">
                      {formatRelative(m.created_at)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Quick actions */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 className="font-display text-base font-black text-[#0B1220] sm:text-lg">
            Quick actions
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Jump straight to common management tasks
          </p>

          <div className="mt-5 space-y-2.5">
            {[
              { to: '/admin/projects', title: 'Manage Projects', sub: 'Add, edit or feature work' },
              { to: '/admin/skills', title: 'Update Skills', sub: 'Edit categories & proficiency' },
              { to: '/admin/experience', title: 'Edit Experience', sub: 'Roles & responsibilities' },
              { to: '/admin/certifications', title: 'Certifications & Awards', sub: 'Upload images & edit' },
              { to: '/admin/gallery', title: 'Graphics Gallery', sub: 'Upload design pieces' },
              { to: '/admin/messages', title: 'Review Enquiries', sub: 'Read & archive messages' },
              { to: '/admin/settings', title: 'Site Settings', sub: 'Profile, CV, contact info' }
            ].map((action) => (
              <Link
                key={action.to}
                to={action.to}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 transition hover:-translate-y-0.5 hover:border-[#00D2FF] hover:bg-white"
              >
                <div>
                  <p className="text-sm font-black text-[#0B1220] transition group-hover:text-[#00A9D6]">
                    {action.title}
                  </p>
                  <p className="text-[11px] text-slate-500">{action.sub}</p>
                </div>
                <RightArrowIcon className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#00A9D6]" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* ============================================================
   SUBCOMPONENTS
============================================================ */

function StatCard({
  label,
  value,
  hint,
  accent = false,
  emptyCta
}: {
  label: string;
  value: number;
  hint?: string;
  accent?: boolean;
  emptyCta?: { to: string; label: string };
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-[#00D2FF]/50">
      <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
        {label}
      </p>
      <p
        className={`font-display mt-2 text-3xl font-black tracking-tight ${
          accent ? 'text-[#00A9D6]' : 'text-[#0B1220]'
        }`}
      >
        {value}
      </p>
      {hint && <p className="mt-1.5 text-[11px] text-slate-400">{hint}</p>}
      {emptyCta && (
        <Link
          to={emptyCta.to}
          className="mt-3 inline-flex items-center gap-1 text-[11px] font-black text-[#00A9D6] hover:underline"
        >
          + {emptyCta.label}
          <RightArrowIcon className="h-3 w-3" />
        </Link>
      )}
    </div>
  );
}

function SmallStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
        {label}
      </p>
      <p className="font-display mt-1 text-2xl font-black text-[#0B1220]">
        {value}
      </p>
    </div>
  );
}

function DonutRing({ percent }: { percent: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const dash = (percent / 100) * c;
  return (
    <svg width="68" height="68" viewBox="0 0 68 68" className="-rotate-90">
      <circle cx="34" cy="34" r={r} fill="none" stroke="#E6EEF5" strokeWidth="7" />
      <circle
        cx="34"
        cy="34"
        r={r}
        fill="none"
        stroke="#00A9D6"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${c}`}
      />
    </svg>
  );
}

function DonutChart({
  segments,
  size = 140
}: {
  segments: { label: string; value: number; color: string }[];
  size?: number;
}) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  const stroke = size * 0.18;
  const r = (size - stroke) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const c = 2 * Math.PI * r;

  if (total === 0) {
    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#E6EEF5" strokeWidth={stroke} />
      </svg>
    );
  }

  let offset = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#F1F5F9" strokeWidth={stroke} />
      {segments.map((seg, i) => {
        const frac = seg.value / total;
        const dash = frac * c;
        const circle = (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={seg.color}
            strokeWidth={stroke}
            strokeDasharray={`${dash} ${c - dash}`}
            strokeDashoffset={-offset}
          />
        );
        offset += dash;
        return circle;
      })}
    </svg>
  );
}