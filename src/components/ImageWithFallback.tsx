import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

export function ImageWithFallback({
  src,
  alt,
  fallbackLabel,
  className = '',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#FDEFF4] via-[#FFF9FB] to-[#E5F1FA] p-6 text-center text-[#9E345E] ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F3D5E1] bg-white shadow-xs">
          <ImageOff className="h-5 w-5 text-[#9E345E]" />
        </div>
        <span className="font-display text-base font-semibold tracking-tight text-[#2D1D25]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
