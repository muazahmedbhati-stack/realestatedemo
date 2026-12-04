import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { LOCATIONS_LIST, PROPERTIES } from '../data/properties';
import { formatPropertyPrice } from '../utils/propertyFilter';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PROPERTIES.filter((p) =>
        `${p.title} ${p.city} ${p.district} ${p.country} ${p.category}`
          .toLowerCase()
          .includes(trimmed)
      ).slice(0, 5)
    : PROPERTIES.slice(0, 4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = query.trim()
      ? `/properties?q=${encodeURIComponent(query.trim())}`
      : '/properties';
    onClose();
    navigate(target);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#20231F]/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Quick property search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#F7F6F2] border border-[#E7E4DD] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E7E4DD]">
          <span className="font-serif text-xl text-[#20231F]">Search Residences</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-10 h-10 flex items-center justify-center text-[#7A8175] hover:text-[#20231F] cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#7A8175] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <label htmlFor="global-search-input" className="sr-only">
              Search by residence name, city, or property type
            </label>
            <input
              ref={inputRef}
              id="global-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Dubai, London, Penthouse, Comporta..."
              className="w-full h-12 pl-10 pr-4 bg-white border border-[#E7E4DD] text-sm text-[#20231F] placeholder:text-[#7A8175] focus:border-[#A98B63] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-12 px-6 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.08em] hover:bg-[#A98B63] transition-colors whitespace-nowrap cursor-pointer"
          >
            Search
          </button>
        </form>

        {/* Quick destinations */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#7A8175]">
          <span>Destinations:</span>
          {LOCATIONS_LIST.slice(0, 6).map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => {
                onClose();
                navigate(`/properties?location=${encodeURIComponent(loc)}`);
              }}
              className="text-[#20231F] hover:text-[#A98B63] underline underline-offset-4 decoration-[#E7E4DD] hover:decoration-[#A98B63] transition-colors cursor-pointer"
            >
              {loc}
            </button>
          ))}
        </div>

        {/* Matching residences */}
        <div className="mt-6 pt-5 border-t border-[#E7E4DD]">
          <p className="text-[11px] tracking-[0.12em] text-[#7A8175] mb-3">
            {trimmed ? `Matching Residences (${matches.length})` : 'Selected Residences'}
          </p>
          {matches.length === 0 ? (
            <p className="text-sm text-[#7A8175] py-4">
              No residences directly match "{query}". Press Search to explore all properties.
            </p>
          ) : (
            <ul className="divide-y divide-[#E7E4DD]">
              {matches.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(`/properties/${item.slug}`);
                    }}
                    className="w-full py-3.5 flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <div>
                      <p className="font-serif text-lg text-[#20231F] group-hover:text-[#A98B63] transition-colors">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#7A8175]">
                        {item.city}, {item.country} · {item.category}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-medium text-[#20231F] tabular-nums">
                        {formatPropertyPrice(item.price, item.currency, item.pricePeriod)}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#7A8175] group-hover:text-[#A98B63] transition-colors" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
