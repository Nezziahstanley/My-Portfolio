export function AdminPlaceholder({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
      <h1 className="font-display text-2xl font-black text-[#0B1220]">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">
        This module is coming in the next step.
      </p>
    </div>
  );
}