import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../hooks/useContent';

/* ============================================================
   ICONS
============================================================ */

function Icon({ children, className = 'h-[18px] w-[18px]' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${className}`}>
      {children}
    </span>
  );
}

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'h-full w-full'
};

function DashboardIcon() {
  return (
    <Icon>
      <svg {...iconProps}>
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </svg>
    </Icon>
  );
}

function FolderIcon() {
  return (
    <Icon>
      <svg {...iconProps}>
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
      </svg>
    </Icon>
  );
}

function SparkIcon() {
  return (
    <Icon>
      <svg {...iconProps}>
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
      </svg>
    </Icon>
  );
}

function BriefcaseIcon() {
  return (
    <Icon>
      <svg {...iconProps}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      </svg>
    </Icon>
  );
}

function MedalIcon() {
  return (
    <Icon>
      <svg {...iconProps}>
        <circle cx="12" cy="8" r="5" />
        <path d="m8.5 12.5-1 7.5 4.5-2.5 4.5 2.5-1-7.5" />
      </svg>
    </Icon>
  );
}

function ImageIcon() {
  return (
    <Icon>
      <svg {...iconProps}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="9" cy="9" r="1.5" />
        <path d="m21 15-4.5-4.5a2 2 0 0 0-2.8 0L3 21" />
      </svg>
    </Icon>
  );
}

function InboxIcon() {
  return (
    <Icon>
      <svg {...iconProps}>
        <path d="M22 12h-6l-2 3h-4l-2-3H2" />
        <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z" />
      </svg>
    </Icon>
  );
}

function SettingsIcon() {
  return (
    <Icon>
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
      </svg>
    </Icon>
  );
}

function LogOutIcon() {
  return (
    <Icon>
      <svg {...iconProps}>
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <path d="m16 17 5-5-5-5" />
        <path d="M21 12H9" />
      </svg>
    </Icon>
  );
}

function MenuIcon() {
  return (
    <Icon className="h-5 w-5">
      <svg {...iconProps}>
        <path d="M4 6h16" />
        <path d="M4 12h16" />
        <path d="M4 18h16" />
      </svg>
    </Icon>
  );
}

function CloseIcon() {
  return (
    <Icon className="h-5 w-5">
      <svg {...iconProps}>
        <path d="M6 6l12 12" />
        <path d="M18 6 6 18" />
      </svg>
    </Icon>
  );
}

function ExternalIcon() {
  return (
    <Icon className="h-3.5 w-3.5">
      <svg {...iconProps}>
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </svg>
    </Icon>
  );
}

function BellIcon() {
  return (
    <Icon className="h-4 w-4">
      <svg {...iconProps}>
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </svg>
    </Icon>
  );
}

/* ============================================================
   NAV CONFIG
============================================================ */

const NAV = [
  { to: '/admin', label: 'Overview', end: true, icon: <DashboardIcon /> },
  { to: '/admin/projects', label: 'Projects', icon: <FolderIcon /> },
  { to: '/admin/skills', label: 'Skills', icon: <SparkIcon /> },
  { to: '/admin/experience', label: 'Experience', icon: <BriefcaseIcon /> },
  { to: '/admin/certifications', label: 'Certifications & Awards', icon: <MedalIcon /> },
  { to: '/admin/gallery', label: 'Graphics Gallery', icon: <ImageIcon /> },
  { to: '/admin/messages', label: 'Enquiries', icon: <InboxIcon /> },
  { to: '/admin/settings', label: 'Site Settings', icon: <SettingsIcon /> }
];

function findActiveLabel(pathname: string): string {
  if (pathname === '/admin' || pathname === '/admin/') return 'Overview';
  const match = NAV.find(
    (n) => n.to !== '/admin' && pathname.startsWith(n.to)
  );
  return match?.label ?? 'Dashboard';
}

/* ============================================================
   CLOCK HOOK
============================================================ */

function useWatClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'Africa/Lagos'
        });
        setTime(fmt.format(new Date()));
      } catch {
        setTime('');
      }
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* ============================================================
   LAYOUT
============================================================ */

const LS_KEY = 'vsa_admin_sidebar_open';

export function AdminLayout() {
  const { signOut } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const location = useLocation();
  const clock = useWatClock();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Restore sidebar preference (desktop/tablet collapse state)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY);
      if (saved !== null) setSidebarOpen(saved === 'true');
    } catch {
      /* ignore */
    }
  }, []);

  function toggleSidebar() {
    setSidebarOpen((v) => {
      const next = !v;
      try {
        localStorage.setItem(LS_KEY, String(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  function toggleMobile() {
    setMobileOpen((v) => !v);
  }

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  async function onSignOut() {
    await signOut();
    navigate('/admin/login', { replace: true });
  }

  const activeLabel = findActiveLabel(location.pathname);

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-[#0B1220]">
      {/* ============ TOP HEADER (always visible) ============ */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="flex h-14 items-center gap-3 px-3 sm:h-16 sm:gap-4 sm:px-5 lg:px-6">
          {/* Burger — always visible, toggles sidebar */}
          <button
            type="button"
            onClick={toggleMobile}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-xs transition hover:border-[#00D2FF] hover:text-[#00A9D6] lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <MenuIcon />
          </button>

          <button
            type="button"
            onClick={toggleSidebar}
            className="hidden items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-xs transition hover:border-[#00D2FF] hover:text-[#00A9D6] lg:inline-flex"
            aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            aria-expanded={sidebarOpen}
          >
            <MenuIcon />
          </button>

          {/* Brand — visible when sidebar collapsed on desktop, always visible on mobile */}
          <Link
            to="/admin"
            className={`flex items-center gap-2.5 lg:transition-opacity ${
              sidebarOpen ? 'lg:opacity-0 lg:pointer-events-none' : ''
            }`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1220] text-[10px] font-black text-[#00D2FF]">
              VA
            </span>
            <span className="hidden text-sm font-black tracking-tight sm:inline">
              Admin
            </span>
          </Link>

          {/* Breadcrumb */}
          <div className="ml-auto flex items-center gap-1.5 text-xs sm:gap-2 sm:text-sm">
            <span className="hidden text-slate-400 sm:inline">Dashboard</span>
            <span className="hidden text-slate-300 sm:inline">/</span>
            <span className="font-black text-[#0B1220]">{activeLabel}</span>
          </div>

          {/* Right cluster */}
          <div className="flex items-center gap-2">
            {clock && (
              <span className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold text-slate-500 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {clock} WAT
              </span>
            )}
            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:border-[#00D2FF] hover:text-[#0B1220] sm:inline-flex"
            >
              <ExternalIcon />
              View site
            </Link>
            <Link
              to="/"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-[#00D2FF] hover:text-[#0B1220] sm:hidden"
              aria-label="View site"
            >
              <ExternalIcon />
            </Link>
          </div>
        </div>
      </header>

      {/* ============ BODY: sidebar + main ============ */}
      <div className="flex">
        {/* ============ SIDEBAR (desktop / tablet) ============ */}
        <aside
          className={`sticky top-14 hidden h-[calc(100vh-3.5rem)] shrink-0 flex-col border-r border-slate-200 bg-white transition-[width] duration-300 ease-out sm:top-16 sm:h-[calc(100vh-4rem)] lg:flex ${
            sidebarOpen ? 'w-64' : 'w-16'
          }`}
        >
          <SidebarContent
            collapsed={!sidebarOpen}
            onSignOut={onSignOut}
            profileName="Vincent Stanley Azubuike"
            profilePhoto={settings.profile_photo_url}
            profileRole="Administrator"
            closeMobile={undefined}
          />
        </aside>

        {/* ============ MOBILE DRAWER ============ */}
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Admin menu"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />

            {/* Panel */}
            <aside className="fade-up relative flex h-full w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-2xl">
              {/* Drawer header */}
              <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1220] text-xs font-black text-[#00D2FF]">
                    VA
                  </span>
                  <div>
                    <p className="text-sm font-black">Admin</p>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      Portfolio CMS
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#0B1220]"
                >
                  <CloseIcon />
                </button>
              </div>

              {/* Drawer body */}
              <SidebarContent
                collapsed={false}
                onSignOut={onSignOut}
                profileName="Vincent Stanley Azubuike"
                profilePhoto={settings.profile_photo_url}
                profileRole="Administrator"
                closeMobile={() => setMobileOpen(false)}
              />
            </aside>
          </div>
        )}

        {/* ============ MAIN CONTENT ============ */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

/* ============================================================
   SIDEBAR CONTENT (shared between desktop + mobile)
============================================================ */

function SidebarContent({
  collapsed,
  onSignOut,
  profileName,
  profilePhoto,
  profileRole,
  closeMobile
}: {
  collapsed: boolean;
  onSignOut: () => void;
  profileName: string;
  profilePhoto: string | null;
  profileRole: string;
  closeMobile?: () => void;
}) {
  return (
    <>
      {/* Brand block — hidden when collapsed */}
      {!collapsed && (
        <div className="hidden h-16 items-center gap-2.5 border-b border-slate-200 px-5 lg:flex">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B1220] text-xs font-black text-[#00D2FF]">
            VA
          </span>
          <div>
            <p className="text-sm font-black tracking-tight">Admin</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Portfolio CMS
            </p>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav
        className={`flex-1 overflow-y-auto py-4 ${collapsed ? 'px-2' : 'px-3'}`}
        aria-label="Admin"
      >
        {!collapsed && (
          <p className="mb-2 px-3 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
            Manage
          </p>
        )}
        <ul className="space-y-1">
          {NAV.map((n) => (
            <li key={n.to}>
              <NavLink
                to={n.to}
                end={n.end}
                onClick={closeMobile}
                title={collapsed ? n.label : undefined}
                className={({ isActive }) =>
                  `flex items-center rounded-lg transition ${
                    collapsed
                      ? 'justify-center p-2.5'
                      : 'gap-3 px-3 py-2.5 text-sm font-semibold'
                  } ${
                    isActive
                      ? 'bg-[#0B1220] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1220]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={
                        isActive
                          ? 'text-[#00D2FF]'
                          : 'text-slate-400'
                      }
                    >
                      {n.icon}
                    </span>
                    {!collapsed && <span className="truncate">{n.label}</span>}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div
        className={`border-t border-slate-200 ${
          collapsed ? 'p-2' : 'p-3'
        }`}
      >
        {collapsed ? (
          <div className="flex flex-col items-center gap-1">
            <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-slate-200 bg-[#F6F8FC]">
              {profilePhoto ? (
                <img
                  src={profilePhoto}
                  alt={profileName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center text-[10px] font-black text-[#00A9D6]">
                  VA
                </span>
              )}
            </div>
            <button
              onClick={onSignOut}
              aria-label="Sign out"
              title="Sign out"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
            >
              <LogOutIcon />
            </button>
          </div>
        ) : (
          <>
            <Link
              to="/"
              className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-bold text-slate-500 transition hover:bg-slate-100 hover:text-[#0B1220]"
            >
              <span>View public site</span>
              <ExternalIcon />
            </Link>

            <div className="mt-3 flex items-center gap-2.5 rounded-lg border border-slate-200 bg-[#F9FBFE] p-2.5">
              <div className="h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
                {profilePhoto ? (
                  <img
                    src={profilePhoto}
                    alt={profileName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-[10px] font-black text-[#00A9D6]">
                    VA
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-black text-[#0B1220]">
                  {profileName}
                </p>
                <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  {profileRole}
                </p>
              </div>
            </div>

            <button
              onClick={onSignOut}
              className="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-rose-50 hover:text-rose-600"
            >
              <LogOutIcon />
              Sign out
            </button>
          </>
        )}
      </div>
    </>
  );
}