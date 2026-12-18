import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#F6F8FC]">
        <div className="flex flex-col items-center gap-3">
          <span className="inline-block h-8 w-8 animate-spin rounded-full border-2 border-[#00D2FF]/30 border-t-[#00D2FF]" />
          <p className="text-sm font-semibold text-slate-500">Checking access…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-6 text-center">
        <h1 className="font-display text-2xl font-black text-[#0B1220]">Access denied</h1>
        <p className="mt-2 text-sm text-slate-500">
          Your account is not configured as an administrator. Contact the site owner.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}