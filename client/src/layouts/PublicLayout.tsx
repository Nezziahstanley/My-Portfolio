import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, Mail, Menu, X } from 'lucide-react';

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

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/education', label: 'Education' },
  { to: '/awards', label: 'Awards' },
  { to: '/services', label: 'Services' },
  { to: '/graphics', label: 'Graphics' },
  { to: '/contact', label: 'Contact' }
];

export function PublicLayout() {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Optional keyboard shortcut: Shift + Alt + A → admin login
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.shiftKey && e.altKey && e.key.toLowerCase() === 'a') {
        navigate('/admin/login');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F8FC] text-[#0B1220]">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200 bg-[#F6F8FC]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link to="/" className="text-lg font-black tracking-tight">
            <span className="text-[#00A9D6]">V</span>incent Azubuike
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-sm font-semibold transition ${
                    isActive ? 'text-[#00A9D6]' : 'text-slate-600 hover:text-[#0B1220]'
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <Link
              to="/cv"
              className="ml-2 rounded-lg bg-[#0B1220] px-4 py-1.5 text-sm font-bold text-white transition hover:bg-[#00A9D6]"
            >
              Download CV
            </Link>
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="rounded-md p-2 text-slate-700 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-slate-200 bg-[#F6F8FC] lg:hidden">
            <nav className="mx-auto grid max-w-[1440px] gap-1 px-5 py-4 sm:px-8">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === '/'}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-sm font-semibold transition ${
                      isActive ? 'bg-[#00D2FF]/10 text-[#00A9D6]' : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  {n.label}
                </NavLink>
              ))}
              <Link
                to="/cv"
                className="mt-2 rounded-lg bg-[#0B1220] px-4 py-2 text-center text-sm font-bold text-white"
              >
                Download CV
              </Link>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 pt-16">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="text-lg font-black">
                <span className="text-[#00A9D6]">V</span>incent Stanley Azubuike
              </p>
              <p className="mt-2 max-w-sm text-sm text-slate-500">
                Web Developer, Virtual Assistant and Graphics Designer based in Cross River State, Nigeria.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <a
                  href="https://www.linkedin.com/in/stanley-azubuike-vincent-6348a6430/"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  className="rounded-md border border-slate-200 p-2 text-slate-500 transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
                >
                  <LinkedinIcon />
                </a>
                <a
                  href="https://github.com/Nezziahstanley"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  className="rounded-md border border-slate-200 p-2 text-slate-500 transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
                >
                  <GithubIcon />
                </a>
                <a
                  href="mailto:chosenmopol2003@gmail.com"
                  aria-label="Email"
                  className="rounded-md border border-slate-200 p-2 text-slate-500 transition hover:border-[#00D2FF] hover:text-[#00A9D6]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div>
              <p className="mb-3 text-sm font-bold text-[#0B1220]">Navigate</p>
              <ul className="grid grid-cols-2 gap-1.5 text-sm text-slate-500">
                {NAV.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className="transition hover:text-[#00A9D6]">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 text-sm font-bold text-[#0B1220]">Connect</p>
              <ul className="space-y-2 text-sm text-slate-500">
                <li>
                  <a href="mailto:chosenmopol2003@gmail.com" className="transition hover:text-[#00A9D6]">
                    chosenmopol2003@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://stanley-tech-connect.onrender.com"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="transition hover:text-[#00A9D6]"
                  >
                    Stanley Tech Connect ↗
                  </a>
                </li>
                <li>Cross River State, Nigeria</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Vincent Stanley Azubuike. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <p>Built with React, TypeScript, Tailwind CSS and Supabase.</p>
              <span className="hidden h-3 w-px bg-slate-200 sm:inline-block" />
              <Link
                to="/admin/login"
                className="font-semibold text-slate-500 transition hover:text-[#00A9D6]"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 rounded-full border border-slate-200 bg-white p-3 text-[#00A9D6] shadow-lg transition hover:border-[#00D2FF]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}