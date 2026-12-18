import { useEffect } from 'react';

interface ImageLightboxProps {
  imageUrl: string;
  title?: string;
  subtitle?: string;
  description?: string;
  onClose: () => void;
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export function ImageLightbox({
  imageUrl,
  title,
  subtitle,
  description,
  onClose
}: ImageLightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title ?? 'Image preview'}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B1220] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div className="min-w-0">
            {title && (
              <h2 className="font-display truncate text-lg font-black tracking-tight text-white sm:text-xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-0.5 truncate text-xs font-semibold text-[#00D2FF]">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open image in new tab"
              className="hidden items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-bold text-white transition hover:border-[#00D2FF]/60 hover:text-[#00D2FF] sm:inline-flex"
            >
              <ExternalIcon />
              Open original
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="rounded-lg border border-white/15 bg-white/[0.05] p-2 text-white transition hover:border-white/30 hover:bg-white/10"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="flex flex-1 items-center justify-center overflow-auto bg-black/40 p-4 sm:p-6">
          <img
            src={imageUrl}
            alt={title ?? 'Preview'}
            className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>

        {/* Description */}
        {description && (
          <div className="border-t border-white/10 px-5 py-4 text-sm leading-6 text-slate-300">
            {description}
          </div>
        )}
      </div>
    </div>
  );
}