interface PageHeaderProps {
  eyebrow: string;
  title: string;
  intro?: string;
}

export function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden border-b border-slate-200 bg-[#0B1220] pt-24 pb-16 text-white md:pt-32 md:pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <p className="fade-up mb-3 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#00D2FF]">
          {eyebrow}
        </p>
        <h1 className="fade-up fade-up-delay-1 text-4xl font-black tracking-tight text-white md:text-5xl">
          {title}
        </h1>
        {intro && (
          <p className="fade-up fade-up-delay-2 mt-4 max-w-2xl text-lg leading-relaxed text-slate-400">
            {intro}
          </p>
        )}
      </div>
    </header>
  );
}