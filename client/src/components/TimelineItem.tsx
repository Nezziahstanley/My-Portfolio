import type { ReactNode } from 'react';

export function TimelineItem({
  period, title, subtitle, description, bullets, icon
}: {
  period: string;
  title: string;
  subtitle: string;
  description?: string;
  bullets?: string[];
  icon?: ReactNode;
}) {
  return (
    <li className="relative pb-10 pl-8 last:pb-0">
      <span className="absolute left-0 top-1.5 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-[#00D2FF] ring-4 ring-[#00D2FF]/15" />
      <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#00D2FF]">
        {icon}
        {period}
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-0.5 text-sm text-slate-400">{subtitle}</p>
      {description && <p className="mt-3 text-sm leading-relaxed text-slate-300">{description}</p>}
      {bullets && bullets.length > 0 && (
        <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
          {bullets.map((b, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#00D2FF]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
