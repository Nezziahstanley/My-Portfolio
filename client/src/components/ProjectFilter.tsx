import { Search } from 'lucide-react';

export interface FilterOption {
  value: string;
  label: string;
}

export function ProjectFilter({
  categories, activeCategory, onCategoryChange,
  search, onSearchChange
}: {
  categories: FilterOption[];
  activeCategory: string;
  onCategoryChange: (v: string) => void;
  search: string;
  onSearchChange: (v: string) => void;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.value}
            onClick={() => onCategoryChange(c.value)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              activeCategory === c.value
                ? 'border-[#00D2FF]/60 bg-[#00D2FF]/10 text-[#00D2FF]'
                : 'border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-200'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="relative w-full md:w-72">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search projects…"
          className="w-full rounded-lg border border-white/10 bg-[#101828] py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-[#00D2FF]/50 focus:outline-none"
        />
      </div>
    </div>
  );
}
