import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [doc, onClose]);

  if (!doc) return null;

  const isPrivacy = doc === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#20231F]/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#F7F6F2] border border-[#E7E4DD] p-6 sm:p-8 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#E7E4DD]">
          <h2 id="legal-modal-title" className="font-serif text-2xl text-[#20231F]">
            {isPrivacy ? 'Privacy Policy (Demo Notice)' : 'Terms of Use (Demo Notice)'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="w-10 h-10 flex items-center justify-center text-[#7A8175] hover:text-[#20231F] cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-[#20231F]/80">
          {isPrivacy ? (
            <>
              <p>
                AUREL ESTATES is a portfolio demonstration website. Form submissions,
                property enquiries, and newsletter subscriptions operate strictly
                within your local browser session for demonstration purposes.
              </p>
              <p>
                Saved property preferences are stored locally in your browser via
                localStorage and are not transmitted to an external server or CRM.
              </p>
            </>
          ) : (
            <>
              <p>
                All properties, locations, architectural specifications, and prices
                featured on AUREL ESTATES are fictional, illustrative demonstration
                examples and do not represent live or verified real estate listings.
              </p>
              <p>
                Currency conversions used for cross-market filtering are approximate
                reference rates intended solely to demonstrate international search
                functionality.
              </p>
            </>
          )}
        </div>

        <div className="pt-4 border-t border-[#E7E4DD] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.06em] hover:bg-[#A98B63] transition-colors cursor-pointer"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}
