import { ExternalLink, Image as ImageIcon } from 'lucide-react';
import type { Project } from '../types';

export function ProjectCard({ project, onClick }: { project: Project; onClick?: () => void }) {
  const statusLabel =
    project.status === 'in_development' ? 'In development' :
    project.status === 'published' ? 'Completed' : 'Draft';
  const statusStyles =
    project.status === 'in_development' ? 'bg-amber-500/10 text-amber-300 border-amber-500/30' :
    'bg-[#00D2FF]/10 text-[#00D2FF] border-[#00D2FF]/30';

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#101828] transition hover:border-[#00D2FF]/40 hover:shadow-[0_0_40px_rgba(0,210,255,0.12)]">
      <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1220] to-[#101828]">
        {project.image_url ? (
          <img
            src={project.image_url}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-slate-600">
            <ImageIcon className="h-10 w-10" />
            <span className="text-xs uppercase tracking-widest">Screenshot pending</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-2">
          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${statusStyles}`}>
            {statusLabel}
          </span>
          {project.category_name && (
            <span className="text-[10px] uppercase tracking-wider text-slate-500">{project.category_name}</span>
          )}
        </div>
        <h3 className="text-lg font-semibold text-white">{project.title}</h3>
        <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-slate-400">{project.description}</p>

        {project.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((t) => (
              <span key={t} className="rounded bg-white/5 px-2 py-0.5 text-[10px] text-slate-400">{t}</span>
            ))}
          </div>
        )}

        <div className="mt-auto flex gap-2 pt-5">
          <button
            onClick={onClick}
            className="flex-1 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-200 transition hover:border-[#00D2FF]/40 hover:text-white"
          >
            View Details
          </button>
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-2 text-sm font-medium text-white transition hover:bg-[#1d4fd7]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
