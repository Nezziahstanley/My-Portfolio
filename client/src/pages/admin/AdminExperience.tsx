import { useEffect, useMemo, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../../services/supabase';
import { toast } from '../../utils/toast';

/* ============================================================
   TYPES
============================================================ */

interface ExperienceRow {
  id: string;
  role: string;
  organization: string;
  start_date: string;
  end_date: string | null;
  description: string;
  bullets: string[];
  sort_order: number;
  location?: string | null;
}

const EMPTY_FORM = {
  role: '',
  organization: '',
  start_date: '',
  end_date: '',
  is_current: false,
  description: '',
  bullets: [''],
  sort_order: 0,
  location: ''
};

const DEFAULT_EXPERIENCE: Omit<ExperienceRow, 'id' | 'sort_order'>[] = [
  {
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
    ],
    location: 'Nigeria'
  },
  {
    role: 'Freelance Web Application Developer',
    organization: 'Independent Projects',
    start_date: '2026',
    end_date: null,
    description: 'Freelance web application development for individual student clients.',
    bullets: [
      'Developed and tested approximately 15 student-related software projects.',
      'Built web applications with frontend interfaces, backend functionality and database integration.',
      'Used HTML, CSS, JavaScript, PHP and MySQL across projects.',
      'Tested and demonstrated websites locally using XAMPP.'
    ],
    location: null
  },
  {
    role: 'Web Developer',
    organization: 'Pacific Computer and Management College',
    start_date: '2024',
    end_date: '2025',
    description: '',
    bullets: [
      'Worked on web development-related activities.',
      'Applied website design and development skills.',
      'Gained practical exposure to computer and technology operations.'
    ],
    location: null
  },
  {
    role: 'Manager / Computer Operator',
    organization: 'TF-03 Gora Business Center',
    start_date: '2022',
    end_date: null,
    description: '',
    bullets: [
      'Supported business-centre operations.',
      'Handled computer operations and customer services.',
      'Assisted with document processing and related digital services.'
    ],
    location: null
  },
  {
    role: 'Computer Operator',
    organization: 'Emab Plaza',
    start_date: '2022',
    end_date: null,
    description: '',
    bullets: [
      'Handled computer-related operations and customer requests.',
      'Assisted with digital services and general computer tasks.'
    ],
    location: null
  },
  {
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
    ],
    location: 'Abuja, Nigeria'
  },
  {
    role: 'Industrial Training (IT)',
    organization: 'Federal Polytechnic Ugep',
    start_date: '1 year',
    end_date: null,
    description: 'Industrial Training connected to Computer Science education.',
    bullets: [
      'Completed Industrial Training connected to Computer Science education.',
      'Gained practical exposure to IT and computer-related activities.'
    ],
    location: 'Ugep, Cross River State, Nigeria'
  }
];

/* ============================================================
   ICONS
============================================================ */

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4Z" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

function ArrowUpIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

function ArrowDownIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function ChevronIcon({ open, className = 'h-3.5 w-3.5' }: { open: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      className={`${className} transition-transform ${open ? 'rotate-90' : ''}`}
      aria-hidden="true">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/* ============================================================
   PAGE
============================================================ */

export function AdminExperience() {
  const [experiences, setExperiences] = useState<ExperienceRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'current' | 'past'>('all');
  const [sortBy, setSortBy] = useState<'order' | 'newest' | 'oldest' | 'alpha'>('order');

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkBusy, setBulkBusy] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [inlineEditId, setInlineEditId] = useState<string | null>(null);
  const [inlineValue, setInlineValue] = useState('');

  async function fetchExperiences() {
    const { data } = await supabase
      .from('experiences')
      .select('*')
      .order('sort_order', { ascending: true });
    if (data) setExperiences(data as ExperienceRow[]);
  }

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!isSupabaseConfigured) { setLoading(false); return; }
      const { data } = await supabase
        .from('experiences')
        .select('*')
        .order('sort_order', { ascending: true });
      if (!alive) return;
      if (data) setExperiences(data as ExperienceRow[]);
      setLoading(false);
    })();
    return () => { alive = false; };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = experiences.filter((e) => {
      const matchFilter =
        filter === 'all' ||
        (filter === 'current' && !e.end_date) ||
        (filter === 'past' && e.end_date);
      const matchSearch =
        !q ||
        e.role.toLowerCase().includes(q) ||
        e.organization.toLowerCase().includes(q);
      return matchFilter && matchSearch;
    });

    if (sortBy === 'alpha') {
      list = [...list].sort((a, b) => a.role.localeCompare(b.role));
    } else if (sortBy === 'newest') {
      list = [...list].sort((a, b) => extractYear(b.start_date) - extractYear(a.start_date));
    } else if (sortBy === 'oldest') {
      list = [...list].sort((a, b) => extractYear(a.start_date) - extractYear(b.start_date));
    } else {
      list = [...list].sort((a, b) => a.sort_order - b.sort_order);
    }
    return list;
  }, [experiences, search, filter, sortBy]);

  const counts = useMemo(
    () => ({
      total: experiences.length,
      current: experiences.filter((e) => !e.end_date).length,
      past: experiences.filter((e) => e.end_date).length,
      bullets: experiences.reduce((sum, e) => sum + (e.bullets?.length ?? 0), 0)
    }),
    [experiences]
  );

  /* ============ MODAL HELPERS ============ */

  function openCreate() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, bullets: [''], sort_order: experiences.length + 1 });
    setFormError(null);
    setModalOpen(true);
  }

  function openEdit(e: ExperienceRow) {
    setEditingId(e.id);
    setForm({
      role: e.role,
      organization: e.organization,
      start_date: e.start_date,
      end_date: e.end_date ?? '',
      is_current: !e.end_date,
      description: e.description ?? '',
      bullets: e.bullets && e.bullets.length > 0 ? [...e.bullets] : [''],
      sort_order: e.sort_order,
      location: e.location ?? ''
    });
    setFormError(null);
    setModalOpen(true);
  }

  function closeModal() {
    if (saving) return;
    setModalOpen(false);
  }

  function setField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function updateBullet(idx: number, value: string) {
    setForm((f) => {
      const next = [...f.bullets];
      next[idx] = value;
      return { ...f, bullets: next };
    });
  }

  function addBullet() {
    setForm((f) => ({ ...f, bullets: [...f.bullets, ''] }));
  }

  function removeBullet(idx: number) {
    setForm((f) => {
      if (f.bullets.length <= 1) return { ...f, bullets: [''] };
      const next = f.bullets.filter((_, i) => i !== idx);
      return { ...f, bullets: next };
    });
  }

  function moveBullet(idx: number, dir: 'up' | 'down') {
    const target = dir === 'up' ? idx - 1 : idx + 1;
    setForm((f) => {
      if (target < 0 || target >= f.bullets.length) return f;
      const next = [...f.bullets];
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...f, bullets: next };
    });
  }

  /* ============ SAVE ============ */

  async function save() {
    setFormError(null);
    const role = form.role.trim();
    const organization = form.organization.trim();
    const startDate = form.start_date.trim();

    if (!role) { setFormError('Role title is required.'); return; }
    if (!organization) { setFormError('Organization is required.'); return; }
    if (!startDate) { setFormError('Start date is required (e.g. "2024" or "October 2025").'); return; }

    const duplicate = experiences.find(
      (e) =>
        e.id !== editingId &&
        e.role.toLowerCase() === role.toLowerCase() &&
        e.organization.toLowerCase() === organization.toLowerCase()
    );
    if (duplicate) {
      setFormError(`You already have "${role}" at "${organization}". Edit that entry instead.`);
      return;
    }

    setSaving(true);
    try {
      const bulletsArray = form.bullets.map((b) => b.trim()).filter(Boolean);

      const payload: Record<string, unknown> = {
        role,
        organization,
        start_date: startDate,
        end_date: form.is_current ? null : form.end_date.trim() || null,
        description: form.description.trim(),
        bullets: bulletsArray,
        sort_order: form.sort_order
      };
      // Include location only if column exists — fallback logic: try including it, ignore if not
      if (form.location.trim()) payload.location = form.location.trim();

      if (editingId) {
        const { error } = await supabase.from('experiences').update(payload).eq('id', editingId);
        if (error && (error as { code?: string }).code !== 'PGRST204') throw error;
        toast('Experience updated');
      } else {
        const { error } = await supabase.from('experiences').insert(payload);
        if (error && (error as { code?: string }).code !== 'PGRST204') throw error;
        toast(`Added "${role}"`);
      }

      await fetchExperiences();
      setModalOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Save failed.';
      setFormError(msg);
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string, role: string) {
    if (!confirm(`Delete experience "${role}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      const { error } = await supabase.from('experiences').delete().eq('id', id);
      if (error) throw error;
      setExperiences((list) => list.filter((e) => e.id !== id));
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      toast(`Deleted "${role}"`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Delete failed.';
      toast(msg, 'err');
    } finally {
      setDeleting(null);
    }
  }

  async function move(index: number, direction: 'up' | 'down') {
    const target = direction === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= filtered.length) return;

    const a = filtered[index];
    const b = filtered[target];

    try {
      const aOrder = a.sort_order;
      const bOrder = b.sort_order;

      if (aOrder === bOrder) {
        const maxOrder = Math.max(...experiences.map((x) => x.sort_order), 0);
        await supabase.from('experiences').update({ sort_order: maxOrder + 1 }).eq('id', a.id);
        await supabase.from('experiences').update({ sort_order: maxOrder + 2 }).eq('id', b.id);
      } else {
        await supabase.from('experiences').update({ sort_order: bOrder }).eq('id', a.id);
        await supabase.from('experiences').update({ sort_order: aOrder }).eq('id', b.id);
      }
      await fetchExperiences();
    } catch {
      toast('Reorder failed', 'err');
    }
  }

  async function toggleCurrent(e: ExperienceRow) {
    const next = e.end_date !== null; // if currently has end_date → make current
    setExperiences((list) =>
      list.map((x) => (x.id === e.id ? { ...x, end_date: next ? null : 'Present' } : x))
    );
    const { error } = await supabase
      .from('experiences')
      .update({ end_date: next ? null : 'Present' })
      .eq('id', e.id);
    if (error) {
      setExperiences((list) => list.map((x) => (x.id === e.id ? x : x)));
      toast('Could not toggle current', 'err');
      return;
    }
    toast(next ? `${e.role} → Current` : `${e.role} → Past`);
  }

  async function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function selectAllVisible() {
    setSelectedIds(new Set(filtered.map((e) => e.id)));
  }

  function clearSelection() {
    setSelectedIds(new Set());
  }

  async function bulkDelete() {
    if (selectedIds.size === 0) return;
    if (!confirm(`Delete ${selectedIds.size} experience(s)? This cannot be undone.`)) return;
    setBulkBusy(true);
    try {
      const ids = Array.from(selectedIds);
      const { error } = await supabase.from('experiences').delete().in('id', ids);
      if (error) throw error;
      await fetchExperiences();
      setSelectedIds(new Set());
      toast(`Deleted ${ids.length} experience(s)`);
    } catch {
      toast('Bulk delete failed', 'err');
    } finally {
      setBulkBusy(false);
    }
  }

  async function startInlineEdit(e: ExperienceRow) {
    setInlineEditId(e.id);
    setInlineValue(e.role);
  }

  async function saveInlineEdit(e: ExperienceRow) {
    const nextRole = inlineValue.trim();
    if (!nextRole || nextRole === e.role) {
      setInlineEditId(null);
      return;
    }
    setExperiences((list) =>
      list.map((x) => (x.id === e.id ? { ...x, role: nextRole } : x))
    );
    const { error } = await supabase
      .from('experiences')
      .update({ role: nextRole })
      .eq('id', e.id);
    if (error) {
      toast('Rename failed', 'err');
      await fetchExperiences();
    } else {
      toast('Role renamed');
    }
    setInlineEditId(null);
  }

  async function seedDefaults() {
    if (experiences.length > 0) return;
    setSeeding(true);
    try {
      const rows = DEFAULT_EXPERIENCE.map((e, i) => ({
        ...e,
        sort_order: i + 1
      }));
      const { error } = await supabase.from('experiences').insert(rows);
      if (error && (error as { code?: string }).code !== 'PGRST204') throw error;
      await fetchExperiences();
      toast(`Seeded ${rows.length} experience entries`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Seed failed';
      toast(msg, 'err');
    } finally {
      setSeeding(false);
    }
  }

  function toggleExpand(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#00A9D6]">
            Content
          </p>
          <h1 className="font-display mt-1 text-2xl font-black tracking-tight text-[#0B1220] sm:text-3xl">
            Experience
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Manage the experience timeline shown on the public Experience page.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {experiences.length === 0 && !loading && (
            <button
              type="button"
              onClick={seedDefaults}
              disabled={seeding}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-[#00D2FF] disabled:opacity-60"
            >
              {seeding ? 'Seeding…' : 'Seed 7 default entries'}
            </button>
          )}
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#00A9D6]"
          >
            <PlusIcon />
            Add experience
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatBox label="Total roles" value={counts.total} accent />
        <StatBox label="Current" value={counts.current} />
        <StatBox label="Past" value={counts.past} />
        <StatBox label="Bullet points" value={counts.bullets} />
      </div>

      {/* Timeline preview strip */}
      {experiences.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
            Timeline preview
          </p>
          <div className="mt-3 flex items-stretch gap-2 overflow-x-auto pb-1">
            {[...experiences]
              .sort((a, b) => a.sort_order - b.sort_order)
              .slice(0, 6)
              .map((e) => {
                const isCurrent = !e.end_date;
                return (
                  <div
                    key={e.id}
                    className="min-w-[160px] flex-shrink-0 rounded-xl border border-slate-200 bg-[#F9FBFE] p-3"
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isCurrent ? 'bg-[#00D2FF]' : 'bg-slate-300'
                        }`}
                      />
                      <span className="text-[10px] font-bold text-slate-500">
                        {e.start_date}
                        {e.end_date ? ` – ${e.end_date}` : ' – Present'}
                      </span>
                    </div>
                    <p className="mt-1.5 truncate text-xs font-black text-[#0B1220]">
                      {e.role}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-slate-500">
                      {e.organization}
                    </p>
                  </div>
                );
              })}
          </div>
          <p className="mt-2 text-[11px] text-slate-400">
            This is a preview — the actual public timeline lives at <code>/experience</code>.
          </p>
        </div>
      )}

      {/* Filter + sort + search */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {(['all', 'current', 'past'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                filter === f
                  ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF]/60'
              }`}
            >
              {f === 'all' ? 'All' : f === 'current' ? 'Current' : 'Past'}
              <span className="ml-1.5 text-[10px] opacity-70">
                {f === 'all' ? counts.total : f === 'current' ? counts.current : counts.past}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'order' | 'newest' | 'oldest' | 'alpha')
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
            aria-label="Sort experience"
          >
            <option value="order">Sort: Default order</option>
            <option value="newest">Sort: Newest first</option>
            <option value="oldest">Sort: Oldest first</option>
            <option value="alpha">Sort: Alphabetical</option>
          </select>

          <div className="relative w-full sm:w-64">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <SearchIcon />
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search roles or organizations…"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-[#0B1220] placeholder-slate-400 focus:border-[#00D2FF] focus:outline-none"
              aria-label="Search experience"
            />
          </div>
        </div>
      </div>

      {/* Select-all row */}
      {filtered.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <button
            type="button"
            onClick={selectAllVisible}
            className="font-bold text-[#00A9D6] hover:underline"
          >
            Select all visible ({filtered.length})
          </button>
          {selectedIds.size > 0 && (
            <button
              type="button"
              onClick={clearSelection}
              className="font-bold text-slate-500 hover:underline"
            >
              Clear selection
            </button>
          )}
        </div>
      )}

      {/* List */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        {loading ? (
          <div className="space-y-3 p-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-20 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            hasAny={experiences.length > 0}
            onAdd={openCreate}
            onClear={() => { setSearch(''); setFilter('all'); }}
          />
        ) : (
          <ul className="divide-y divide-slate-100">
            {filtered.map((e, i) => (
              <ExperienceRowItem
                key={e.id}
                experience={e}
                selected={selectedIds.has(e.id)}
                expanded={expanded.has(e.id)}
                editingInline={inlineEditId === e.id}
                inlineValue={inlineValue}
                onInlineChange={setInlineValue}
                onInlineSave={() => saveInlineEdit(e)}
                onInlineCancel={() => setInlineEditId(null)}
                onStartInlineEdit={() => startInlineEdit(e)}
                onToggleSelect={() => toggleSelect(e.id)}
                onToggleExpand={() => toggleExpand(e.id)}
                onToggleCurrent={() => toggleCurrent(e)}
                canMoveUp={i > 0}
                canMoveDown={i < filtered.length - 1}
                onMoveUp={() => move(i, 'up')}
                onMoveDown={() => move(i, 'down')}
                onEdit={() => openEdit(e)}
                onDelete={() => remove(e.id, e.role)}
                deleting={deleting === e.id}
              />
            ))}
          </ul>
        )}
      </div>

      {/* Bulk action bar */}
      {selectedIds.size > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-40 mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-2xl">
          <p className="text-sm font-black text-[#0B1220]">
            {selectedIds.size} selected
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={bulkDelete}
              disabled={bulkBusy}
              className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-black text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
            >
              Delete selected
            </button>
            <button
              type="button"
              onClick={clearSelection}
              disabled={bulkBusy}
              className="rounded-lg px-3 py-1.5 text-xs font-bold text-slate-500 hover:text-[#0B1220]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Edit experience' : 'Add experience'}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm sm:items-center"
          onClick={closeModal}
        >
          <div
            className="fade-up relative my-8 w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00A9D6]">
                  {editingId ? 'Edit experience' : 'New experience'}
                </p>
                <h2 className="font-display mt-1 text-xl font-black tracking-tight text-[#0B1220]">
                  {editingId ? form.role || 'Untitled' : 'Add a new role'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220]"
                disabled={saving}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="space-y-5 px-6 py-6 sm:px-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Role title <span className="text-rose-500">*</span>
                  </span>
                  <input
                    autoFocus
                    value={form.role}
                    onChange={(e) => setField('role', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    placeholder="e.g. Founder & Web Developer"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Organization <span className="text-rose-500">*</span>
                  </span>
                  <input
                    value={form.organization}
                    onChange={(e) => setField('organization', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    placeholder="e.g. Stanley Tech Connect"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Start date <span className="text-rose-500">*</span>
                  </span>
                  <input
                    value={form.start_date}
                    onChange={(e) => setField('start_date', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    placeholder="e.g. October 2025 or 2024"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    End date
                  </span>
                  <input
                    value={form.end_date}
                    onChange={(e) => setField('end_date', e.target.value)}
                    disabled={form.is_current}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="e.g. 2025"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Location (optional)
                  </span>
                  <input
                    value={form.location}
                    onChange={(e) => setField('location', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    placeholder="e.g. Abuja, Nigeria"
                  />
                </label>
                <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F9FBFE] p-3">
                  <input
                    type="checkbox"
                    checked={form.is_current}
                    onChange={(e) => {
                      setField('is_current', e.target.checked);
                      if (e.target.checked) setField('end_date', '');
                    }}
                    className="h-4 w-4 rounded accent-[#00A9D6]"
                  />
                  <div>
                    <p className="text-sm font-black text-[#0B1220]">Current role</p>
                    <p className="text-[11px] text-slate-500">
                      Shows as "Present"
                    </p>
                  </div>
                </label>
              </div>

              {/* Period preview */}
              <div className="rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-xs text-slate-500">
                <span className="font-bold text-[#0B1220]">Public display: </span>
                {form.start_date || 'Start date'}
                {' – '}
                {form.is_current ? 'Present' : form.end_date || 'End date'}
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Description (short summary)
                </span>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setField('description', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm leading-7 text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="One-line summary of the role"
                />
              </label>

              {/* Bullets editor */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Responsibilities / bullets
                  </span>
                  <button
                    type="button"
                    onClick={addBullet}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#0B1220] transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
                  >
                    + Add bullet
                  </button>
                </div>
                <ul className="space-y-2">
                  {form.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div className="mt-1 flex flex-col gap-0.5">
                        <button
                          type="button"
                          onClick={() => moveBullet(i, 'up')}
                          disabled={i === 0}
                          aria-label="Move bullet up"
                          className="rounded p-0.5 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220] disabled:opacity-30"
                        >
                          <ArrowUpIcon className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveBullet(i, 'down')}
                          disabled={i === form.bullets.length - 1}
                          aria-label="Move bullet down"
                          className="rounded p-0.5 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220] disabled:opacity-30"
                        >
                          <ArrowDownIcon className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D2FF]" />
                      <input
                        value={b}
                        onChange={(e) => updateBullet(i, e.target.value)}
                        className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                        placeholder="e.g. Design and develop responsive websites"
                      />
                      <button
                        type="button"
                        onClick={() => removeBullet(i)}
                        aria-label="Remove bullet"
                        className="mt-1 rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        <CloseIcon />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Sort order
                </span>
                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) => setField('sort_order', Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                />
              </label>

              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                  <p className="leading-6">{formError}</p>
                </div>
              )}
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-slate-200 bg-[#F9FBFE] px-6 py-4 sm:flex-row sm:justify-end sm:gap-3">
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-slate-300 disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={save}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#00A9D6] disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Saving…
                  </>
                ) : editingId ? (
                  'Save changes'
                ) : (
                  'Add experience'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   ROW ITEM
============================================================ */

function ExperienceRowItem({
  experience,
  selected,
  expanded,
  editingInline,
  inlineValue,
  onInlineChange,
  onInlineSave,
  onInlineCancel,
  onStartInlineEdit,
  onToggleSelect,
  onToggleExpand,
  onToggleCurrent,
  canMoveUp,
  canMoveDown,
  onMoveUp,
  onMoveDown,
  onEdit,
  onDelete,
  deleting
}: {
  experience: ExperienceRow;
  selected: boolean;
  expanded: boolean;
  editingInline: boolean;
  inlineValue: string;
  onInlineChange: (v: string) => void;
  onInlineSave: () => void;
  onInlineCancel: () => void;
  onStartInlineEdit: () => void;
  onToggleSelect: () => void;
  onToggleExpand: () => void;
  onToggleCurrent: () => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onEdit: () => void;
  onDelete: () => void;
  deleting: boolean;
}) {
  const current = !experience.end_date;
  const period = experience.end_date
    ? `${experience.start_date} – ${experience.end_date}`
    : `${experience.start_date} – Present`;
  const bullets = experience.bullets ?? [];

  return (
    <li className={`px-5 py-4 sm:px-6 ${selected ? 'bg-[#E6FAFE]/50' : ''}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
        {/* Select checkbox + reorder */}
        <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:gap-1">
          <input
            type="checkbox"
            checked={selected}
            onChange={onToggleSelect}
            aria-label={`Select ${experience.role}`}
            className="h-4 w-4 rounded accent-[#00A9D6]"
          />
          <button
            type="button"
            onClick={onMoveUp}
            disabled={!canMoveUp}
            aria-label="Move up"
            className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ArrowUpIcon className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onMoveDown}
            disabled={!canMoveDown}
            aria-label="Move down"
            className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ArrowDownIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Dot */}
        <span
          className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
            current ? 'bg-[#00D2FF]' : 'bg-slate-300'
          }`}
        />

        {/* Info */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {editingInline ? (
              <>
                <input
                  autoFocus
                  value={inlineValue}
                  onChange={(e) => onInlineChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') onInlineSave();
                    if (e.key === 'Escape') onInlineCancel();
                  }}
                  className="min-w-0 flex-1 rounded-lg border border-[#00D2FF] bg-white px-2 py-1 text-sm font-black text-[#0B1220] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={onInlineSave}
                  className="rounded-md bg-[#00A9D6] px-2 py-1 text-[10px] font-black text-white"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={onInlineCancel}
                  className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-bold text-slate-500"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onDoubleClick={onStartInlineEdit}
                title="Double-click to rename"
                className="truncate text-left text-sm font-black text-[#0B1220] hover:text-[#00A9D6]"
              >
                {experience.role}
              </button>
            )}
            {current && (
              <span className="shrink-0 rounded-full border border-[#A5EEFB] bg-[#E6FAFE] px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#0092BC]">
                Current
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs font-semibold text-[#00A9D6]">
            {experience.organization}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            {period}
            {experience.location ? ` · ${experience.location}` : ''}
            {bullets.length > 0 && (
              <>
                {' · '}
                {bullets.length} {bullets.length === 1 ? 'bullet' : 'bullets'}
              </>
            )}
          </p>
          {experience.description && (
            <p className="mt-1 text-[11px] leading-5 text-slate-500 line-clamp-2">
              {experience.description}
            </p>
          )}

          {/* Expand/collapse bullets */}
          {bullets.length > 0 && (
            <div className="mt-2">
              <button
                type="button"
                onClick={onToggleExpand}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#00A9D6] hover:underline"
              >
                <ChevronIcon open={expanded} />
                {expanded ? 'Hide' : 'Show'} responsibilities
              </button>
              {expanded && (
                <ul className="mt-2 space-y-1 rounded-lg border border-slate-200 bg-[#F9FBFE] p-3">
                  {bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[11px] leading-5 text-slate-600"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#00D2FF]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleCurrent}
            title={current ? 'Mark as past' : 'Mark as current'}
            className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition ${
              current
                ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF] hover:text-[#0B1220]'
            }`}
          >
            {current ? 'Present' : 'Past'}
          </button>
          <button
            type="button"
            onClick={onEdit}
            aria-label="Edit"
            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-[#00D2FF] hover:text-[#0B1220]"
          >
            <EditIcon />
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={deleting}
            aria-label="Delete"
            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-rose-300 hover:text-rose-600 disabled:opacity-50"
          >
            {deleting ? (
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-rose-300 border-t-rose-600" />
            ) : (
              <TrashIcon />
            )}
          </button>
        </div>
      </div>
    </li>
  );
}

/* ============================================================
   EMPTY STATE
============================================================ */

function EmptyState({
  hasAny,
  onAdd,
  onClear
}: {
  hasAny: boolean;
  onAdd: () => void;
  onClear: () => void;
}) {
  return (
    <div className="p-10 text-center">
      <p className="font-display text-lg font-black text-[#0B1220]">
        {hasAny ? 'No experience matches' : 'No experience yet'}
      </p>
      <p className="mt-1 text-sm text-slate-500">
        {hasAny
          ? 'Try clearing filters or the search box.'
          : 'Add your first experience entry, or use the seed button to import your 7 default roles.'}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {hasAny ? (
          <button
            type="button"
            onClick={onClear}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-[#00D2FF]"
          >
            Clear filters
          </button>
        ) : (
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#00A9D6]"
          >
            <PlusIcon />
            Add your first role
          </button>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   STAT BOX
============================================================ */

function StatBox({
  label,
  value,
  accent = false
}: {
  label: string;
  value: number;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
        {label}
      </p>
      <p
        className={`font-display mt-1 text-2xl font-black ${
          accent ? 'text-[#00A9D6]' : 'text-[#0B1220]'
        }`}
      >
        {value}
      </p>
    </div>
  );
}

/* ============================================================
   HELPERS
============================================================ */

function extractYear(s: string): number {
  const m = s.match(/\d{4}/);
  return m ? Number(m[0]) : 0;
}