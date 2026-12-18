import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../hooks/useContent';

/* ============================================================
   ICONS
============================================================ */

function EyeIcon({ open, className = 'h-4 w-4' }: { open: boolean; className?: string }) {
  return open ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M10.6 6.1A10.9 10.9 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.2 4" />
      <path d="M6.6 6.7A17 17 0 0 0 2 12s3.5 7 10 7c1.5 0 2.8-.3 4-.8" />
    </svg>
  );
}

function ShieldIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function LockIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function ArrowLeftIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

function ArrowRightIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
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
   PAGE
============================================================ */

export function AdminLogin() {
  const { user, isAdmin, loading, signIn } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const location = useLocation();

  const rawFrom = (location.state as { from?: string } | null)?.from ?? '/admin';
  const from = rawFrom.startsWith('/') ? rawFrom : '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!loading && user && isAdmin) {
    return <Navigate to={from} replace />;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    const { error } = await signIn(email.trim(), password);
    setSubmitting(false);

    if (error) {
      setError(error);
      return;
    }

    navigate(from, { replace: true });
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0B1220] text-white">
      {/* ============ FULL BACKGROUND IMAGE ============ */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img
          src="/login-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-45"
        />
        {/* Layered gradient overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1220]/85 via-[#0B1220]/70 to-[#0B1220]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(0,210,255,0.14),transparent_45%)]" />
      </div>

      {/* ============ TOP BAR ============ */}
      <header className="relative z-20">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-xs font-black text-[#00D2FF] backdrop-blur-md">
              VA
            </span>
            <span className="text-sm font-black tracking-tight text-white">
              Vincent Stanley Azubuike
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md transition hover:bg-white/20"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            Back to portfolio
          </Link>
        </div>
      </header>

      {/* ============ CENTERED GLASS CARD ============ */}
      <main className="relative z-10 flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-[440px]">
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0A101F]/70 shadow-2xl shadow-black/50 backdrop-blur-xl">
            {/* Top accent line */}
            <div className="h-1 w-full bg-gradient-to-r from-[#00D2FF] via-[#38BDF8] to-[#2563EB]" />

            <div className="p-8 sm:p-10">
              {/* Profile block */}
              <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-[#101828]">
                  {settings.profile_photo_url ? (
                    <img
                      src={settings.profile_photo_url}
                      alt="Vincent Stanley Azubuike"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-base font-black text-[#00D2FF]">
                      VA
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-black text-white">
                    Vincent Stanley Azubuike
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Web Developer · Portfolio Owner
                  </p>
                </div>
                <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-[#00D2FF]/30 bg-[#00D2FF]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#00D2FF]">
                  <LockIcon className="h-3 w-3" />
                  Admin
                </span>
              </div>

              {/* Heading */}
              <div className="mt-6">
                <h1 className="font-display text-2xl font-black tracking-tight text-white">
                  Sign in to dashboard
                </h1>
                <p className="mt-1.5 text-sm text-slate-400">
                  Enter your administrator credentials to manage portfolio content.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300">
                    Email address
                  </span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    autoFocus
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={submitting}
                    className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder-slate-400 transition focus:border-[#00D2FF] focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#00D2FF]/25 disabled:opacity-60"
                    placeholder="you@example.com"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300">
                    Password
                  </span>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={submitting}
                      className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 pr-11 text-sm text-white placeholder-slate-400 transition focus:border-[#00D2FF] focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#00D2FF]/25 disabled:opacity-60"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      tabIndex={-1}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:text-white"
                    >
                      <EyeIcon open={showPassword} />
                    </button>
                  </div>
                </label>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-100"
                  >
                    <AlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                    <p className="leading-6">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#00D2FF] px-5 py-3.5 text-sm font-extrabold text-[#0B1220] shadow-lg shadow-[#00D2FF]/20 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[#0B1220]/30 border-t-[#0B1220]" />
                      Signing in…
                    </>
                  ) : (
                    <>
                      Sign in
                      <ArrowRightIcon className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Trust footer */}
              <div className="mt-6 flex items-center justify-center gap-2 border-t border-white/10 pt-5 text-[11px] text-slate-400">
                <ShieldIcon className="h-3.5 w-3.5 text-[#00D2FF]" />
                <span>Secured by Supabase Auth &amp; Row Level Security</span>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} Vincent Stanley Azubuike
          </p>
        </div>
      </main>
    </div>
  );
}