import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import type { InsightArticle } from '../types/property';
import { MediaImage } from './MediaImage';

interface InsightModalProps {
  article: InsightArticle | null;
  onClose: () => void;
}

export function InsightModal({ article, onClose }: InsightModalProps) {
  const { navigate } = useRouter();

  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#20231F]/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-modal-title"
      onClick={onClose}
    >
      <article
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F7F6F2] border border-[#E7E4DD]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#F7F6F2]/95 backdrop-blur-xs border-b border-[#E7E4DD] px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#7A8175]">
            <span className="text-[#A98B63]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="w-10 h-10 flex items-center justify-center text-[#20231F] hover:text-[#A98B63] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        <div className="aspect-[16/9] w-full">
          <MediaImage
            src={article.image.src}
            alt={article.image.alt}
            crop={article.image.crop}
            loading="eager"
            className="w-full h-full"
          />
        </div>

        <div className="p-6 sm:p-10 space-y-6">
          <h2
            id="insight-modal-title"
            className="font-serif text-3xl sm:text-4xl text-[#20231F] leading-tight"
          >
            {article.title}
          </h2>

          <p className="font-serif italic text-xl text-[#20231F]/80 leading-relaxed">
            {article.excerpt}
          </p>

          <div className="space-y-4 text-[15px] leading-[1.75] text-[#20231F]/85">
            {article.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-6 border-t border-[#E7E4DD]">
            <h3 className="font-serif text-xl text-[#20231F] mb-3">
              Key Considerations
            </h3>
            <ul className="space-y-2.5 text-sm text-[#20231F]/80">
              {article.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-[#A98B63] font-medium tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-[#E7E4DD] flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#7A8175]">
              AUREL ESTATES Editorial Journal — Illustrative Demonstration
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('/contact');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.06em] hover:bg-[#A98B63] transition-colors cursor-pointer"
            >
              <span>Speak With an Advisor</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
