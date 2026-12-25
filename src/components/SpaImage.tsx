import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SpaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SpaImage({ src, alt, className = '', fallbackTitle }: SpaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#14533D] via-[#1C644B] to-[#0E3D2C] text-white/90 p-6 text-center ${className}`}
      >
        <Leaf className="w-8 h-8 mb-2 opacity-80" aria-hidden="true" />
        <span className="font-display text-base font-medium tracking-tight">
          {fallbackTitle ?? 'Syla Massage Home Spa'}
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
