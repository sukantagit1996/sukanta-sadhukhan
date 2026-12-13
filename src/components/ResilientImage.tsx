import { useState } from 'react';
import { Shield } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Sukanta Sadhukhan Advisory',
  fallbackSubtitle = 'Howrah, West Bengal',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0B1F3A] text-white p-8 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-[#C9A45C]/50 flex items-center justify-center mb-4 text-[#C9A45C]">
          <Shield className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="font-display text-lg font-medium tracking-tight">{fallbackTitle}</p>
        <p className="text-xs text-slate-300 mt-1">{fallbackSubtitle}</p>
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
