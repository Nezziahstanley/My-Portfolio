import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../../services/supabase';
import { toast } from '../../utils/toast';
import type { SiteSettings } from '../../types';

const EMPTY: SiteSettings = {
  headline: '',
  intro: '',
  profile_photo_url: null,
  email: '',
  linkedin_url: null,
  github_url: null,
  stc_url: null,
  location: null,
  cv_url: null,
  availability_status: 'unknown'
};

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

function TrashIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    </svg>
  );
}

/* ============================================================
   PAGE
============================================================ */

export function AdminSettings() {
  const [values, setValues] = useState<SiteSettings>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploadingProfile, setUploadingProfile] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);

  const profileInputRef = useRef<HTMLInputElement>(null);
  const cvInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!isSupabaseConfigured) { setLoading(false); return; }
      const { data } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', 1)
        .maybeSingle();
      if (alive && data) setValues({ ...EMPTY, ...data });
      if (alive) setLoading(false);
    })();
    return () => { alive = false; };
  }, []);

  function set<K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key as string]) {
      setErrors((e) => {
        const next = { ...e };
        delete next[key as string];
        return next;
      });
    }
  }

  async function uploadProfileImage(file: File) {
    setUploadingProfile(true);
    try {
      const ext = file.name.split('.').pop() ?? 'jpg';
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage
        .from('profile')
        .upload(path, file, { upsert: true });
      if (error) throw error;

      const { data } = supabase.storage.from('profile').getPublicUrl(path);
      const url = data.publicUrl;
      set('profile_photo_url', url);

      // Auto-save directly to DB so the user doesn't need a second click
      const { error: dbError } = await supabase
        .from('site_settings')
        .update({ profile_photo_url: url, updated_at: new Date().toISOString() })
        .eq('id', 1);
      if (dbError) throw dbError;

      toast('Profile photo uploaded and saved');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Upload failed';
      toast(msg, 'err');
    } finally {
      setUploadingProfile(false);
      if (profileInputRef.current) profileInputRef.current.value = '';
    }
  }

  async function uploadCv(file: File) {
    setUploadingCv(true);
    try {
      const ext = file.name.split('.').pop() ?? 'pdf';
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage
        .from('cv')
        .upload(path, file, { upsert: true });
      if (error) throw error;

      const { data } = supabase.storage.from('cv').getPublicUrl(path);
      const url = data.publicUrl;
      set('cv_url', url);

      const { error: dbError } = await supabase
        .from('site_settings')
        .update({ cv_url: url, updated_at: new Date().toISOString() })
        .eq('id', 1);
      if (dbError) throw dbError;

      toast('CV uploaded and saved');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Upload failed';
      toast(msg, 'err');
    } finally {
      setUploadingCv(false);
      if (cvInputRef.current) cvInputRef.current.value = '';
    }
  }

  async function removeProfileImage() {
    set('profile_photo_url', null);
    const { error } = await supabase
      .from('site_settings')
      .update({ profile_photo_url: null })
      .eq('id', 1);
    if (error) toast('Could not remove photo', 'err');
    else toast('Profile photo removed');
  }

  async function removeCv() {
    set('cv_url', null);
    const { error } = await supabase
      .from('site_settings')
      .update({ cv_url: null })
      .eq('id', 1);
    if (error) toast('Could not remove CV', 'err');
    else toast('CV removed');
  }

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!values.headline.trim()) next.headline = 'Headline is required.';
    if (!values.intro.trim()) next.intro = 'Intro is required.';
    if (!values.email.trim()) next.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(values.email.trim()))
      next.email = 'Enter a valid email address.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function save() {
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = {
        id: 1,
        headline: values.headline.trim(),
        intro: values.intro.trim(),
        profile_photo_url: values.profile_photo_url || null,
        email: values.email.trim(),
        linkedin_url: values.linkedin_url?.trim() || null,
        github_url: values.github_url?.trim() || null,
        stc_url: values.stc_url?.trim() || null,
        location: values.location?.trim() || null,
        cv_url: values.cv_url || null,
        availability_status: values.availability_status,
        updated_at: new Date().toISOString()
      };
      const { error } = await supabase.from('site_settings').upsert(payload);
      if (error) throw error;
      toast('Settings saved');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Save failed';
      toast(msg, 'err');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200" />
        <div className="h-96 animate-pulse rounded-2xl border border-slate-200 bg-white" />
      </div>
    );
  }

  const statusOptions: {
    value: SiteSettings['availability_status'];
    label: string;
    desc: string;
    dot: string;
  }[] = [
    { value: 'available', label: 'Available', desc: 'Green dot — open to work', dot: 'bg-emerald-500' },
    { value: 'unknown', label: 'Neutral', desc: 'Grey dot — professional portfolio', dot: 'bg-slate-400' },
    { value: 'unavailable', label: 'Unavailable', desc: 'Rose dot — not taking work', dot: 'bg-rose-500' }
  ];

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#00A9D6]">
            Site Configuration
          </p>
          <h1 className="font-display mt-1 text-2xl font-black tracking-tight text-[#0B1220] sm:text-3xl">
            Site Settings
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Edit the headline, intro, contact details, social links, profile photo and CV that appear across your public site.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1220] transition hover:border-[#00D2FF]"
          >
            Preview homepage
            <ArrowIcon className="h-3.5 w-3.5" />
          </Link>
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
            ) : (
              'Save settings'
            )}
          </button>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* LEFT COLUMN */}
        <div className="space-y-6">
          {/* Profile block */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="mb-6">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#00A9D6]">
                Identity
              </p>
              <h2 className="font-display mt-1 text-lg font-black text-[#0B1220]">
                Profile & headline
              </h2>
            </div>

            {/* Profile photo */}
            <div className="mb-6">
              <span className="mb-2 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                Profile photo
              </span>
              <div className="flex items-start gap-4">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1220]">
                  {values.profile_photo_url ? (
                    <img
                      src={values.profile_photo_url}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xl font-black text-[#00D2FF]">
                      VA
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <input
                    ref={profileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadProfileImage(f);
                    }}
                    disabled={uploadingProfile}
                    className="block w-full text-xs text-slate-500 file:mr-2 file:rounded-lg file:border-0 file:bg-[#0B1220] file:px-3 file:py-2 file:text-xs file:font-bold file:text-white hover:file:bg-[#00A9D6]"
                  />
                  {uploadingProfile && (
                    <p className="mt-1.5 text-xs font-semibold text-[#00A9D6]">Uploading…</p>
                  )}
                  <p className="mt-1.5 text-[11px] text-slate-400">
                    Recommended: square, at least 400×400. JPG/PNG, max ~2 MB.
                  </p>
                  {values.profile_photo_url && (
                    <button
                      type="button"
                      onClick={removeProfileImage}
                      className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-rose-600 hover:underline"
                    >
                      <TrashIcon className="h-3 w-3" />
                      Remove photo
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Headline */}
            <div className="mb-4">
              <label className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                Homepage headline <span className="text-rose-500">*</span>
              </label>
              <input
                value={values.headline}
                onChange={(e) => set('headline', e.target.value)}
                className={`w-full rounded-xl border bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:outline-none ${
                  errors.headline
                    ? 'border-rose-300 focus:border-rose-400'
                    : 'border-slate-200 focus:border-[#00D2FF]'
                }`}
                placeholder="Web Developer | Virtual Assistant | Graphics Designer"
              />
              {errors.headline && (
                <p className="mt-1 text-xs font-semibold text-rose-600">{errors.headline}</p>
              )}
              <p className="mt-1 text-[11px] text-slate-400">
                Short one-line label that appears under your name on the hero.
              </p>
            </div>

            {/* Intro */}
            <div>
              <label className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                Homepage intro paragraph <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={4}
                value={values.intro}
                onChange={(e) => set('intro', e.target.value)}
                className={`w-full rounded-xl border bg-[#F9FBFE] px-4 py-3 text-sm leading-7 text-[#0B1220] focus:outline-none ${
                  errors.intro
                    ? 'border-rose-300 focus:border-rose-400'
                    : 'border-slate-200 focus:border-[#00D2FF]'
                }`}
                placeholder="I build responsive websites and practical web applications…"
              />
              {errors.intro && (
                <p className="mt-1 text-xs font-semibold text-rose-600">{errors.intro}</p>
              )}
            </div>
          </section>

          {/* Contact block */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="mb-6">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#00A9D6]">
                Contact
              </p>
              <h2 className="font-display mt-1 text-lg font-black text-[#0B1220]">
                How visitors reach you
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Email <span className="text-rose-500">*</span>
                </span>
                <input
                  type="email"
                  value={values.email}
                  onChange={(e) => set('email', e.target.value)}
                  className={`w-full rounded-xl border bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:outline-none ${
                    errors.email
                      ? 'border-rose-300 focus:border-rose-400'
                      : 'border-slate-200 focus:border-[#00D2FF]'
                  }`}
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-semibold text-rose-600">{errors.email}</p>
                )}
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Location
                </span>
                <input
                  value={values.location ?? ''}
                  onChange={(e) => set('location', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="Cross River State, Nigeria"
                />
              </label>
            </div>

            {/* Availability */}
            <div className="mt-6">
              <span className="mb-2 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                Availability status
              </span>
              <div className="grid gap-2 sm:grid-cols-3">
                {statusOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => set('availability_status', opt.value)}
                    className={`rounded-xl border p-3 text-left transition ${
                      values.availability_status === opt.value
                        ? 'border-[#00D2FF] bg-[#E6FAFE]/40'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${opt.dot}`} />
                      <span className="text-sm font-black text-[#0B1220]">{opt.label}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">{opt.desc}</p>
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-slate-400">
                This controls the pill in your hero section and Home page.
              </p>
            </div>
          </section>

          {/* Social + CV */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="mb-6">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#00A9D6]">
                Links
              </p>
              <h2 className="font-display mt-1 text-lg font-black text-[#0B1220]">
                Social & CV
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  LinkedIn URL
                </span>
                <input
                  type="url"
                  value={values.linkedin_url ?? ''}
                  onChange={(e) => set('linkedin_url', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="https://linkedin.com/in/…"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  GitHub URL
                </span>
                <input
                  type="url"
                  value={values.github_url ?? ''}
                  onChange={(e) => set('github_url', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="https://github.com/…"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.14em] text-slate-500">
                  Stanley Tech Connect URL
                </span>
                <input
                  type="url"
                  value={values.stc_url ?? ''}
                  onChange={(e) => set('stc_url', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] focus:border-[#00D2FF] focus:outline-none"
                  placeholder="https://stanley-tech-connect.onrender.com"
                />
              </label>
            </div>

            {/* CV upload */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-[#F9FBFE] p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-14 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[10px] font-black text-[#00A9D6]">
                  PDF
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-black text-[#0B1220]">
                    {values.cv_url ? 'CV uploaded' : 'No CV uploaded'}
                  </p>
                  {values.cv_url && (
                    <a
                      href={values.cv_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-[11px] font-bold text-[#00A9D6] hover:underline"
                    >
                      View current CV ↗
                    </a>
                  )}
                  <div className="mt-2">
                    <input
                      ref={cvInputRef}
                      type="file"
                      accept="application/pdf"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) uploadCv(f);
                      }}
                      disabled={uploadingCv}
                      className="block w-full text-xs text-slate-500 file:mr-2 file:rounded-lg file:border-0 file:bg-[#0B1220] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#00A9D6]"
                    />
                  </div>
                  {uploadingCv && (
                    <p className="mt-1.5 text-xs font-semibold text-[#00A9D6]">Uploading…</p>
                  )}
                  {values.cv_url && (
                    <button
                      type="button"
                      onClick={removeCv}
                      className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-rose-600 hover:underline"
                    >
                      <TrashIcon className="h-3 w-3" />
                      Remove CV
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Live preview */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#00A9D6]">
                  Live preview
                </p>
                <h2 className="font-display mt-1 text-base font-black text-[#0B1220]">
                  How the hero looks
                </h2>
              </div>
            </div>

            {/* Hero preview */}
            <div className="overflow-hidden rounded-2xl bg-[#0B1220] p-5 text-white">
              <div className="flex items-center gap-2">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    values.availability_status === 'available'
                      ? 'bg-emerald-400'
                      : values.availability_status === 'unavailable'
                      ? 'bg-rose-400'
                      : 'bg-slate-500'
                  }`}
                />
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  {values.availability_status === 'available'
                    ? 'Available for new projects'
                    : values.availability_status === 'unavailable'
                    ? 'Not currently available'
                    : 'Professional portfolio'}
                </span>
              </div>

              <div className="mt-4 flex items-start gap-3">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#00D2FF]/30 bg-[#101828]">
                  {values.profile_photo_url ? (
                    <img
                      src={values.profile_photo_url}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs font-black text-[#00D2FF]">
                      VA
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-black leading-tight">
                    Hello, I'm{' '}
                    <span className="text-[#00D2FF]">Vincent Stanley Azubuike</span>.
                  </p>
                  {values.headline && (
                    <p className="mt-1.5 text-[11px] font-semibold text-slate-300">
                      {values.headline}
                    </p>
                  )}
                </div>
              </div>

              {values.intro && (
                <p className="mt-3 line-clamp-4 text-[11px] leading-5 text-slate-400">
                  {values.intro}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="rounded-md bg-[#00D2FF] px-2.5 py-1 text-[10px] font-black text-[#0B1220]">
                  View Projects
                </span>
                <span className="rounded-md border border-white/20 px-2.5 py-1 text-[10px] font-bold text-white">
                  Hire Me
                </span>
                <span className="rounded-md border border-white/20 px-2.5 py-1 text-[10px] font-bold text-white">
                  Download CV
                </span>
              </div>
            </div>

            <p className="mt-3 text-[11px] leading-5 text-slate-400">
              Updates to headline, intro, availability, and profile photo reflect here immediately. The footer and contact page use the same fields.
            </p>
          </div>

          {/* Settings summary */}
          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#00A9D6]">
              Summary
            </p>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              <li className="flex items-center justify-between gap-2">
                <span>Profile photo</span>
                <span className={values.profile_photo_url ? 'font-black text-emerald-600' : 'font-bold text-slate-400'}>
                  {values.profile_photo_url ? 'Uploaded' : 'Not set'}
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>CV PDF</span>
                <span className={values.cv_url ? 'font-black text-emerald-600' : 'font-bold text-slate-400'}>
                  {values.cv_url ? 'Uploaded' : 'Not set'}
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>LinkedIn</span>
                <span className={values.linkedin_url ? 'font-black text-emerald-600' : 'font-bold text-slate-400'}>
                  {values.linkedin_url ? 'Linked' : 'Not set'}
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>GitHub</span>
                <span className={values.github_url ? 'font-black text-emerald-600' : 'font-bold text-slate-400'}>
                  {values.github_url ? 'Linked' : 'Not set'}
                </span>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Sticky save bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-12">
          <p className="text-xs font-semibold text-slate-500">
            Changes apply immediately on public pages after saving.
          </p>
          <div className="flex gap-2">
            <Link
              to="/admin"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-[#0B1220] transition hover:border-slate-300"
            >
              Back to dashboard
            </Link>
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-5 py-2 text-sm font-extrabold text-white transition hover:bg-[#00A9D6] disabled:opacity-60"
            >
              {saving ? 'Saving…' : 'Save settings'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}