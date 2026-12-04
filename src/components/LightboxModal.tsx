import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PropertyImage } from '../types/property';
import { MediaImage } from './MediaImage';

interface LightboxModalProps {
  images: PropertyImage[];
  currentIndex: number | null;
  propertyTitle: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  images,
  currentIndex,
  propertyTitle,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null && images.length > 0;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, currentIndex, images.length, onClose, onChangeIndex]);

  if (!isOpen || currentIndex === null) return null;

  const activeImage = images[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#20231F]/95 text-[#F7F6F2] flex flex-col justify-between p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${propertyTitle} photography lightbox`}
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="font-serif text-xl sm:text-2xl text-[#F7F6F2]">{propertyTitle}</p>
          <p className="text-xs text-white/60 tabular-nums">
            Photograph {currentIndex + 1} of {images.length}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="w-11 h-11 flex items-center justify-center border border-white/20 text-white hover:border-[#A98B63] hover:text-[#A98B63] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>
      </div>

      {/* Center image stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 sm:my-6 max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onChangeIndex((currentIndex - 1 + images.length) % images.length)
            }
            aria-label="Previous photograph"
            className="absolute left-0 sm:left-2 z-10 w-11 h-11 flex items-center justify-center bg-[#20231F]/80 border border-white/25 text-white hover:border-[#A98B63] hover:text-[#A98B63] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
          </button>
        )}

        <div className="w-full max-w-4xl aspect-[16/10] bg-black/40 border border-white/10 overflow-hidden">
          <MediaImage
            src={activeImage.src}
            alt={activeImage.alt}
            crop={activeImage.crop}
            loading="eager"
            className="w-full h-full"
          />
        </div>

        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
            aria-label="Next photograph"
            className="absolute right-0 sm:right-2 z-10 w-11 h-11 flex items-center justify-center bg-[#20231F]/80 border border-white/25 text-white hover:border-[#A98B63] hover:text-[#A98B63] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 stroke-[1.5]" />
          </button>
        )}
      </div>

      {/* Caption & thumbnails */}
      <div
        className="max-w-4xl w-full mx-auto space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-center text-sm text-white/80">{activeImage.caption}</p>
        {images.length > 1 && (
          <div className="flex items-center justify-center gap-3 overflow-x-auto pb-1">
            {images.map((img, idx) => (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                onClick={() => onChangeIndex(idx)}
                aria-label={`View photograph ${idx + 1}: ${img.caption}`}
                aria-current={idx === currentIndex ? 'true' : undefined}
                className={`w-20 h-14 shrink-0 overflow-hidden border transition-opacity cursor-pointer ${
                  idx === currentIndex
                    ? 'border-[#A98B63] opacity-100'
                    : 'border-white/20 opacity-50 hover:opacity-85'
                }`}
              >
                <MediaImage
                  src={img.src}
                  alt={img.alt}
                  crop={img.crop}
                  className="w-full h-full"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
