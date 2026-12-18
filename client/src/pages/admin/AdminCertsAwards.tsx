import { useEffect, useMemo, useRef, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../../services/supabase';
import { toast } from '../../utils/toast';

/* ============================================================
   TYPES
============================================================ */

interface CertRow {
  id: string;
  title: string;
  issuer: string | null;
  issued_date: string | null;
  image_url: string | null;
  file_url: string | null;
  sort_order: number;
}

interface AwardRow {
  id: string;
  title: string;
  description: string;
  awarded_date: string | null;
  image_url: string | null;
  file_url: string | null;
  sort_order: number;
}

const EMPTY_CERT = {
  title: '',
  issuer: '',
  issued_date: '',
  image_url: '',
  file_url: '',
  sort_order: 0
};

const EMPTY_AWARD = {
  title: '',
  description: '',
  awarded_date: '',
  image_url: '',
  file_url: '',
  sort_order: 0
};

/* ============================================================
   DEFAULT DATA (from the brief) — used by Seed buttons
============================================================ */

const DEFAULT_CERTS = [
  { title: 'Virtual Assistance', issuer: 'Express Tech Academy', issued_date: '2026' },
  { title: 'Basic Data Analytics', issuer: 'BRIHCON', issued_date: '2026' },
  { title: 'Python Coder — Top 10%', issuer: 'Credmark', issued_date: 'September 2026' },
  { title: 'Vue.js Coder — Top 10%', issuer: 'Credmark', issued_date: 'September 2026' },
  { title: 'PyTorch Coder — Top 10%', issuer: 'Credmark', issued_date: 'September 2026' },
  { title: 'TensorFlow Coder — Top 30%', issuer: 'Credmark', issued_date: 'September 2026' },
  { title: 'Certificate of Authorship', issuer: '1st ASUP International Hybrid Conference', issued_date: '2026' },
  { title: 'Certificate of Presentation', issuer: '1st ASUP International Hybrid Conference', issued_date: '2026' }
];

const DEFAULT_AWARDS = [
  { title: 'FPUINVENT 2026 — Overall Best', description: '', awarded_date: 'February 2026' },
  {
    title: 'Certificate of Honour — SUG Parliament',
    description: 'Student Union Government, Federal Polytechnic Ugep. Honourable Speaker / Senate President, Parliament, 2024/2025.',
    awarded_date: '22 August 2025'
  },
  {
    title: 'Certificate of Return — SUG Parliamentary Election',
    description: '',
    awarded_date: '2023/2024'
  },
  {
    title: 'Certificate of Authorship',
    description: '1st ASUP International Hybrid Conference 2026.',
    awarded_date: 'November 2026'
  },
  {
    title: 'Certificate of Presentation',
    description: '1st ASUP International Hybrid Conference 2026.',
    awarded_date: 'November 2026'
  },
  {
    title: 'Certificate of Return — Dean of Students',
    description: 'Federal Polytechnic Ugep, participation in election representing the school.',
    awarded_date: '2025'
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

function MedalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="8" r="5" />
      <path d="m8.5 12.5-1 7.5 4.5-2.5 4.5 2.5-1-7.5" />
    </svg>
  );
}

function CapIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
    </svg>
  );
}

/* ============================================================
   PAGE
============================================================ */

type Tab = 'certs' | 'awards';

export function AdminCertsAwards() {
  const [tab, setTab] = useState<Tab>('certs');
  const [certs, setCerts] = useState<CertRow[]>([]);
  const [awards, setAwards] = useState<AwardRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  /* Cert modal state */
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [certForm, setCertForm] = useState(EMPTY_CERT);
  const [certError, setCertError] = useState<string | null>(null);

  /* Award modal state */
  const [awardModalOpen, setAwardModalOpen] = useState(false);
  const [editingAwardId, setEditingAwardId] = useState<string | null>(null);
  const [awardForm, setAwardForm] = useState(EMPTY_AWARD);
  const [awardError, setAwardError] = useState<string | null>(null);

  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  const certImageRef = useRef<HTMLInputElement>(null);
  const certFileRef = useRef<HTMLInputElement>(null);
  const awardImageRef = useRef<HTMLInputElement>(null);
  const awardFileRef = useRef<HTMLInputElement>(null);

  async function fetchAll() {
    const [c, a] = await Promise.all([
      supabase.from('certifications').select('*').order('sort_order', { ascending: true }),
      supabase.from('awards').select('*').order('sort_order', { ascending: true })
    ]);
    if (c.data) setCerts(c.data as CertRow[]);
    if (a.data) setAwards(a.data as AwardRow[]);
  }

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!isSupabaseConfigured) { setLoading(false); return; }
      const [c, a] = await Promise.all([
        supabase.from('certifications').select('*').order('sort_order', { ascending: true }),
        supabase.from('awards').select('*').order('sort_order', { ascending: true })
      ]);
      if (!alive) return;
      if (c.data) setCerts(c.data as CertRow[]);
      if (a.data) setAwards(a.data as AwardRow[]);
      setLoading(false);
    })();
    return () => { alive = false; };
  }, []);

  /* ============ FILTERED LISTS ============ */

  const filteredCerts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return certs;
    return certs.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        (c.issuer ?? '').toLowerCase().includes(q)
    );
  }, [certs, search]);

  const filteredAwards = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return awards;
    return awards.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
    );
  }, [awards, search]);

  /* ============ CERT MODAL ============ */

  function openNewCert() {
    setEditingCertId(null);
    setCertForm({ ...EMPTY_CERT, sort_order: certs.length + 1 });
    setCertError(null);
    setCertModalOpen(true);
  }

  function openEditCert(c: CertRow) {
    setEditingCertId(c.id);
    setCertForm({
      title: c.title,
      issuer: c.issuer ?? '',
      issued_date: c.issued_date ?? '',
      image_url: c.image_url ?? '',
      file_url: c.file_url ?? '',
      sort_order: c.sort_order
    });
    setCertError(null);
    setCertModalOpen(true);
  }

  async function saveCert() {
    setCertError(null);
    const title = certForm.title.trim();
    if (!title) { setCertError('Title is required.'); return; }

    setSaving(true);
    try {
      const payload = {
        title,
        issuer: certForm.issuer.trim() || null,
        issued_date: certForm.issued_date.trim() || null,
        image_url: certForm.image_url.trim() || null,
        file_url: certForm.file_url.trim() || null,
        sort_order: certForm.sort_order
      };

      if (editingCertId) {
        const { error } = await supabase.from('certifications').update(payload).eq('id', editingCertId);
        if (error) throw error;
        toast('Certification updated');
      } else {
        const { error } = await supabase.from('certifications').insert(payload);
        if (error) throw error;
        toast(`Added "${title}"`);
      }

      await fetchAll();
      setCertModalOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Save failed.';
      setCertError(msg);
    } finally {
      setSaving(false);
    }
  }

  async function deleteCert(id: string, title: string) {
    if (!confirm(`Delete certification "${title}"?`)) return;
    setDeleting(id);
    try {
      const { error } = await supabase.from('certifications').delete().eq('id', id);
      if (error) throw error;
      setCerts((list) => list.filter((c) => c.id !== id));
      toast(`Deleted "${title}"`);
    } catch {
      toast('Delete failed', 'err');
    } finally {
      setDeleting(null);
    }
  }

  async function uploadCertFile(
    file: File,
    kind: 'image' | 'file'
  ) {
    setCertError(null);
    setUploading(true);
    try {
      const ext = file.name.split('.').pop() ?? 'bin';
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage
        .from('certificates')
        .upload(path, file, { upsert: true });
      if (error) throw error;
      const { data } = supabase.storage.from('certificates').getPublicUrl(path);
      if (kind === 'image') setCertForm((f) => ({ ...f, image_url: data.publicUrl }));
      else setCertForm((f) => ({ ...f, file_url: data.publicUrl }));
      toast('Uploaded');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Upload failed.';
      setCertError(msg);
    } finally {
      setUploading(false);
      if (kind === 'image' && certImageRef.current) certImageRef.current.value = '';
      if (kind === 'file' && certFileRef.current) certFileRef.current.value = '';
    }
  }

  async function moveCert(index: number, dir: 'up' | 'down') {
    const target = dir === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= filteredCerts.length) return;
    const a = filteredCerts[index];
    const b = filteredCerts[target];
    try {
      const aOrd = a.sort_order;
      const bOrd = b.sort_order;
      if (aOrd === bOrd) {
        const max = Math.max(...certs.map((x) => x.sort_order), 0);
        await supabase.from('certifications').update({ sort_order: max + 1 }).eq('id', a.id);
        await supabase.from('certifications').update({ sort_order: max + 2 }).eq('id', b.id);
      } else {
        await supabase.from('certifications').update({ sort_order: bOrd }).eq('id', a.id);
        await supabase.from('certifications').update({ sort_order: aOrd }).eq('id', b.id);
      }
      await fetchAll();
    } catch {
      toast('Reorder failed', 'err');
    }
  }

  /* ============ AWARD MODAL ============ */

  function openNewAward() {
    setEditingAwardId(null);
    setAwardForm({ ...EMPTY_AWARD, sort_order: awards.length + 1 });
    setAwardError(null);
    setAwardModalOpen(true);
  }

  function openEditAward(a: AwardRow) {
    setEditingAwardId(a.id);
    setAwardForm({
      title: a.title,
      description: a.description ?? '',
      awarded_date: a.awarded_date ?? '',
      image_url: a.image_url ?? '',
      file_url: a.file_url ?? '',
      sort_order: a.sort_order
    });
    setAwardError(null);
    setAwardModalOpen(true);
  }

  async function saveAward() {
    setAwardError(null);
    const title = awardForm.title.trim();
    if (!title) { setAwardError('Title is required.'); return; }

    setSaving(true);
    try {
      const payload = {
        title,
        description: awardForm.description.trim(),
        awarded_date: awardForm.awarded_date.trim() || null,
        image_url: awardForm.image_url.trim() || null,
        file_url: awardForm.file_url.trim() || null,
        sort_order: awardForm.sort_order
      };

      if (editingAwardId) {
        const { error } = await supabase.from('awards').update(payload).eq('id', editingAwardId);
        if (error) throw error;
        toast('Award updated');
      } else {
        const { error } = await supabase.from('awards').insert(payload);
        if (error) throw error;
        toast(`Added "${title}"`);
      }

      await fetchAll();
      setAwardModalOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Save failed.';
      setAwardError(msg);
    } finally {
      setSaving(false);
    }
  }

  async function deleteAward(id: string, title: string) {
    if (!confirm(`Delete award "${title}"?`)) return;
    setDeleting(id);
    try {
      const { error } = await supabase.from('awards').delete().eq('id', id);
      if (error) throw error;
      setAwards((list) => list.filter((a) => a.id !== id));
      toast(`Deleted "${title}"`);
    } catch {
      toast('Delete failed', 'err');
    } finally {
      setDeleting(null);
    }
  }

  async function uploadAwardFile(file: File, kind: 'image' | 'file') {
    setAwardError(null);
    setUploading(true);
    try {
      const ext = file.name.split('.').pop() ?? 'bin';
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage
        .from('certificates')
        .upload(path, file, { upsert: true });
      if (error) throw error;
      const { data } = supabase.storage.from('certificates').getPublicUrl(path);
      if (kind === 'image') setAwardForm((f) => ({ ...f, image_url: data.publicUrl }));
      else setAwardForm((f) => ({ ...f, file_url: data.publicUrl }));
      toast('Uploaded');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Upload failed.';
      setAwardError(msg);
    } finally {
      setUploading(false);
      if (kind === 'image' && awardImageRef.current) awardImageRef.current.value = '';
      if (kind === 'file' && awardFileRef.current) awardFileRef.current.value = '';
    }
  }

  async function moveAward(index: number, dir: 'up' | 'down') {
    const target = dir === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= filteredAwards.length) return;
    const a = filteredAwards[index];
    const b = filteredAwards[target];
    try {
      const aOrd = a.sort_order;
      const bOrd = b.sort_order;
      if (aOrd === bOrd) {
        const max = Math.max(...awards.map((x) => x.sort_order), 0);
        await supabase.from('awards').update({ sort_order: max + 1 }).eq('id', a.id);
        await supabase.from('awards').update({ sort_order: max + 2 }).eq('id', b.id);
      } else {
        await supabase.from('awards').update({ sort_order: bOrd }).eq('id', a.id);
        await supabase.from('awards').update({ sort_order: aOrd }).eq('id', b.id);
      }
      await fetchAll();
    } catch {
      toast('Reorder failed', 'err');
    }
  }

  /* ============ SEED ============ */

  async function seedCerts() {
    if (certs.length > 0) return;
    setSeeding(true);
    try {
      const rows = DEFAULT_CERTS.map((c, i) => ({
        ...c,
        image_url: null,
        file_url: null,
        sort_order: i + 1
      }));
      const { error } = await supabase.from('certifications').insert(rows);
      if (error) throw error;
      await fetchAll();
      toast(`Seeded ${rows.length} certifications`);
    } catch {
      toast('Seed failed', 'err');
    } finally {
      setSeeding(false);
    }
  }

  async function seedAwards() {
    if (awards.length > 0) return;
    setSeeding(true);
    try {
      const rows = DEFAULT_AWARDS.map((a, i) => ({
        ...a,
        image_url: null,
        file_url: null,
        sort_order: i + 1
      }));
      const { error } = await supabase.from('awards').insert(rows);
      if (error) throw error;
      await fetchAll();
      toast(`Seeded ${rows.length} awards`);
    } catch {
      toast('Seed failed', 'err');
    } finally {
      setSeeding(false);
    }
  }

  /* ============ RENDER ============ */

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#00A9D6]">
            Content
          </p>
          <h1 className="font-display mt-1 text-2xl font-black tracking-tight text-[#0B1220] sm:text-3xl">
            Certifications &amp; Awards
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Manage the certifications and awards shown on the public Education and Awards pages.
          </p>
        </div>
      </div>

      {/* Tab switcher */}
      <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
        <button
          type="button"
          onClick={() => setTab('certs')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition ${
            tab === 'certs'
              ? 'bg-[#0B1220] text-white'
              : 'text-slate-600 hover:text-[#0B1220]'
          }`}
        >
          <CapIcon />
          Certifications
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
              tab === 'certs' ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
            }`}
          >
            {certs.length}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setTab('awards')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition ${
            tab === 'awards'
              ? 'bg-[#0B1220] text-white'
              : 'text-slate-600 hover:text-[#0B1220]'
          }`}
        >
          <MedalIcon />
          Awards
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
              tab === 'awards' ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
            }`}
          >
            {awards.length}
          </span>
        </button>
      </div>

      {/* Search + add */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-72">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon />
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              tab === 'certs' ? 'Search certifications…' : 'Search awards…'
            }
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-[#0B1220] placeholder-slate-400 focus:border-[#00D2FF] focus:outline-none"
            aria-label="Search"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {tab === 'certs' && certs.length === 0 && !loading && (
            <button
              type="button"
              onClick={seedCerts}
              disabled={seeding}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-[#00D2FF] disabled:opacity-60"
            >
              {seeding ? 'Seeding…' : 'Seed 8 certifications'}
            </button>
          )}
          {tab === 'awards' && awards.length === 0 && !loading && (
            <button
              type="button"
              onClick={seedAwards}
              disabled={seeding}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-[#00D2FF] disabled:opacity-60"
            >
              {seeding ? 'Seeding…' : 'Seed 6 awards'}
            </button>
          )}
          <button
            type="button"
            onClick={tab === 'certs' ? openNewCert : openNewAward}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#00A9D6]"
          >
            <PlusIcon />
            Add {tab === 'certs' ? 'certification' : 'award'}
          </button>
        </div>
      </div>

      {/* List */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        {loading ? (
          <div className="space-y-3 p-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-20 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : tab === 'certs' ? (
          filteredCerts.length === 0 ? (
            <EmptyState
              hasAny={certs.length > 0}
              label="certifications"
              onAdd={openNewCert}
              onClear={() => setSearch('')}
            />
          ) : (
            <ul className="divide-y divide-slate-100">
              {filteredCerts.map((c, i) => (
                <CertRowItem
                  key={c.id}
                  cert={c}
                  canMoveUp={i > 0}
                  canMoveDown={i < filteredCerts.length - 1}
                  onMoveUp={() => moveCert(i, 'up')}
                  onMoveDown={() => moveCert(i, 'down')}
                  onEdit={() => openEditCert(c)}
                  onDelete={() => deleteCert(c.id, c.title)}
                  deleting={deleting === c.id}
                />
              ))}
            </ul>
          )
        ) : filteredAwards.length === 0 ? (
          <EmptyState
            hasAny={awards.length > 0}
            label="awards"
            onAdd={openNewAward}
            onClear={() => setSearch('')}
          />
        ) : (
          <ul className="divide-y divide-slate-100">
            {filteredAwards.map((a, i) => (
              <AwardRowItem
                key={a.id}
                award={a}
                canMoveUp={i > 0}
                canMoveDown={i < filteredAwards.length - 1}
                onMoveUp={() => moveAward(i, 'up')}
                onMoveDown={() => moveAward(i, 'down')}
                onEdit={() => openEditAward(a)}
                onDelete={() => deleteAward(a.id, a.title)}
                deleting={deleting === a.id}
              />
            ))}
          </ul>
        )}
      </div>

      {/* ============ CERT MODAL ============ */}
      {certModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingCertId ? 'Edit certification' : 'Add certification'}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => !saving && setCertModalOpen(false)}
        >
          <div
            className="fade-up relative my-8 w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00A9D6]">
                  {editingCertId ? 'Edit certification' : 'New certification'}
                </p>
                <h2 className="font-display mt-1 text-xl font-black tracking-tight text-[#0B1220]">
                  {editingCertId ? certForm.title || 'Untitled' : 'Add a certification'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => !saving && setCertModalOpen(false)}
                aria-label="Close"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220]"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="space-y-5 px-6 py-6 sm:px-8">
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Title <span className="text-rose-500">*</span>
                </span>
                <input
                  autoFocus
                  value={certForm.title}
                  onChange={(e) => setCertForm({ ...certForm, title: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="e.g. Python Coder — Top 10%"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Issuer
                  </span>
                  <input
                    value={certForm.issuer}
                    onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    placeholder="e.g. Credmark"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                    Issued date
                  </span>
                  <input
                    value={certForm.issued_date}
                    onChange={(e) => setCertForm({ ...certForm, issued_date: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                    placeholder="e.g. September 2026"
                  />
                </label>
              </div>

              <UploadBlock
                label="Certificate image"
                hint="JPG/PNG"
                accept="image/*"
                url={certForm.image_url}
                onFile={(f) => uploadCertFile(f, 'image')}
                inputRef={certImageRef}
                uploading={uploading}
                onRemove={() => setCertForm({ ...certForm, image_url: '' })}
              />

              <UploadBlock
                label="Certificate PDF"
                hint="PDF file (optional)"
                accept="application/pdf"
                url={certForm.file_url}
                onFile={(f) => uploadCertFile(f, 'file')}
                inputRef={certFileRef}
                uploading={uploading}
                onRemove={() => setCertForm({ ...certForm, file_url: '' })}
              />

              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Sort order
                </span>
                <input
                  type="number"
                  value={certForm.sort_order}
                  onChange={(e) =>
                    setCertForm({ ...certForm, sort_order: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                />
              </label>

              {certError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                  <p className="leading-6">{certError}</p>
                </div>
              )}
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-slate-200 bg-[#F9FBFE] px-6 py-4 sm:flex-row sm:justify-end sm:gap-3">
              <button
                type="button"
                onClick={() => !saving && setCertModalOpen(false)}
                disabled={saving}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-slate-300 disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveCert}
                disabled={saving || uploading}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#00A9D6] disabled:opacity-60"
              >
                {saving ? 'Saving…' : editingCertId ? 'Save changes' : 'Add certification'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============ AWARD MODAL ============ */}
      {awardModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingAwardId ? 'Edit award' : 'Add award'}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => !saving && setAwardModalOpen(false)}
        >
          <div
            className="fade-up relative my-8 w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00A9D6]">
                  {editingAwardId ? 'Edit award' : 'New award'}
                </p>
                <h2 className="font-display mt-1 text-xl font-black tracking-tight text-[#0B1220]">
                  {editingAwardId ? awardForm.title || 'Untitled' : 'Add an award'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => !saving && setAwardModalOpen(false)}
                aria-label="Close"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220]"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="space-y-5 px-6 py-6 sm:px-8">
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Title <span className="text-rose-500">*</span>
                </span>
                <input
                  autoFocus
                  value={awardForm.title}
                  onChange={(e) => setAwardForm({ ...awardForm, title: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="e.g. FPUINVENT 2026 — Overall Best"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Description
                </span>
                <textarea
                  rows={3}
                  value={awardForm.description}
                  onChange={(e) => setAwardForm({ ...awardForm, description: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm leading-7 text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="Optional context — institution, event or purpose"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Awarded date
                </span>
                <input
                  value={awardForm.awarded_date}
                  onChange={(e) =>
                    setAwardForm({ ...awardForm, awarded_date: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="e.g. 22 August 2025 or 2023/2024"
                />
              </label>

              <UploadBlock
                label="Award image"
                hint="JPG/PNG"
                accept="image/*"
                url={awardForm.image_url}
                onFile={(f) => uploadAwardFile(f, 'image')}
                inputRef={awardImageRef}
                uploading={uploading}
                onRemove={() => setAwardForm({ ...awardForm, image_url: '' })}
              />

              <UploadBlock
                label="Award PDF"
                hint="PDF file (optional)"
                accept="application/pdf"
                url={awardForm.file_url}
                onFile={(f) => uploadAwardFile(f, 'file')}
                inputRef={awardFileRef}
                uploading={uploading}
                onRemove={() => setAwardForm({ ...awardForm, file_url: '' })}
              />

              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Sort order
                </span>
                <input
                  type="number"
                  value={awardForm.sort_order}
                  onChange={(e) =>
                    setAwardForm({ ...awardForm, sort_order: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                />
              </label>

              {awardError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                  <p className="leading-6">{awardError}</p>
                </div>
              )}
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-slate-200 bg-[#F9FBFE] px-6 py-4 sm:flex-row sm:justify-end sm:gap-3">
              <button
                type="button"
                onClick={() => !saving && setAwardModalOpen(false)}
                disabled={saving}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-slate-300 disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveAward}
                disabled={saving || uploading}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#00A9D6] disabled:opacity-60"
              >
                {saving ? 'Saving…' : editingAwardId ? 'Save changes' : 'Add award'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   ROW ITEMS
============================================================ */

function CertRowItem({
  cert,
  canMoveUp,
  canMoveDown,
  onMoveUp,
  onMoveDown,
  onEdit,
  onDelete,
  deleting
}: {
  cert: CertRow;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onEdit: () => void;
  onDelete: () => void;
  deleting: boolean;
}) {
  return (
    <li className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-6">
      {/* Reorder */}
      <div className="flex shrink-0 items-center gap-1 sm:flex-col sm:gap-0.5">
        <button
          type="button"
          onClick={onMoveUp}
          disabled={!canMoveUp}
          aria-label="Move up"
          className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ArrowUpIcon className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onMoveDown}
          disabled={!canMoveDown}
          aria-label="Move down"
          className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ArrowDownIcon className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Thumb */}
      <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-[#0B1220]">
        {cert.image_url ? (
          <img src={cert.image_url} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm font-black text-[#00D2FF]">
            {cert.title.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-black text-[#0B1220]">{cert.title}</p>
        <p className="mt-0.5 text-xs text-slate-500">
          {cert.issuer ?? 'No issuer'}
          {cert.issued_date ? ` · ${cert.issued_date}` : ''}
        </p>
        {cert.file_url && (
          <a
            href={cert.file_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block text-[11px] font-bold text-[#00A9D6] hover:underline"
          >
            View PDF ↗
          </a>
        )}
      </div>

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

function AwardRowItem({
  award,
  canMoveUp,
  canMoveDown,
  onMoveUp,
  onMoveDown,
  onEdit,
  onDelete,
  deleting
}: {
  award: AwardRow;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onEdit: () => void;
  onDelete: () => void;
  deleting: boolean;
}) {
  return (
    <li className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-6">
      <div className="flex shrink-0 items-center gap-1 sm:flex-col sm:gap-0.5">
        <button
          type="button"
          onClick={onMoveUp}
          disabled={!canMoveUp}
          aria-label="Move up"
          className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ArrowUpIcon className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onMoveDown}
          disabled={!canMoveDown}
          aria-label="Move down"
          className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220] disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ArrowDownIcon className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-[#0B1220]">
        {award.image_url ? (
          <img src={award.image_url} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm font-black text-[#00D2FF]">
            {award.title.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="truncate text-sm font-black text-[#0B1220]">{award.title}</p>
          {award.awarded_date && (
            <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-bold text-slate-600">
              {award.awarded_date}
            </span>
          )}
        </div>
        {award.description && (
          <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-slate-500">
            {award.description}
          </p>
        )}
        {award.file_url && (
          <a
            href={award.file_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block text-[11px] font-bold text-[#00A9D6] hover:underline"
          >
            View PDF ↗
          </a>
        )}
      </div>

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
   UPLOAD BLOCK
============================================================ */

function UploadBlock({
  label,
  hint,
  accept,
  url,
  onFile,
  inputRef,
  uploading,
  onRemove
}: {
  label: string;
  hint: string;
  accept: string;
  url: string;
  onFile: (f: File) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  uploading: boolean;
  onRemove: () => void;
}) {
  const isPdf = url && url.toLowerCase().endsWith('.pdf');
  return (
    <div>
      <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
        {label}
      </span>
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F9FBFE] p-3">
        {url ? (
          isPdf ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-16 w-20 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[10px] font-black text-[#00A9D6]"
            >
              PDF
            </a>
          ) : (
            <img
              src={url}
              alt=""
              className="h-16 w-20 shrink-0 rounded-lg border border-slate-200 object-cover"
            />
          )
        ) : (
          <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 text-[9px] font-bold uppercase tracking-widest text-slate-400">
            None
          </div>
        )}

        <div className="min-w-0 flex-1">
          <p className="text-[11px] text-slate-500">{hint}</p>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onFile(f);
            }}
            disabled={uploading}
            className="mt-2 block w-full text-xs text-slate-500 file:mr-2 file:rounded-lg file:border-0 file:bg-[#0B1220] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#00A9D6]"
          />
          {uploading && (
            <p className="mt-1 text-[11px] font-semibold text-[#00A9D6]">Uploading…</p>
          )}
          {url && (
            <button
              type="button"
              onClick={onRemove}
              className="mt-2 text-[11px] font-bold text-rose-600 hover:underline"
            >
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   EMPTY STATE
============================================================ */

function EmptyState({
  hasAny,
  label,
  onAdd,
  onClear
}: {
  hasAny: boolean;
  label: string;
  onAdd: () => void;
  onClear: () => void;
}) {
  return (
    <div className="p-10 text-center">
      <p className="font-display text-lg font-black text-[#0B1220]">
        {hasAny ? `No ${label} match` : `No ${label} yet`}
      </p>
      <p className="mt-1 text-sm text-slate-500">
        {hasAny
          ? 'Try a different search term.'
          : `Add your first ${label.slice(0, -1)}, or use the seed button to import the defaults.`}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {hasAny ? (
          <button
            type="button"
            onClick={onClear}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1220] transition hover:border-[#00D2FF]"
          >
            Clear search
          </button>
        ) : (
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#00A9D6]"
          >
            <PlusIcon />
            Add your first
          </button>
        )}
      </div>
    </div>
  );
}