import { useEffect, useMemo, useRef, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../../services/supabase';
import { toast } from '../../utils/toast';

/* ============================================================
   TYPES
============================================================ */

interface GalleryRow {
  id: string;
  title: string;
  description: string;
  category: string;
  image_url: string;
  is_featured: boolean;
  is_placeholder: boolean;
  sort_order: number;
  created_at?: string;
}

const EMPTY_FORM = {
  title: '',
  description: '',
  category: 'Social Media Designs',
  image_url: '',
  is_featured: false,
  sort_order: 0
};

const DEFAULT_CATEGORIES = [
  'Social Media Designs',
  'Promotional Flyers',
  'Business Graphics',
  'Branding and Visual Identity',
  'Posters',
  'Certificates and Document Designs'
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

function ImageIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="1.5" />
      <path d="m21 15-4.5-4.5a2 2 0 0 0-2.8 0L3 21" />
    </svg>
  );
}

/* ============================================================
   PAGE
============================================================ */

export function AdminGallery() {
  const [items, setItems] = useState<GalleryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkBusy, setBulkBusy] = useState(false);

  const [newCatName, setNewCatName] = useState('');
  const [showNewCat, setShowNewCat] = useState(false);

  const imageRef = useRef<HTMLInputElement>(null);

  async function fetchGallery() {
    const { data } = await supabase
      .from('gallery_items')
      .select('*')
      .order('sort_order', { ascending: true });
    if (data) setItems(data as GalleryRow[]);
  }

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!isSupabaseConfigured) { setLoading(false); return; }
      const { data } = await supabase
        .from('gallery_items')
        .select('*')
        .order('sort_order', { ascending: true });
      if (!alive) return;
      if (data) setItems(data as GalleryRow[]);
      setLoading(false);
    })();
    return () => { alive = false; };
  }, []);

  /* Derive categories from existing items + defaults */
  const categories = useMemo(() => {
    const set = new Set<string>(DEFAULT_CATEGORIES);
    items.forEach((i) => i.category && set.add(i.category));
    return Array.from(set);
  }, [items]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((g) => {
      const matchCat = categoryFilter === 'all' || g.category === categoryFilter;
      const matchFeatured = !featuredOnly || g.is_featured;
      const matchSearch =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q);
      return matchCat && matchFeatured && matchSearch;
    });
  }, [items, search, categoryFilter, featuredOnly]);

  const counts = useMemo(
    () => ({
      total: items.length,
      featured: items.filter((i) => i.is_featured).length,
      published: items.filter((i) => i.image_url && !i.is_placeholder).length,
      categories: categories.filter((c) => items.some((i) => i.category === c)).length
    }),
    [items, categories]
  );

  /* ============ MODAL ============ */

  function openCreate() {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      category: categoryFilter === 'all' ? DEFAULT_CATEGORIES[0] : categoryFilter,
      sort_order: items.length + 1
    });
    setFormError(null);
    setShowNewCat(false);
    setNewCatName('');
    setModalOpen(true);
  }

  function openEdit(g: GalleryRow) {
    setEditingId(g.id);
    setForm({
      title: g.title,
      description: g.description ?? '',
      category: g.category,
      image_url: g.image_url ?? '',
      is_featured: g.is_featured,
      sort_order: g.sort_order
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

  async function uploadImage(file: File) {
    setFormError(null);
    setUploading(true);
    try {
      const ext = file.name.split('.').pop() ?? 'png';
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage
        .from('gallery')
        .upload(path, file, { upsert: true });
      if (error) throw error;
      const { data } = supabase.storage.from('gallery').getPublicUrl(path);
      setField('image_url', data.publicUrl);
      toast('Image uploaded');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Upload failed.';
      setFormError(msg);
    } finally {
      setUploading(false);
      if (imageRef.current) imageRef.current.value = '';
    }
  }

  async function save() {
    setFormError(null);
    const title = form.title.trim();
    if (!title) { setFormError('Title is required.'); return; }
    if (!form.image_url) { setFormError('Image is required — upload one.'); return; }

    setSaving(true);
    try {
      const payload = {
        title,
        description: form.description.trim(),
        category: form.category,
        image_url: form.image_url,
        is_featured: form.is_featured,
        is_placeholder: false,
        sort_order: form.sort_order
      };

      if (editingId) {
        const { error } = await supabase.from('gallery_items').update(payload).eq('id', editingId);
        if (error) throw error;
        toast('Design updated');
      } else {
        const { error } = await supabase.from('gallery_items').insert(payload);
        if (error) throw error;
        toast(`Added "${title}"`);
      }

      await fetchGallery();
      setModalOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Save failed.';
      setFormError(msg);
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string, title: string) {
    if (!confirm(`Delete design "${title}"?`)) return;
    setDeleting(id);
    try {
      const { error } = await supabase.from('gallery_items').delete().eq('id', id);
      if (error) throw error;
      setItems((list) => list.filter((g) => g.id !== id));
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      toast(`Deleted "${title}"`);
    } catch {
      toast('Delete failed', 'err');
    } finally {
      setDeleting(null);
    }
  }

  async function toggleFeatured(g: GalleryRow) {
    const next = !g.is_featured;
    setItems((list) => list.map((x) => (x.id === g.id ? { ...x, is_featured: next } : x)));
    const { error } = await supabase
      .from('gallery_items')
      .update({ is_featured: next })
      .eq('id', g.id);
    if (error) {
      setItems((list) => list.map((x) => (x.id === g.id ? { ...x, is_featured: !next } : x)));
      toast('Could not update featured', 'err');
    } else {
      toast(next ? `${g.title} → Featured` : `${g.title} → Not featured`);
    }
  }

  async function move(index: number, dir: 'up' | 'down') {
    const target = dir === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= filtered.length) return;
    const a = filtered[index];
    const b = filtered[target];
    try {
      const aOrd = a.sort_order;
      const bOrd = b.sort_order;
      if (aOrd === bOrd) {
        const max = Math.max(...items.map((x) => x.sort_order), 0);
        await supabase.from('gallery_items').update({ sort_order: max + 1 }).eq('id', a.id);
        await supabase.from('gallery_items').update({ sort_order: max + 2 }).eq('id', b.id);
      } else {
        await supabase.from('gallery_items').update({ sort_order: bOrd }).eq('id', a.id);
        await supabase.from('gallery_items').update({ sort_order: aOrd }).eq('id', b.id);
      }
      await fetchGallery();
    } catch {
      toast('Reorder failed', 'err');
    }
  }

  /* ============ BULK ============ */

  function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function selectAllVisible() {
    setSelectedIds(new Set(filtered.map((g) => g.id)));
  }

  function clearSelection() {
    setSelectedIds(new Set());
  }

  async function bulkDelete() {
    if (selectedIds.size === 0) return;
    if (!confirm(`Delete ${selectedIds.size} design(s)?`)) return;
    setBulkBusy(true);
    try {
      const ids = Array.from(selectedIds);
      const { error } = await supabase.from('gallery_items').delete().in('id', ids);
      if (error) throw error;
      await fetchGallery();
      setSelectedIds(new Set());
      toast(`Deleted ${ids.length} design(s)`);
    } catch {
      toast('Bulk delete failed', 'err');
    } finally {
      setBulkBusy(false);
    }
  }

  async function bulkFeature(value: boolean) {
    if (selectedIds.size === 0) return;
    setBulkBusy(true);
    try {
      const ids = Array.from(selectedIds);
      const { error } = await supabase
        .from('gallery_items')
        .update({ is_featured: value })
        .in('id', ids);
      if (error) throw error;
      await fetchGallery();
      setSelectedIds(new Set());
      toast(`${ids.length} design(s) ${value ? 'featured' : 'unfeatured'}`);
    } catch {
      toast('Bulk update failed', 'err');
    } finally {
      setBulkBusy(false);
    }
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
            Graphics Gallery
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Upload and manage design work shown on the public Graphics page.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 self-start rounded-xl bg-[#0B1220] px-4 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#00A9D6]"
        >
          <PlusIcon />
          Upload design
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatBox label="Total designs" value={counts.total} accent />
        <StatBox label="Published" value={counts.published} />
        <StatBox label="Featured" value={counts.featured} />
        <StatBox label="Categories used" value={counts.categories} />
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
              categoryFilter === 'all'
                ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF]/60'
            }`}
          >
            All ({items.length})
          </button>
          {categories.map((cat) => {
            const cnt = items.filter((i) => i.category === cat).length;
            if (cnt === 0 && categoryFilter !== cat) return null;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                  categoryFilter === cat
                    ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF]/60'
                }`}
              >
                {cat} ({cnt})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-bold text-slate-600">
            <input
              type="checkbox"
              checked={featuredOnly}
              onChange={(e) => setFeaturedOnly(e.target.checked)}
              className="h-3.5 w-3.5 accent-[#00A9D6]"
            />
            Featured only
          </label>

          <div className="relative w-full sm:w-56">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <SearchIcon />
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search designs…"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-[#0B1220] placeholder-slate-400 focus:border-[#00D2FF] focus:outline-none"
              aria-label="Search gallery"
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

      {/* Grid */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-square animate-pulse rounded-2xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-lg font-black text-[#0B1220]">
            {items.length === 0 ? 'No designs yet' : 'No designs match'}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {items.length === 0
              ? 'Upload your first design to start building the graphics gallery.'
              : 'Try clearing filters or the search box.'}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {items.length === 0 ? (
              <button
                type="button"
                onClick={openCreate}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#00A9D6]"
              >
                <PlusIcon />
                Upload your first design
              </button>
            ) : (
              <button
                type="button"
                onClick={() => { setSearch(''); setCategoryFilter('all'); setFeaturedOnly(false); }}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-[#00D2FF]"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((g, i) => (
            <GalleryCard
              key={g.id}
              item={g}
              selected={selectedIds.has(g.id)}
              canMoveUp={i > 0}
              canMoveDown={i < filtered.length - 1}
              onToggleSelect={() => toggleSelect(g.id)}
              onMoveUp={() => move(i, 'up')}
              onMoveDown={() => move(i, 'down')}
              onToggleFeatured={() => toggleFeatured(g)}
              onEdit={() => openEdit(g)}
              onDelete={() => remove(g.id, g.title)}
              deleting={deleting === g.id}
            />
          ))}
        </div>
      )}

      {/* Bulk action bar */}
      {selectedIds.size > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-40 mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-2xl">
          <p className="text-sm font-black text-[#0B1220]">
            {selectedIds.size} selected
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => bulkFeature(true)}
              disabled={bulkBusy}
              className="rounded-lg border border-[#00D2FF]/50 bg-[#E6FAFE] px-3 py-1.5 text-xs font-black text-[#0092BC] transition hover:bg-[#d3f5fd] disabled:opacity-50"
            >
              Feature
            </button>
            <button
              type="button"
              onClick={() => bulkFeature(false)}
              disabled={bulkBusy}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-black text-slate-600 transition hover:border-slate-300 disabled:opacity-50"
            >
              Unfeature
            </button>
            <button
              type="button"
              onClick={bulkDelete}
              disabled={bulkBusy}
              className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-black text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
            >
              Delete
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
          aria-label={editingId ? 'Edit design' : 'Upload design'}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm sm:items-center"
          onClick={closeModal}
        >
          <div
            className="fade-up relative my-8 w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00A9D6]">
                  {editingId ? 'Edit design' : 'Upload design'}
                </p>
                <h2 className="font-display mt-1 text-xl font-black tracking-tight text-[#0B1220]">
                  {editingId ? form.title || 'Untitled' : 'Add a new design'}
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
              {/* Image first — required */}
              <div>
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Design image <span className="text-rose-500">*</span>
                </span>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                  {form.image_url ? (
                    <img
                      src={form.image_url}
                      alt=""
                      className="h-28 w-28 shrink-0 rounded-xl border border-slate-200 object-cover"
                    />
                  ) : (
                    <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-slate-400">
                      <ImageIcon className="h-6 w-6" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <input
                      ref={imageRef}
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
                      JPG/PNG · square recommended (e.g. 1080×1080).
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

              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Title <span className="text-rose-500">*</span>
                </span>
                <input
                  autoFocus
                  value={form.title}
                  onChange={(e) => setField('title', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="e.g. Event Flyer — Concert Series"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Description
                </span>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setField('description', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm leading-7 text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="Optional — what is this design for?"
                />
              </label>

              {/* Category select + inline new */}
              <div>
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Category
                </span>

                {!showNewCat ? (
                  <div className="flex items-center gap-2">
                    <select
                      value={form.category}
                      onChange={(e) => setField('category', e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    >
                      {categories.map((c) => (
                        <option key={c} value={c}>
                          {c}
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
                        if (e.key === 'Enter' && newCatName.trim()) {
                          e.preventDefault();
                          setField('category', newCatName.trim());
                          setNewCatName('');
                          setShowNewCat(false);
                        }
                      }}
                      placeholder="New category name"
                      className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newCatName.trim()) return;
                        setField('category', newCatName.trim());
                        setNewCatName('');
                        setShowNewCat(false);
                      }}
                      className="shrink-0 rounded-xl bg-[#00A9D6] px-3 py-3 text-xs font-black text-white transition hover:bg-[#008FBF]"
                    >
                      Use
                    </button>
                    <button
                      type="button"
                      onClick={() => { setShowNewCat(false); setNewCatName(''); }}
                      className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-3 text-xs font-bold text-slate-500"
                    >
                      Cancel
                    </button>
                  </div>
                )}
                {showNewCat && (
                  <p className="mt-1 text-[11px] text-slate-400">
                    New categories are added when you save this design.
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F9FBFE] p-3">
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) => setField('is_featured', e.target.checked)}
                    className="h-4 w-4 rounded accent-[#00A9D6]"
                  />
                  <div>
                    <p className="text-sm font-black text-[#0B1220]">Featured design</p>
                    <p className="text-[11px] text-slate-500">
                      Shows higher in the gallery
                    </p>
                  </div>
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
                  'Upload design'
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
   CARD
============================================================ */

function GalleryCard({
  item,
  selected,
  canMoveUp,
  canMoveDown,
  onToggleSelect,
  onMoveUp,
  onMoveDown,
  onToggleFeatured,
  onEdit,
  onDelete,
  deleting
}: {
  item: GalleryRow;
  selected: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onToggleSelect: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onToggleFeatured: () => void;
  onEdit: () => void;
  onDelete: () => void;
  deleting: boolean;
}) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border bg-white shadow-xs transition ${
        selected ? 'border-[#00D2FF] ring-2 ring-[#00D2FF]/30' : 'border-slate-200 hover:border-[#00D2FF]/50'
      }`}
    >
      {/* Visual */}
      <div className="relative aspect-square overflow-hidden bg-[#0B1220]">
        {item.image_url ? (
          <img src={item.image_url} alt={item.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#00D2FF]">
            <ImageIcon className="h-10 w-10" />
          </div>
        )}

        {/* Top-left checkbox */}
        <label className="absolute left-3 top-3 inline-flex cursor-pointer items-center">
          <input
            type="checkbox"
            checked={selected}
            onChange={onToggleSelect}
            aria-label={`Select ${item.title}`}
            className="h-4 w-4 rounded accent-[#00A9D6]"
          />
        </label>

        {/* Top-right actions */}
        <div className="absolute right-3 top-3 flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleFeatured}
            title={item.is_featured ? 'Unfeature' : 'Feature'}
            className={`rounded-lg border px-2 py-1 text-[11px] font-bold transition ${
              item.is_featured
                ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                : 'border-white/30 bg-black/40 text-white backdrop-blur hover:bg-black/60'
            }`}
          >
            ★
          </button>
        </div>

        {/* Bottom row: reorder */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
          <button
            type="button"
            onClick={onMoveUp}
            disabled={!canMoveUp}
            aria-label="Move up"
            className="rounded-lg border border-white/20 bg-black/40 p-1.5 text-white backdrop-blur transition hover:bg-black/60 disabled:opacity-30"
          >
            <ArrowUpIcon className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onMoveDown}
            disabled={!canMoveDown}
            aria-label="Move down"
            className="rounded-lg border border-white/20 bg-black/40 p-1.5 text-white backdrop-blur transition hover:bg-black/60 disabled:opacity-30"
          >
            <ArrowDownIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#00A9D6]">
          {item.category}
        </p>
        <h3 className="font-display mt-1 text-sm font-black leading-tight tracking-tight text-[#0B1220]">
          {item.title}
        </h3>
        {item.description && (
          <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-slate-500">
            {item.description}
          </p>
        )}

        <div className="mt-3 flex items-center justify-end gap-1.5 border-t border-slate-100 pt-3">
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
    </article>
  );
}

/* ============================================================
   STAT BOX
============================================================ */

function StatBox({ label, value, accent = false }: { label: string; value: number; accent?: boolean }) {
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