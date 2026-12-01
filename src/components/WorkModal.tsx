import { useEffect } from 'react';
import { X, Check } from 'lucide-react';
import type { WorkItem } from '../data/portfolioData';
import { BowOrnament, CornerLaceFlourish } from './CoquetteOrnaments';
import { ImageWithFallback } from './ImageWithFallback';

interface WorkModalProps {
  work: WorkItem | null;
  onClose: () => void;
}

export function WorkModal({ work, onClose }: WorkModalProps) {
  useEffect(() => {
    if (!work) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D1D25]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#F2D2DF] bg-[#FFF9FB] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail karya"
          className="absolute top-3 right-3 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#F2D2DF] bg-white/95 text-[#2D1D25] shadow-sm transition-colors hover:bg-[#FDEFF4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#F2D2DF] bg-[#FDEFF4]">
          <ImageWithFallback
            src={work.imageUrl}
            alt={work.imageAlt}
            fallbackLabel={work.fallbackLabel}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative p-6 sm:p-8">
          <div className="pointer-events-none absolute right-4 bottom-4 opacity-75">
            <CornerLaceFlourish position="bottom-right" />
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C4351]">
              <span className="font-semibold text-[#9E345E]">{work.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{work.role}</span>
            </div>
            <BowOrnament tone="pink" className="h-6 w-10 shrink-0" />
          </div>

          <h3
            id="work-modal-title"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2D1D25] sm:text-4xl"
          >
            {work.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-[#5C4351] sm:text-base">
            {work.fullDesc}
          </p>

          <div className="mt-6 border-t border-[#F2D2DF] pt-5">
            <h4 className="font-display text-lg font-semibold text-[#2D1D25]">
              Poin Pelaksanaan Utama
            </h4>
            <ul className="mt-3 space-y-2.5">
              {work.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#5C4351]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2C5E8A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-full bg-[#B4436C] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E345E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C] focus-visible:ring-offset-2"
            >
              Tutup Detail
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
