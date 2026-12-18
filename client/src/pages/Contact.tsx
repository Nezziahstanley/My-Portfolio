import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSettings } from '../hooks/useContent';
import { supabase, isSupabaseConfigured } from '../services/supabase';

/* ============================================================
   ICONS
============================================================ */

function MailIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function MapPinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function GithubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12v3.14c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .78 0 1.75v20.5C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0Z" />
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

function CheckIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function CopyIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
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
   SERVICE OPTIONS
============================================================ */

const SERVICES = [
  'Web Development',
  'Software and Database Development',
  'Virtual Assistance',
  'Virtual Assistant Training',
  'Graphics Design',
  'Computer Training',
  'IT Consulting',
  'Student Project Support',
  'Certificate Design & Issuance',
  'Data Analysis Training',
  'SIWES / IT Placement',
  'Other'
];

/* ============================================================
   VALIDATION
============================================================ */

type Fields = {
  full_name: string;
  email: string;
  subject: string;
  service: string;
  message: string;
};

const EMPTY: Fields = {
  full_name: '',
  email: '',
  subject: '',
  service: '',
  message: ''
};

function validateField(name: keyof Fields, value: string): string {
  const v = value.trim();
  if (name === 'full_name' && v.length < 2) return 'Please enter your full name.';
  if (name === 'email') {
    if (!v) return 'Please enter your email address.';
    if (!/^\S+@\S+\.\S+$/.test(v)) return 'Please enter a valid email address.';
  }
  if (name === 'subject' && v.length < 2) return 'Please add a subject.';
  if (name === 'message') {
    if (v.length < 10) return 'Message must be at least 10 characters.';
    if (v.length > 4000) return 'Message must be under 4000 characters.';
  }
  return '';
}

/* ============================================================
   PAGE
============================================================ */

export function Contact() {
  useDocumentMeta(
    'Contact',
    'Get in touch with Vincent Stanley Azubuike — web development, virtual assistance, graphics design and training enquiries.'
  );

  const { settings } = useSettings();

  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; message: string } | null>(null);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const messageLen = fields.message.trim().length;

  const isValid = useMemo(() => {
    return (
      validateField('full_name', fields.full_name) === '' &&
      validateField('email', fields.email) === '' &&
      validateField('subject', fields.subject) === '' &&
      validateField('message', fields.message) === ''
    );
  }, [fields]);

  function update<K extends keyof Fields>(key: K, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (touched[key]) {
      const err = validateField(key, value);
      setErrors((prev) => ({ ...prev, [key]: err }));
    }
  }

  function blur<K extends keyof Fields>(key: K) {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const err = validateField(key, fields[key]);
    setErrors((prev) => ({ ...prev, [key]: err }));
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard may be blocked; silently fail
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);

    const nextErrors: Partial<Record<keyof Fields, string>> = {
      full_name: validateField('full_name', fields.full_name),
      email: validateField('email', fields.email),
      subject: validateField('subject', fields.subject),
      message: validateField('message', fields.message)
    };
    setErrors(nextErrors);
    setTouched({ full_name: true, email: true, subject: true, message: true });

    if (Object.values(nextErrors).some(Boolean)) return;

    setSubmitting(true);
    try {
      if (!isSupabaseConfigured) {
        console.warn('[contact] Supabase not configured — not saving.');
        setSent(true);
        return;
      }

      const { error } = await supabase.from('contact_messages').insert({
        full_name: fields.full_name.trim(),
        email: fields.email.trim(),
        subject: fields.subject.trim(),
        service: fields.service || null,
        message: fields.message.trim()
      });
      if (error) throw error;

      setSent(true);
    } catch (err: unknown) {
      console.error(err);
      const message =
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again, or email me directly.';
      setStatus({ kind: 'err', message });
    } finally {
      setSubmitting(false);
    }
  }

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
          <div className="max-w-3xl">
            <Eyebrow light>Contact</Eyebrow>
            <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-[64px]">
              Let's talk
              <span className="mt-1 block bg-gradient-to-r from-[#00D2FF] via-cyan-300 to-[#60A5FA] bg-clip-text text-transparent">
                about your project.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              Whether it's a website, an application, virtual assistance or design work — share what you have in mind and I'll get back to you.
            </p>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#00D2FF] to-transparent opacity-70" />
      </section>

      {/* ==================== MAIN GRID ==================== */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left: direct contact */}
          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#00A9D6]">
                Direct contact
              </p>
              <h2 className="font-display mt-2 text-xl font-black tracking-tight text-[#0B1220]">
                Reach me directly
              </h2>

              <ul className="mt-6 space-y-4">
                <li>
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6FAFE] text-[#00A9D6]">
                      <MailIcon />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Email
                      </p>
                      <div className="mt-0.5 flex items-center gap-2">
                        <a
                          href={`mailto:${settings.email}`}
                          className="text-sm font-semibold break-all text-[#0B1220] transition hover:text-[#00A9D6]"
                        >
                          {settings.email}
                        </a>
                        <button
                          type="button"
                          onClick={copyEmail}
                          aria-label="Copy email address"
                          className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#0B1220]"
                        >
                          {copied ? (
                            <CheckIcon className="h-4 w-4 text-emerald-500" />
                          ) : (
                            <CopyIcon className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </li>

                {settings.location && (
                  <li>
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6FAFE] text-[#00A9D6]">
                        <MapPinIcon />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                          Location
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#0B1220]">
                          {settings.location}
                        </p>
                      </div>
                    </div>
                  </li>
                )}
              </ul>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Find me online
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={settings.linkedin_url ?? '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#0B1220] transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
                  >
                    <LinkedinIcon /> LinkedIn
                  </a>
                  <a
                    href={settings.github_url ?? '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#0B1220] transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
                  >
                    <GithubIcon /> GitHub
                  </a>
                  {settings.stc_url && (
                    <a
                      href={settings.stc_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#0B1220] transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
                    >
                      Stanley Tech Connect <ArrowIcon className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#E6FAFE] to-[#F9FBFE] p-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#0092BC]">
                Prefer email?
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                If the form isn't working for any reason, email me directly — I monitor this inbox.
              </p>
              <a
                href={`mailto:${settings.email}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#0B1220] transition hover:text-[#00A9D6]"
              >
                {settings.email}
                <ArrowIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>

          {/* Right: form or success */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            {sent ? (
              <SuccessCard
                email={settings.email}
                onReset={() => {
                  setSent(false);
                  setFields(EMPTY);
                  setTouched({});
                  setErrors({});
                  setStatus(null);
                }}
              />
            ) : (
              <form onSubmit={onSubmit} className="space-y-5" noValidate>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#00A9D6]">
                    Send a message
                  </p>
                  <h2 className="font-display mt-1 text-xl font-black tracking-tight text-[#0B1220]">
                    Tell me about your project
                  </h2>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <Field
                    label="Full name"
                    name="full_name"
                    value={fields.full_name}
                    onChange={(v) => update('full_name', v)}
                    onBlur={() => blur('full_name')}
                    error={errors.full_name}
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                  />
                  <Field
                    label="Email address"
                    name="email"
                    type="email"
                    value={fields.email}
                    onChange={(v) => update('email', v)}
                    onBlur={() => blur('email')}
                    error={errors.email}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <Field
                    label="Subject"
                    name="subject"
                    value={fields.subject}
                    onChange={(v) => update('subject', v)}
                    onBlur={() => blur('subject')}
                    error={errors.subject}
                    placeholder="What's it about?"
                    required
                  />
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                      Service interested in
                    </span>
                    <select
                      name="service"
                      value={fields.service}
                      onChange={(e) => update('service', e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] transition focus:border-[#00D2FF] focus:outline-none"
                    >
                      <option value="">Select a service…</option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                    <span>
                      Message <span className="text-rose-500">*</span>
                    </span>
                    <span
                      className={`font-mono text-[10px] ${
                        messageLen > 4000 ? 'text-rose-500' : 'text-slate-400'
                      }`}
                    >
                      {messageLen} / 4000
                    </span>
                  </span>
                  <textarea
                    name="message"
                    rows={6}
                    value={fields.message}
                    onChange={(e) => update('message', e.target.value)}
                    onBlur={() => blur('message')}
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded-xl border bg-[#F9FBFE] px-4 py-3 text-sm font-medium leading-7 text-[#0B1220] placeholder-slate-400 transition focus:outline-none ${
                      errors.message
                        ? 'border-rose-300 focus:border-rose-400'
                        : 'border-slate-200 focus:border-[#00D2FF]'
                    }`}
                    placeholder="Tell me a bit about what you're trying to build or what you need help with…"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-semibold text-rose-600">
                      {errors.message}
                    </p>
                  )}
                </label>

                {status && status.kind === 'err' && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
                  >
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-rose-500" />
                    <p className="leading-6">{status.message}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting || !isValid}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#00A9D6] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:bg-[#0B1220]"
                  >
                    {submitting ? (
                      <>
                        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <ArrowIcon />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-slate-400">
                    Fields marked <span className="font-bold text-rose-500">*</span> are required.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="border-t border-slate-200 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Not Sure Where to Start?</Eyebrow>
          <h2 className="font-display text-3xl font-black leading-tight tracking-tight text-[#0B1220] sm:text-4xl">
            Explore first, then reach out
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
            Browse the portfolio, services or experience — then come back when you're ready to talk.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:border-[#00D2FF] hover:text-[#00A9D6]"
            >
              View projects
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-extrabold text-[#0B1220] transition hover:-translate-y-0.5 hover:border-[#00D2FF] hover:text-[#00A9D6]"
            >
              View services
            </Link>
            <Link
              to="/cv"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#00A9D6]"
            >
              View CV
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   SUBCOMPONENTS
============================================================ */

function Field({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  autoComplete,
  required
}: {
  label: string;
  name: string;
  type?: 'text' | 'email';
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
        {label}
        {required && <span className="ml-1 text-rose-500">*</span>}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-[#F9FBFE] px-4 py-3 text-sm font-medium text-[#0B1220] placeholder-slate-400 transition focus:outline-none ${
          error ? 'border-rose-300 focus:border-rose-400' : 'border-slate-200 focus:border-[#00D2FF]'
        }`}
      />
      {error && <p className="mt-1.5 text-xs font-semibold text-rose-600">{error}</p>}
    </label>
  );
}

function SuccessCard({
  email,
  onReset
}: {
  email: string;
  onReset: () => void;
}) {
  return (
    <div className="fade-up flex h-full flex-col items-start justify-center py-8">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-4 ring-emerald-100">
        <CheckIcon className="h-7 w-7" />
      </div>

      <h2 className="font-display mt-6 text-2xl font-black tracking-tight text-[#0B1220]">
        Message received
      </h2>
      <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
        Thanks for reaching out — your message is in. I'll reply by email as soon as I can.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-extrabold text-[#0B1220] transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
        >
          Send another message
        </button>
        <a
          href={`mailto:${email}`}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-[#00A9D6]"
        >
          Or email directly
          <ArrowIcon />
        </a>
      </div>
    </div>
  );
}