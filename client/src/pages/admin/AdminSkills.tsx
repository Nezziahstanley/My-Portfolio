import { useEffect, useMemo, useRef, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../../services/supabase';
import { toast } from '../../utils/toast';

/* ============================================================
   TYPES
============================================================ */

type SkillLevel = 'foundational' | 'working' | 'strong';

interface SkillRow {
  id: string;
  name: string;
  category_id: number | null;
  level: SkillLevel;
  sort_order: number;
}

interface CategoryRow {
  id: number;
  name: string;
  sort_order: number;
}

const LEVEL_LABELS: Record<SkillLevel, string> = {
  foundational: 'Foundational',
  working: 'Working',
  strong: 'Strong practical'
};

const LEVEL_STYLES: Record<SkillLevel, string> = {
  foundational: 'border-slate-200 bg-slate-100 text-slate-600',
  working: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]',
  strong: 'border-[#A5EEFB] bg-[#E6FAFE] text-[#0092BC]'
};

const LEVEL_DOTS: Record<SkillLevel, string> = {
  foundational: 'bg-slate-400',
  working: 'bg-[#2563EB]',
  strong: 'bg-[#00A9D6]'
};

const LEVELS: SkillLevel[] = ['strong', 'working', 'foundational'];

const EMPTY_FORM = {
  name: '',
  category_id: null as number | null,
  level: 'working' as SkillLevel,
  sort_order: 0
};

/* Default categories & skills from your brief — used by "Seed" button */
const DEFAULT_CATEGORIES = [
  'Soft Skills',
  'Technical Proficiency',
  'Graphics and Creative Design',
  'Administrative and Productivity'
];

const DEFAULT_SKILLS_MAP: Record<string, { name: string; level: SkillLevel }[]> = {
  'Soft Skills': [
    { name: 'Time Management', level: 'working' },
    { name: 'Attention to Detail', level: 'working' },
    { name: 'Communication', level: 'working' },
    { name: 'Problem-Solving', level: 'working' },
    { name: 'Adaptability', level: 'working' },
    { name: 'Team Collaboration', level: 'working' }
  ],
  'Technical Proficiency': [
    { name: 'HTML5', level: 'strong' },
    { name: 'CSS3', level: 'strong' },
    { name: 'JavaScript', level: 'strong' },
    { name: 'React', level: 'working' },
    { name: 'TypeScript', level: 'working' },
    { name: 'Tailwind CSS', level: 'working' },
    { name: 'Node.js', level: 'working' },
    { name: 'PHP', level: 'strong' },
    { name: 'MySQL', level: 'strong' },
    { name: 'Supabase', level: 'working' },
    { name: 'PostgreSQL', level: 'working' },
    { name: 'Git and GitHub', level: 'working' },
    { name: 'Website Deployment and Maintenance', level: 'working' },
    { name: 'Database Management', level: 'working' },
    { name: 'Microsoft Office', level: 'working' },
    { name: 'Google Workspace', level: 'working' }
  ],
  'Graphics and Creative Design': [
    { name: 'Canva Design', level: 'strong' },
    { name: 'CorelDRAW', level: 'working' },
    { name: 'Microsoft Publisher', level: 'working' },
    { name: 'Digital Content Design', level: 'working' },
    { name: 'Visual Communication', level: 'working' }
  ],
  'Administrative and Productivity': [
    { name: 'Data Entry', level: 'strong' },
    { name: 'Internet Research', level: 'strong' },
    { name: 'Document Preparation', level: 'working' },
    { name: 'Email Management', level: 'working' },
    { name: 'Customer Service', level: 'working' },
    { name: 'Administrative Support', level: 'working' },
    { name: 'Records Management', level: 'working' },
    { name: 'Basic Data Analysis', level: 'working' },
    { name: 'Spreadsheet Management', level: 'working' }
  ]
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

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
    </svg>
  );
}

/* ============================================================
   PAGE
============================================================ */

export function AdminSkills() {
  const [skills, setSkills] = useState<SkillRow[]>([]);
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<number | 'all'>('all');
  const [sortBy, setSortBy] = useState<'order' | 'name' | 'level'>('order');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  const [newCatName, setNewCatName] = useState('');
  const [showNewCat, setShowNewCat] = useState(false);
  const [creatingCat, setCreatingCat] = useState(false);

  /* Category manager panel */
  const [catManagerOpen, setCatManagerOpen] = useState(false);
  const [catEditId, setCatEditId] = useState<number | null>(null);
  const [catEditName, setCatEditName] = useState('');
  const [catBusy, setCatBusy] = useState(false);

  /* Bulk selection */
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkBusy, setBulkBusy] = useState(false);

  async function fetchSkills() {
    const { data } = await supabase
      .from('skills')
      .select('id, name, category_id, level, sort_order')
      .order('sort_order', { ascending: true });
    if (data) setSkills(data as SkillRow[]);
  }

  async function fetchCategories() {
    const { data } = await supabase
      .from('skill_categories')
      .select('id, name, sort_order')
      .order('sort_order');
    if (data) setCategories(data as CategoryRow[]);
  }

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!isSupabaseConfigured) { setLoading(false); return; }

      const [s, c] = await Promise.all([
        supabase.from('skills').select('id, name, category_id, level, sort_order').order('sort_order'),
        supabase.from('skill_categories').select('id, name, sort_order').order('sort_order')
      ]);

      if (!alive) return;
      if (s.data) setSkills(s.data as SkillRow[]);
      if (c.data) setCategories(c.data as CategoryRow[]);
      setLoading(false);
    })();
    return () => { alive = false; };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = skills;

    if (categoryFilter !== 'all') {
      list = list.filter((s) => s.category_id === categoryFilter);
    }
    if (q) {
      list = list.filter((s) => s.name.toLowerCase().includes(q));
    }

    if (sortBy === 'name') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'level') {
      const order: Record<SkillLevel, number> = { strong: 0, working: 1, foundational: 2 };
      list = [...list].sort((a, b) => order[a.level] - order[b.level]);
    } else {
      list = [...list].sort((a, b) => a.sort_order - b.sort_order);
    }

    return list;
  }, [skills, search, categoryFilter, sortBy]);

  const counts = useMemo(
    () => ({
      total: skills.length,
      strong: skills.filter((s) => s.level === 'strong').length,
      working: skills.filter((s) => s.level === 'working').length,
      foundational: skills.filter((s) => s.level === 'foundational').length
    }),
    [skills]
  );

  const grouped = useMemo(() => {
    const map = new Map<number | null, SkillRow[]>();
    for (const s of filtered) {
      if (!map.has(s.category_id)) map.set(s.category_id, []);
      map.get(s.category_id)!.push(s);
    }
    return Array.from(map.entries()).sort((a, b) => {
      const catA = categories.find((c) => c.id === a[0]);
      const catB = categories.find((c) => c.id === b[0]);
      return (catA?.sort_order ?? 999) - (catB?.sort_order ?? 999);
    });
  }, [filtered, categories]);

  function openCreate() {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      category_id: categoryFilter === 'all' ? null : categoryFilter,
      sort_order: skills.length + 1
    });
    setFormError(null);
    setShowNewCat(false);
    setNewCatName('');
    setModalOpen(true);
  }

  function openEdit(s: SkillRow) {
    setEditingId(s.id);
    setForm({
      name: s.name,
      category_id: s.category_id,
      level: s.level,
      sort_order: s.sort_order
    });
    setFormError(null);
    setShowNewCat(false);
    setNewCatName('');
    setModalOpen(true);
  }

  function closeModal() {
    if (saving) return;
    setModalOpen(false);
  }

  function setField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function createCategory() {
    const name = newCatName.trim();
    if (!name) return;
    if (categories.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
      setFormError('A category with that name already exists.');
      return;
    }
    setCreatingCat(true);
    setFormError(null);
    try {
      const maxOrder = Math.max(...categories.map((c) => c.sort_order), 0);
      const { data, error } = await supabase
        .from('skill_categories')
        .insert({ name, sort_order: maxOrder + 1 })
        .select('id, name, sort_order')
        .single();
      if (error) throw error;
      if (data) {
        setCategories((list) =>
          [...list, data as CategoryRow].sort((a, b) => a.sort_order - b.sort_order)
        );
        setField('category_id', (data as CategoryRow).id);
      }
      setNewCatName('');
      setShowNewCat(false);
      toast(`Category "${name}" created`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Could not create category';
      setFormError(msg);
    } finally {
      setCreatingCat(false);
    }
  }

  async function save() {
    setFormError(null);
    const name = form.name.trim();
    if (!name) { setFormError('Skill name is required.'); return; }

    // Duplicate check
    const duplicate = skills.find(
      (s) =>
        s.id !== editingId &&
        s.name.toLowerCase() === name.toLowerCase() &&
        s.category_id === form.category_id
    );
    if (duplicate) {
      setFormError(`"${name}" is already in that category.`);
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name,
        category_id: form.category_id,
        level: form.level,
        sort_order: form.sort_order
      };

      if (editingId) {
        const { error } = await supabase.from('skills').update(payload).eq('id', editingId);
        if (error) throw error;
        toast('Skill updated');
      } else {
        const { error } = await supabase.from('skills').insert(payload);
        if (error) throw error;
        toast(`Skill "${name}" added`);
      }

      await fetchSkills();
      setModalOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Save failed.';
      setFormError(msg);
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string, name: string) {
    if (!confirm(`Delete skill "${name}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      const { error } = await supabase.from('skills').delete().eq('id', id);
      if (error) throw error;
      setSkills((list) => list.filter((s) => s.id !== id));
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      toast(`Deleted "${name}"`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Delete failed.';
      toast(msg, 'err');
    } finally {
      setDeleting(null);
    }
  }

  async function cycleLevel(s: SkillRow) {
    const idx = LEVELS.indexOf(s.level);
    const next = LEVELS[(idx + 1) % LEVELS.length];
    setSkills((list) => list.map((x) => (x.id === s.id ? { ...x, level: next } : x)));
    const { error } = await supabase.from('skills').update({ level: next }).eq('id', s.id);
    if (error) {
      setSkills((list) => list.map((x) => (x.id === s.id ? { ...x, level: s.level } : x)));
      toast('Could not update level', 'err');
      return;
    }
    toast(`${s.name} → ${LEVEL_LABELS[next]}`);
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
        const maxOrder = Math.max(...skills.map((x) => x.sort_order), 0);
        await supabase.from('skills').update({ sort_order: maxOrder + 1 }).eq('id', a.id);
        await supabase.from('skills').update({ sort_order: maxOrder + 2 }).eq('id', b.id);
      } else {
        await supabase.from('skills').update({ sort_order: bOrder }).eq('id', a.id);
        await supabase.from('skills').update({ sort_order: aOrder }).eq('id', b.id);
      }
      await fetchSkills();
    } catch {
      toast('Reorder failed', 'err');
    }
  }

  /* ============ CATEGORY MANAGER ============ */

  async function startEditCategory(c: CategoryRow) {
    setCatEditId(c.id);
    setCatEditName(c.name);
  }

  async function saveCategoryEdit() {
    if (!catEditId) return;
    const name = catEditName.trim();
    if (!name) return;
    setCatBusy(true);
    try {
      const { error } = await supabase.from('skill_categories').update({ name }).eq('id', catEditId);
      if (error) throw error;
      await fetchCategories();
      setCatEditId(null);
      toast('Category renamed');
    } catch {
      toast('Rename failed', 'err');
    } finally {
      setCatBusy(false);
    }
  }

  async function deleteCategory(c: CategoryRow) {
    const skillsInCat = skills.filter((s) => s.category_id === c.id).length;
    const msg =
      skillsInCat > 0
        ? `Delete category "${c.name}"? This will also delete ${skillsInCat} skill(s) in it.`
        : `Delete category "${c.name}"?`;
    if (!confirm(msg)) return;
    setCatBusy(true);
    try {
      // Delete skills first (in case cascade isn't set)
      await supabase.from('skills').delete().eq('category_id', c.id);
      const { error } = await supabase.from('skill_categories').delete().eq('id', c.id);
      if (error) throw error;
      await Promise.all([fetchCategories(), fetchSkills()]);
      toast('Category deleted');
    } catch {
      toast('Delete failed', 'err');
    } finally {
      setCatBusy(false);
    }
  }

  async function moveCategory(index: number, dir: 'up' | 'down') {
    const target = dir === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= categories.length) return;
    const a = categories[index];
    const b = categories[target];
    try {
      await supabase.from('skill_categories').update({ sort_order: b.sort_order }).eq('id', a.id);
      await supabase.from('skill_categories').update({ sort_order: a.sort_order }).eq('id', b.id);
      await fetchCategories();
    } catch {
      toast('Reorder failed', 'err');
    }
  }

  /* ============ BULK ACTIONS ============ */

  function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function selectAllVisible() {
    setSelectedIds(new Set(filtered.map((s) => s.id)));
  }

  function clearSelection() {
    setSelectedIds(new Set());
  }

  async function bulkDelete() {
    if (selectedIds.size === 0) return;
    if (!confirm(`Delete ${selectedIds.size} skill(s)? This cannot be undone.`)) return;
    setBulkBusy(true);
    try {
      const ids = Array.from(selectedIds);
      const { error } = await supabase.from('skills').delete().in('id', ids);
      if (error) throw error;
      await fetchSkills();
      setSelectedIds(new Set());
      toast(`Deleted ${ids.length} skill(s)`);
    } catch {
      toast('Bulk delete failed', 'err');
    } finally {
      setBulkBusy(false);
    }
  }

  async function bulkChangeLevel(level: SkillLevel) {
    if (selectedIds.size === 0) return;
    setBulkBusy(true);
    try {
      const ids = Array.from(selectedIds);
      const { error } = await supabase.from('skills').update({ level }).in('id', ids);
      if (error) throw error;
      await fetchSkills();
      setSelectedIds(new Set());
      toast(`Updated ${ids.length} skill(s) to ${LEVEL_LABELS[level]}`);
    } catch {
      toast('Bulk update failed', 'err');
    } finally {
      setBulkBusy(false);
    }
  }

  async function bulkMoveCategory(categoryId: number | null) {
    if (selectedIds.size === 0) return;
    setBulkBusy(true);
    try {
      const ids = Array.from(selectedIds);
      const { error } = await supabase.from('skills').update({ category_id: categoryId }).in('id', ids);
      if (error) throw error;
      await fetchSkills();
      setSelectedIds(new Set());
      toast(`Moved ${ids.length} skill(s)`);
    } catch {
      toast('Bulk move failed', 'err');
    } finally {
      setBulkBusy(false);
    }
  }

  /* ============ SEED DEFAULT SKILLS ============ */

  async function seedDefaults() {
    if (skills.length > 0) return;
    setSeeding(true);
    try {
      // 1. Ensure categories exist
      const catIds: Record<string, number> = {};
      for (let i = 0; i < DEFAULT_CATEGORIES.length; i++) {
        const name = DEFAULT_CATEGORIES[i];
        const existing = categories.find((c) => c.name === name);
        if (existing) {
          catIds[name] = existing.id;
        } else {
          const { data, error } = await supabase
            .from('skill_categories')
            .insert({ name, sort_order: i + 1 })
            .select('id')
            .single();
          if (error) throw error;
          if (data) catIds[name] = (data as { id: number }).id;
        }
      }

      // 2. Build skill rows
      const rows: { name: string; category_id: number | null; level: SkillLevel; sort_order: number }[] = [];
      let order = 1;
      for (const catName of DEFAULT_CATEGORIES) {
        const list = DEFAULT_SKILLS_MAP[catName] ?? [];
        for (const s of list) {
          rows.push({
            name: s.name,
            category_id: catIds[catName] ?? null,
            level: s.level,
            sort_order: order++
          });
        }
      }

      const { error } = await supabase.from('skills').insert(rows);
      if (error) throw error;

      await Promise.all([fetchCategories(), fetchSkills()]);
      toast(`Seeded ${rows.length} skills across ${DEFAULT_CATEGORIES.length} categories`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Seed failed';
      toast(msg, 'err');
    } finally {
      setSeeding(false);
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
            Skills
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Manage skills shown on the public skills page.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {skills.length === 0 && !loading && (
            <button
              type="button"
              onClick={seedDefaults}
              disabled={seeding}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-[#00D2FF] disabled:opacity-60"
            >
              {seeding ? 'Seeding…' : 'Seed 36 default skills'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setCatManagerOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-[#00D2FF]"
          >
            <FolderIcon />
            Manage categories
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#00A9D6]"
          >
            <PlusIcon />
            Add skill
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatBox label="Total skills" value={counts.total} accent />
        <StatBox label="Strong practical" value={counts.strong} />
        <StatBox label="Working" value={counts.working} />
        <StatBox label="Foundational" value={counts.foundational} />
      </div>

      {/* Filter bar */}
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
            All ({skills.length})
          </button>
          {categories.map((c) => {
            const cnt = skills.filter((s) => s.category_id === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategoryFilter(c.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                  categoryFilter === c.id
                    ? 'border-[#00D2FF] bg-[#00D2FF] text-[#0B1220]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#00D2FF]/60'
                }`}
              >
                {c.name} ({cnt})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'order' | 'name' | 'level')}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
            aria-label="Sort skills"
          >
            <option value="order">Sort: Default order</option>
            <option value="name">Sort: Name (A–Z)</option>
            <option value="level">Sort: Level (strong first)</option>
          </select>

          <div className="relative w-full sm:w-56">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <SearchIcon />
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skills…"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-[#0B1220] placeholder-slate-400 focus:border-[#00D2FF] focus:outline-none"
              aria-label="Search skills"
            />
          </div>
        </div>
      </div>

      {/* Select-all row when there's at least one skill */}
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

      {/* Grouped list */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-lg font-black text-[#0B1220]">
            {skills.length === 0 ? 'No skills yet' : 'No skills match'}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            {skills.length === 0
              ? 'Add your first skill, or use "Seed 36 default skills" to import everything at once.'
              : 'Try clearing filters or the search box.'}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {skills.length === 0 ? (
              <button
                type="button"
                onClick={openCreate}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#00A9D6]"
              >
                <PlusIcon />
                Add your first skill
              </button>
            ) : (
              <button
                type="button"
                onClick={() => { setSearch(''); setCategoryFilter('all'); }}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-[#00D2FF]"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {grouped.map(([catId, list]) => {
            const cat = categories.find((c) => c.id === catId);
            return (
              <section
                key={catId ?? 'uncat'}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
              >
                <div className="flex items-center justify-between border-b border-slate-200 bg-[#F9FBFE] px-5 py-3">
                  <div>
                    <h2 className="font-display text-base font-black text-[#0B1220]">
                      {cat?.name ?? 'Uncategorised'}
                    </h2>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {list.length} {list.length === 1 ? 'skill' : 'skills'}
                    </p>
                  </div>
                </div>

                <ul className="divide-y divide-slate-100">
                  {list.map((s, i) => (
                    <SkillRowItem
                      key={s.id}
                      skill={s}
                      selected={selectedIds.has(s.id)}
                      canMoveUp={i > 0}
                      canMoveDown={i < list.length - 1}
                      onToggleSelect={() => toggleSelect(s.id)}
                      onMoveUp={() => {
                        const globalIndex = filtered.findIndex((x) => x.id === s.id);
                        if (globalIndex > 0) move(globalIndex, 'up');
                      }}
                      onMoveDown={() => {
                        const globalIndex = filtered.findIndex((x) => x.id === s.id);
                        if (globalIndex < filtered.length - 1) move(globalIndex, 'down');
                      }}
                      onCycleLevel={() => cycleLevel(s)}
                      onEdit={() => openEdit(s)}
                      onDelete={() => remove(s.id, s.name)}
                      deleting={deleting === s.id}
                    />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}

      {/* Bulk action bar */}
      {selectedIds.size > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-40 mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-2xl">
          <p className="text-sm font-black text-[#0B1220]">
            {selectedIds.size} selected
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
              <span className="px-2 text-[11px] font-bold text-slate-500">Level:</span>
              {LEVELS.map((lv) => (
                <button
                  key={lv}
                  type="button"
                  onClick={() => bulkChangeLevel(lv)}
                  disabled={bulkBusy}
                  className={`rounded-md px-2 py-1 text-[11px] font-bold transition ${
                    LEVEL_STYLES[lv]
                  } disabled:opacity-50`}
                >
                  {LEVEL_LABELS[lv]}
                </button>
              ))}
            </div>
            <select
              onChange={(e) => {
                const v = e.target.value;
                if (v === '') return;
                bulkMoveCategory(v === 'none' ? null : Number(v));
                e.target.value = '';
              }}
              disabled={bulkBusy}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-bold text-slate-600"
            >
              <option value="">Move to category…</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
              <option value="none">— Uncategorised —</option>
            </select>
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

      {/* Add/Edit modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Edit skill' : 'Add skill'}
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
                  {editingId ? 'Edit skill' : 'New skill'}
                </p>
                <h2 className="font-display mt-1 text-xl font-black tracking-tight text-[#0B1220]">
                  {editingId ? form.name || 'Untitled' : 'Add a new skill'}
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
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Skill name <span className="text-rose-500">*</span>
                </span>
                <input
                  autoFocus
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="e.g. React"
                />
              </label>

              {/* Category with inline new */}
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

              {/* Level */}
              <div>
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Proficiency level
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {LEVELS.map((lv) => (
                    <button
                      key={lv}
                      type="button"
                      onClick={() => setField('level', lv)}
                      className={`rounded-xl border px-3 py-3 text-center text-xs font-bold transition ${
                        form.level === lv
                          ? LEVEL_STYLES[lv]
                          : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                      }`}
                    >
                      <span className="flex items-center justify-center gap-1.5">
                        <span className={`h-1.5 w-1.5 rounded-full ${LEVEL_DOTS[lv]}`} />
                        {LEVEL_LABELS[lv]}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-slate-400">
                  Levels are honest indicators — never percentages. Use "strong practical" only when you've used the skill in real projects.
                </p>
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
                  'Add skill'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category manager modal */}
      {catManagerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Manage categories"
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => !catBusy && setCatManagerOpen(false)}
        >
          <div
            className="fade-up relative my-8 w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00A9D6]">
                  Categories
                </p>
                <h2 className="font-display mt-1 text-xl font-black tracking-tight text-[#0B1220]">
                  Manage skill categories
                </h2>
              </div>
              <button
                type="button"
                onClick={() => !catBusy && setCatManagerOpen(false)}
                aria-label="Close"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220]"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6">
              {categories.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  No categories yet. Add a skill and use "+ New" to create one.
                </p>
              ) : (
                <ul className="space-y-2">
                  {categories.map((c, i) => (
                    <li
                      key={c.id}
                      className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F9FBFE] p-3"
                    >
                      <div className="flex flex-col gap-0.5">
                        <button
                          type="button"
                          onClick={() => moveCategory(i, 'up')}
                          disabled={i === 0 || catBusy}
                          aria-label="Move category up"
                          className="rounded-md p-0.5 text-slate-400 transition hover:bg-slate-200 hover:text-[#0B1220] disabled:opacity-30"
                        >
                          <ArrowUpIcon className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveCategory(i, 'down')}
                          disabled={i === categories.length - 1 || catBusy}
                          aria-label="Move category down"
                          className="rounded-md p-0.5 text-slate-400 transition hover:bg-slate-200 hover:text-[#0B1220] disabled:opacity-30"
                        >
                          <ArrowDownIcon className="h-3 w-3" />
                        </button>
                      </div>

                      {catEditId === c.id ? (
                        <>
                          <input
                            autoFocus
                            value={catEditName}
                            onChange={(e) => setCatEditName(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') saveCategoryEdit();
                              if (e.key === 'Escape') setCatEditId(null);
                            }}
                            className="min-w-0 flex-1 rounded-lg border border-[#00D2FF] bg-white px-3 py-2 text-sm font-semibold text-[#0B1220] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={saveCategoryEdit}
                            disabled={catBusy}
                            className="rounded-lg bg-[#00A9D6] px-3 py-2 text-xs font-black text-white transition hover:bg-[#008FBF] disabled:opacity-60"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setCatEditId(null)}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-500"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <p className="min-w-0 flex-1 truncate text-sm font-bold text-[#0B1220]">
                            {c.name}
                          </p>
                          <span className="shrink-0 text-[11px] text-slate-400">
                            {skills.filter((s) => s.category_id === c.id).length} skills
                          </span>
                          <button
                            type="button"
                            onClick={() => startEditCategory(c)}
                            disabled={catBusy}
                            aria-label="Rename category"
                            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition hover:border-[#00D2FF] hover:text-[#0B1220] disabled:opacity-50"
                          >
                            <EditIcon />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteCategory(c)}
                            disabled={catBusy}
                            aria-label="Delete category"
                            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition hover:border-rose-300 hover:text-rose-600 disabled:opacity-50"
                          >
                            <TrashIcon />
                          </button>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-slate-200 bg-[#F9FBFE] px-6 py-4 text-right">
              <button
                type="button"
                onClick={() => !catBusy && setCatManagerOpen(false)}
                className="rounded-xl bg-[#0B1220] px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#00A9D6] disabled:opacity-60"
                disabled={catBusy}
              >
                Done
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

function SkillRowItem({
  skill,
  selected,
  canMoveUp,
  canMoveDown,
  onToggleSelect,
  onMoveUp,
  onMoveDown,
  onCycleLevel,
  onEdit,
  onDelete,
  deleting
}: {
  skill: SkillRow;
  selected: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onToggleSelect: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onCycleLevel: () => void;
  onEdit: () => void;
  onDelete: () => void;
  deleting: boolean;
}) {
  return (
    <li
      className={`flex items-center gap-3 px-5 py-3 sm:px-6 ${
        selected ? 'bg-[#E6FAFE]/50' : ''
      }`}
    >
      <input
        type="checkbox"
        checked={selected}
        onChange={onToggleSelect}
        aria-label={`Select ${skill.name}`}
        className="h-4 w-4 shrink-0 rounded accent-[#00A9D6]"
      />

      <div className="flex shrink-0 flex-col gap-0.5">
        <button
          type="button"
          onClick={onMoveUp}
          disabled={!canMoveUp}
          aria-label="Move up"
          className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ArrowUpIcon className="h-3 w-3" />
        </button>
        <button
          type="button"
          onClick={onMoveDown}
          disabled={!canMoveDown}
          aria-label="Move down"
          className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ArrowDownIcon className="h-3 w-3" />
        </button>
      </div>

      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${LEVEL_DOTS[skill.level]}`} />

      <p className="min-w-0 flex-1 truncate text-sm font-semibold text-[#0B1220]">
        {skill.name}
      </p>

      <button
        type="button"
        onClick={onCycleLevel}
        title="Click to cycle level"
        className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-wider transition hover:opacity-80 ${LEVEL_STYLES[skill.level]}`}
      >
        {LEVEL_LABELS[skill.level]}
      </button>

      <div className="flex shrink-0 items-center gap-1.5">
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