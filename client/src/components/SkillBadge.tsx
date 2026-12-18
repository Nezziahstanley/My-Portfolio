import type { Skill } from '../types';

const LEVEL_STYLES: Record<Skill['level'], string> = {
  foundational: 'border-slate-600 text-slate-300',
  working: 'border-[#2563EB]/60 text-[#93c5fd]',
  strong: 'border-[#00D2FF]/60 text-[#00D2FF]'
};

const LEVEL_LABELS: Record<Skill['level'], string> = {
  foundational: 'Foundational',
  working: 'Working',
  strong: 'Strong practical'
};

export function SkillBadge({ name, level, showLevel = false }: { name: string; level: Skill['level']; showLevel?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${LEVEL_STYLES[level]}`}>
      {name}
      {showLevel && (
        <span className="text-[10px] uppercase tracking-wider opacity-70">{LEVEL_LABELS[level]}</span>
      )}
    </span>
  );
}

export function SkillLegend() {
  return (
    <div className="flex flex-wrap gap-3 text-xs text-slate-400">
      {(['foundational','working','strong'] as const).map((lv) => (
        <span key={lv} className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 ${LEVEL_STYLES[lv]}`}>
          {LEVEL_LABELS[lv]}
        </span>
      ))}
    </div>
  );
}
