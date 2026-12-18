import { useEffect, useMemo, useRef, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../../services/supabase';
import { FREELANCE_WEBSITES } from '../../hooks/useContent';

/* ============================================================
   TYPES
============================================================ */

type ProjectStatus = 'published' | 'in_development' | 'draft';

interface ProjectRow {
  id: string;
  title: string;
  slug: string;
  description: string;
  category_id: number | null;
  technologies: string[];
  status: ProjectStatus;
  is_featured: boolean;
  live_url: string | null;
  repo_url: string | null;
  image_url: string | null;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

interface CategoryRow {
  id: number;
  name: string;
  slug: string;
}

/* ============================================================
   HELPERS
============================================================ */

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

const STATUS_LABELS: Record<ProjectStatus, string> = {
  published: 'Published',
  in_development: 'In development',
  draft: 'Draft'
};

const STATUS_STYLES: Record<ProjectStatus, string> = {
  published: 'border-[#A5EEFB] bg-[#E6FAFE] text-[#0092BC]',
  in_development: 'border-amber-200 bg-amber-50 text-amber-700',
  draft: 'border-slate-200 bg-slate-100 text-slate-600'
};

const EMPTY_FORM = {
  title: '',
  slug: '',
  description: '',
  category_id: null as number | null,
  technologies: '',
  status: 'draft' as ProjectStatus,
  is_featured: false,
  live_url: '',
  repo_url: '',
  image_url: '',
  sort_order: 0
};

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

/* ============================================================
   PAGE
============================================================ */

export function AdminProjects() {
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ProjectStatus>('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  const [newCatName, setNewCatName] = useState('');
  const [showNewCat, setShowNewCat] = useState(false);
  const [creatingCat, setCreatingCat] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  async function fetchProjects() {
    const { data } = await supabase
      .from('projects')
      .select('id, title, slug, description, category_id, technologies, status, is_featured, live_url, repo_url, image_url, sort_order, created_at, updated_at')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });
    if (data) setProjects(data as ProjectRow[]);
  }

  async function fetchCategories() {
    const { data } = await supabase
      .from('project_categories')
      .select('id, name, slug')
      .order('name');
    if (data) setCategories(data as CategoryRow[]);
  }

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!isSupabaseConfigured) { setLoading(false); return; }

      const [p, c] = await Promise.all([
        supabase
          .from('projects')
          .select('id, title, slug, description, category_id, technologies, status, is_featured, live_url, repo_url, image_url, sort_order, created_at, updated_at')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
        supabase.from('project_categories').select('id, name, slug').order('name')
      ]);

      if (!alive) return;
      if (p.data) setProjects(p.data as ProjectRow[]);
      if (c.data) setCategories(c.data as CategoryRow[]);
      setLoading(false);
    })();
    return () => { alive = false; };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const matchStatus = statusFilter === 'all' || p.status === statusFilter;
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [projects, search, statusFilter]);

  const counts = useMemo(
    () => ({
      all: projects.length,
      published: projects.filter((p) => p.status === 'published').length,
      in_development: projects.filter((p) => p.status === 'in_development').length,
      draft: projects.filter((p) => p.status === 'draft').length
    }),
    [projects]
  );

  function openCreate() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, sort_order: projects.length + 1 });
    setFormError(null);
    setShowNewCat(false);
    setNewCatName('');
    setModalOpen(true);
  }

  function openEdit(p: ProjectRow) {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      description: p.description,
      category_id: p.category_id,
      technologies: p.technologies.join(', '),
      status: p.status,
      is_featured: p.is_featured,
      live_url: p.live_url ?? '',
      repo_url: p.repo_url ?? '',
      image_url: p.image_url ?? '',
      sort_order: p.sort_order
    });
    setFormError(null);
    setShowNewCat(false);
    setNewCatName('');
    setModalOpen(true);
  }

  function closeModal() {
    if (saving || uploading) return;
    setModalOpen(false);
  }

  function setField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function onTitleChange(v: string) {
    setField('title', v);
    if (!editingId) setField('slug', slugify(v));
  }

  async function createCategory() {
    const name = newCatName.trim();
    if (!name) return;
    setCreatingCat(true);
    setFormError(null);
    try {
      const slug = slugify(name);
      const { data, error } = await supabase
        .from('project_categories')
        .insert({ name, slug })
        .select('id, name, slug')
        .single();
      if (error) throw error;
      if (data) {
        setCategories((list) =>
          [...list, data as CategoryRow].sort((a, b) => a.name.localeCompare(b.name))
        );
        setField('category_id', (data as CategoryRow).id);
      }
      setNewCatName('');
      setShowNewCat(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Could not create category';
      setFormError(msg);
    } finally {
      setCreatingCat(false);
    }
  }

  async function uploadImage(file: File) {
    setFormError(null);
    setUploading(true);
    try {
      const ext = file.name.split('.').pop() ?? 'png';
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage.from('projects').upload(path, file, { upsert: true });
      if (error) throw error;
      const { data } = supabase.storage.from('projects').getPublicUrl(path);
      setField('image_url', data.publicUrl);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Upload failed.';
      setFormError(msg);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  async function save() {
    setFormError(null);
    const title = form.title.trim();
    const slug = form.slug.trim() || slugify(title);
    if (!title) { setFormError('Title is required.'); return; }
    if (!slug) { setFormError('Slug is required.'); return; }

    const duplicate = projects.find(
      (p) => p.slug === slug && p.id !== editingId
    );
    if (duplicate) {
      setFormError(
        `The slug "${slug}" is already used by "${duplicate.title}". Try adding a number (e.g. ${slug}-2).`
      );
      return;
    }

    setSaving(true);
    try {
      const techArray = form.technologies
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const payload = {
        title,
        slug,
        description: form.description.trim(),
        category_id: form.category_id,
        technologies: techArray,
        status: form.status,
        is_featured: form.is_featured,
        live_url: form.live_url.trim() || null,
        repo_url: form.repo_url.trim() || null,
        image_url: form.image_url.trim() || null,
        sort_order: form.sort_order
      };

      if (editingId) {
        const { error } = await supabase.from('projects').update(payload).eq('id', editingId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('projects').insert(payload);
        if (error) throw error;
      }

      await fetchProjects();
      setModalOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Save failed.';
      setFormError(msg);
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string, title: string) {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
      setProjects((list) => list.filter((p) => p.id !== id));
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Delete failed.';
      alert(msg);
    } finally {
      setDeleting(null);
    }
  }

  async function toggleFeatured(p: ProjectRow) {
    const next = !p.is_featured;
    setProjects((list) => list.map((x) => (x.id === p.id ? { ...x, is_featured: next } : x)));
    const { error } = await supabase
      .from('projects')
      .update({ is_featured: next })
      .eq('id', p.id);
    if (error) {
      setProjects((list) => list.map((x) => (x.id === p.id ? { ...x, is_featured: !next } : x)));
      alert(error.message);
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
        const maxOrder = Math.max(...projects.map((x) => x.sort_order), 0);
        await supabase.from('projects').update({ sort_order: maxOrder + 1 }).eq('id', a.id);
        await supabase.from('projects').update({ sort_order: maxOrder + 2 }).eq('id', b.id);
      } else {
        await supabase.from('projects').update({ sort_order: bOrder }).eq('id', a.id);
        await supabase.from('projects').update({ sort_order: aOrder }).eq('id', b.id);
      }
      await fetchProjects();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Reorder failed.';
      alert(msg);
    }
  }

  async function seedFreelance() {
    if (projects.length > 0) return;
    setSeeding(true);
    try {
      // Ensure category exists
      let catId: number | null = null;
      const existingCat = categories.find((c) => c.name === 'Freelance Websites');
      if (existingCat) {
        catId = existingCat.id;
      } else {
        const { data, error } = await supabase
          .from('project_categories')
          .insert({ name: 'Freelance Websites', slug: 'freelance-websites' })
          .select('id, name, slug')
          .single();
        if (error && error.code !== '23505') throw error;
        if (data) {
          catId = (data as CategoryRow).id;
          await fetchCategories();
        }
      }

      const rows = FREELANCE_WEBSITES.map((title, i) => ({
        title,
        slug: `${slugify(title)}-${i + 1}`,
        description: 'Freelance student project website developed and tested locally using XAMPP.',
        category_id: catId,
        technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
        status: 'draft' as ProjectStatus,
        is_featured: false,
        live_url: null,
        repo_url: null,
        image_url: null,
        sort_order: i + 1
      }));

      const { error } = await supabase.from('projects').insert(rows);
      if (error) throw error;

      await fetchProjects();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Seed failed.';
      alert(msg);
    } finally {
      setSeeding(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#00A9D6]">
            Content
          </p>
          <h1 className="font-display mt-1 text-2xl font-black tracking-tight text-[#0B1220] sm:text-3xl">
            Projects
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Manage the projects shown on the public portfolio.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {projects.length === 0 && !loading && (
            <button
              type="button"
              onClick={seedFreelance}
              disabled={seeding}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-[#00D2FF] disabled:opacity-60"
            >
              {seeding ? 'Seeding…' : 'Seed 15 freelance websites'}
            </button>
          )}
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#00A9D6]"
          >
            <PlusIcon />
            Add project
          </button>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(['all', 'published', 'in_development', 'draft'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                statusFilter === s
                  ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF]/60 hover:text-[#0B1220]'
              }`}
            >
              {s === 'all' ? 'All' : STATUS_LABELS[s]}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                  statusFilter === s
                    ? 'bg-[#0B1220]/10 text-[#0B1220]'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {counts[s]}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon />
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-[#0B1220] placeholder-slate-400 focus:border-[#00D2FF] focus:outline-none"
            aria-label="Search projects"
          />
        </div>
      </div>

      {/* List */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        {loading ? (
          <div className="space-y-3 p-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            hasProjects={projects.length > 0}
            onAdd={openCreate}
            onClear={() => { setSearch(''); setStatusFilter('all'); }}
          />
        ) : (
          <ul className="divide-y divide-slate-100">
            {filtered.map((p, i) => (
              <ProjectRowItem
                key={p.id}
                project={p}
                categories={categories}
                deleting={deleting === p.id}
                canMoveUp={i > 0}
                canMoveDown={i < filtered.length - 1}
                onMoveUp={() => move(i, 'up')}
                onMoveDown={() => move(i, 'down')}
                onEdit={() => openEdit(p)}
                onDelete={() => remove(p.id, p.title)}
                onToggleFeatured={() => toggleFeatured(p)}
              />
            ))}
          </ul>
        )}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Edit project' : 'Add project'}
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
                  {editingId ? 'Edit project' : 'New project'}
                </p>
                <h2 className="font-display mt-1 text-xl font-black tracking-tight text-[#0B1220]">
                  {editingId ? form.title || 'Untitled' : 'Add a new project'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220]"
                disabled={saving || uploading}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="space-y-5 px-6 py-6 sm:px-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Title <span className="text-rose-500">*</span>
                  </span>
                  <input
                    value={form.title}
                    onChange={(e) => onTitleChange(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    placeholder="e.g. Stanley Tech Connect"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Slug
                  </span>
                  <input
                    value={form.slug}
                    onChange={(e) => setField('slug', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    placeholder="stanley-tech-connect"
                  />
                  <p className="mt-1 text-[11px] text-slate-400">
                    Auto-generated from title; must be unique.
                  </p>
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Description
                </span>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setField('description', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm leading-7 text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="Short summary of what this project is and does."
                />
              </label>

              {/* Category + inline new category */}
              <div>
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Category
                </span>

                {!showNewCat ? (
                  <div className="flex items-center gap-2">
                    <select
                      value={form.category_id ?? ''}
                      onChange={(e) =>
                        setField('category_id', e.target.value ? Number(e.target.value) : null)
                      }
                      className="flex-1 rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    >
                      <option value="">— Select —</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setShowNewCat(true)}
                      className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-3 text-xs font-bold text-[#0B1220] transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
                    >
                      + New
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <input
                      autoFocus
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          createCategory();
                        }
                      }}
                      placeholder="Category name"
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={createCategory}
                      disabled={creatingCat || !newCatName.trim()}
                      className="shrink-0 rounded-xl bg-[#00A9D6] px-3 py-3 text-xs font-black text-white transition hover:bg-[#008FBF] disabled:opacity-60"
                    >
                      {creatingCat ? '…' : 'Save'}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setShowNewCat(false); setNewCatName(''); }}
                      className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-3 text-xs font-bold text-slate-500 transition hover:border-slate-300"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Status
                  </span>
                  <select
                    value={form.status}
                    onChange={(e) => setField('status', e.target.value as ProjectStatus)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  >
                    <option value="draft">Draft</option>
                    <option value="in_development">In development</option>
                    <option value="published">Published</option>
                  </select>
                </label>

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

                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Live URL
                  </span>
                  <input
                    type="url"
                    value={form.live_url}
                    onChange={(e) => setField('live_url', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    placeholder="https://…"
                  />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Technologies (comma-separated)
                  </span>
                  <input
                    value={form.technologies}
                    onChange={(e) => setField('technologies', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    placeholder="React, TypeScript, Supabase"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Repo URL
                  </span>
                  <input
                    type="url"
                    value={form.repo_url}
                    onChange={(e) => setField('repo_url', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    placeholder="https://github.com/…"
                  />
                </label>
              </div>

              <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F9FBFE] p-3">
                <input
                  type="checkbox"
                  checked={form.is_featured}
                  onChange={(e) => setField('is_featured', e.target.checked)}
                  className="h-4 w-4 rounded accent-[#00A9D6]"
                />
                <div>
                  <p className="text-sm font-black text-[#0B1220]">Featured project</p>
                  <p className="text-[11px] text-slate-500">
                    Featured projects show first on the home page.
                  </p>
                </div>
              </label>

              {/* Image upload */}
              <div>
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Screenshot
                </span>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                  {form.image_url ? (
                    <img
                      src={form.image_url}
                      alt="Project screenshot"
                      className="h-24 w-40 shrink-0 rounded-xl border border-slate-200 object-cover"
                    />
                  ) : (
                    <div className="flex h-24 w-40 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      No image
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) uploadImage(f);
                      }}
                      className="block w-full text-xs text-slate-500 file:mr-2 file:rounded-lg file:border-0 file:bg-[#0B1220] file:px-3 file:py-2 file:text-xs file:font-bold file:text-white hover:file:bg-[#00A9D6]"
                      disabled={uploading}
                    />
                    {uploading && (
                      <p className="mt-1.5 text-xs font-semibold text-[#00A9D6]">Uploading…</p>
                    )}
                    <p className="mt-1.5 text-[11px] text-slate-400">
                      JPG/PNG · max ~2 MB.
                    </p>
                    {form.image_url && (
                      <button
                        type="button"
                        onClick={() => setField('image_url', '')}
                        className="mt-2 text-[11px] font-bold text-rose-600 hover:underline"
                      >
                        Remove image
                      </button>
                    )}
                  </div>
                </div>
              </div>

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
                disabled={saving || uploading}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-slate-300 disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={save}
                disabled={saving || uploading}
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
                  'Create project'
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

function ProjectRowItem({
  project,
  categories,
  deleting,
  canMoveUp,
  canMoveDown,
  onMoveUp,
  onMoveDown,
  onEdit,
  onDelete,
  onToggleFeatured
}: {
  project: ProjectRow;
  categories: CategoryRow[];
  deleting: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onToggleFeatured: () => void;
}) {
  const cat = categories.find((c) => c.id === project.category_id);

  return (
    <li className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-6">
      {/* Reorder buttons */}
      <div className="flex shrink-0 items-center gap-1 sm:flex-col sm:gap-0.5">
        <button
          type="button"
          onClick={onMoveUp}
          disabled={!canMoveUp}
          aria-label="Move up"
          title="Move up"
          className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ArrowUpIcon className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onMoveDown}
          disabled={!canMoveDown}
          aria-label="Move down"
          title="Move down"
          className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ArrowDownIcon className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Image */}
      <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-[#0B1220]">
        {project.image_url ? (
          <img src={project.image_url} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-black text-[#00D2FF]">
            {project.title.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate text-sm font-black text-[#0B1220]">{project.title}</p>
          <span
            className={`shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-black uppercase tracking-wider ${
              STATUS_STYLES[project.status]
            }`}
          >
            {STATUS_LABELS[project.status]}
          </span>
          {project.is_featured && (
            <span className="shrink-0 rounded-full border border-[#00D2FF]/40 bg-[#E6FAFE] px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#0092BC]">
              Featured
            </span>
          )}
        </div>
        <p className="mt-0.5 truncate text-xs text-slate-500">
          {cat?.name ?? 'Uncategorised'}
          {project.technologies.length > 0 ? ` · ${project.technologies.join(', ')}` : ''}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1.5 sm:shrink-0">
        <button
          type="button"
          onClick={onToggleFeatured}
          title={project.is_featured ? 'Unfeature' : 'Feature'}
          className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition ${
            project.is_featured
              ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
              : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF] hover:text-[#0B1220]'
          }`}
        >
          ★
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
    </li>
  );
}

/* ============================================================
   EMPTY STATE
============================================================ */

function EmptyState({
  hasProjects,
  onAdd,
  onClear
}: {
  hasProjects: boolean;
  onAdd: () => void;
  onClear: () => void;
}) {
  return (
    <div className="p-10 text-center">
      <p className="font-display text-lg font-black text-[#0B1220]">
        {hasProjects ? 'No projects match' : 'No projects yet'}
      </p>
      <p className="mt-1 text-sm text-slate-500">
        {hasProjects
          ? 'Try a different status filter or clear the search.'
          : 'Add your first project or use the seed button to import all 15 freelance websites as drafts.'}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {hasProjects ? (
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
            Add your first project
          </button>
        )}
      </div>
    </div>
  );
}