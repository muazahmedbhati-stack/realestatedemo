import { useState } from 'react';
import { Building2 } from 'lucide-react';
import type { ImageCropMode } from '../types/property';

interface MediaImageProps {
  src: string;
  alt: string;
  crop?: ImageCropMode;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  zoomOnHover?: boolean;
}

/**
 * Resilient architectural image component with clean diptych half-cropping support
 * and a refined fallback surface if an asset fails to load.
 */
export function MediaImage({
  src,
  alt,
  crop = 'full',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  zoomOnHover = false,
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E7E4DD] text-[#7A8175] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-7 h-7 mb-2 stroke-[1.25] text-[#A98B63]" aria-hidden="true" />
        <span className="font-serif text-base text-[#20231F]">{alt}</span>
      </div>
    );
  }

  // For the split London photograph, isolate either the left Georgian portico
  // or the right residential terrace without showing the center white seam.
  if (crop === 'left-half') {
    return (
      <div className={`relative overflow-hidden bg-[#E7E4DD] ${className}`}>
        <div
          className={`w-full h-full ${
            zoomOnHover
              ? 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]'
              : ''
          }`}
        >
          <img
            src={src}
            alt={alt}
            loading={loading}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-[208%] max-w-none h-full object-cover object-left ${imgClassName}`}
          />
        </div>
      </div>
    );
  }

  if (crop === 'right-half') {
    return (
      <div className={`relative overflow-hidden bg-[#E7E4DD] ${className}`}>
        <div
          className={`w-full h-full ${
            zoomOnHover
              ? 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]'
              : ''
          }`}
        >
          <img
            src={src}
            alt={alt}
            loading={loading}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-[208%] max-w-none h-full object-cover object-right -translate-x-[52%] ${imgClassName}`}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E7E4DD] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${
          zoomOnHover
            ? 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]'
            : ''
        } ${imgClassName}`}
      />
    </div>
  );
}
