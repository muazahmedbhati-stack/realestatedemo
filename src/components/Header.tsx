import { useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';

interface HeaderProps {
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { label: 'Properties', to: '/properties', match: (path: string, search: string) => path === '/properties' && !search.includes('listingType=') },
  { label: 'Buy', to: '/properties?listingType=buy', match: (path: string, search: string) => path === '/properties' && search.includes('listingType=buy') },
  { label: 'Rent', to: '/properties?listingType=rent', match: (path: string, search: string) => path === '/properties' && search.includes('listingType=rent') },
  { label: 'Sell', to: '/contact?enquiry=Selling%20Your%20Property', match: (path: string, search: string) => path === '/contact' && search.includes('Selling') },
  { label: 'About', to: '/about', match: (path: string) => path === '/about' },
  { label: 'Insights', to: '/#insights', match: (_path: string, _search: string, hash: string) => hash === '#insights' },
];

export function Header({ onOpenSearch }: HeaderProps) {
  const { pathname, search, hash } = useRouter();
  const { savedIds } = useSavedProperties();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHomepage = pathname === '/';
  const isTransparent = isHomepage && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname, search, hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          isTransparent
            ? 'bg-transparent text-white border-b border-white/15'
            : 'bg-[#F7F6F2]/96 backdrop-blur-sm text-[#20231F] border-b border-[#E7E4DD]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-6">
          {/* LEFT: Wordmark */}
          <Link
            to="/"
            className="font-serif text-xl sm:text-2xl tracking-[0.18em] font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            AUREL ESTATES
          </Link>

          {/* CENTER: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const active = item.match(pathname, search, hash);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`relative py-1 text-[13px] tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isTransparent
                      ? active
                        ? 'text-white'
                        : 'text-white/85 hover:text-white'
                      : active
                        ? 'text-[#20231F] font-medium'
                        : 'text-[#20231F]/75 hover:text-[#20231F]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1px] transition-transform duration-200 origin-left ${
                      active
                        ? 'scale-x-100 bg-[#A98B63]'
                        : 'scale-x-0 bg-[#A98B63]'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Search & Consultation Action */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Open quick property search"
              className={`w-10 h-10 flex items-center justify-center transition-colors duration-200 cursor-pointer ${
                isTransparent
                  ? 'text-white/90 hover:text-white'
                  : 'text-[#20231F]/80 hover:text-[#A98B63]'
              }`}
            >
              <Search className="w-[18px] h-[18px] stroke-[1.5]" />
            </button>

            <Link
              to="/contact"
              className={`px-5 py-2.5 text-[13px] tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                isTransparent
                  ? 'border border-white/60 text-white hover:bg-white hover:text-[#20231F]'
                  : 'bg-[#20231F] text-[#F7F6F2] hover:bg-[#A98B63] hover:text-white'
              }`}
            >
              Book a Consultation
            </Link>
          </div>

          {/* MOBILE RIGHT ACTIONS */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <Link
              to="/contact"
              className={`px-3 py-1.5 text-xs tracking-[0.04em] whitespace-nowrap transition-colors ${
                isTransparent
                  ? 'border border-white/50 text-white'
                  : 'border border-[#20231F]/25 text-[#20231F]'
              }`}
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="w-11 h-11 flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[1.5]" />
              ) : (
                <Menu className="w-5 h-5 stroke-[1.5]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#F7F6F2] text-[#20231F] pt-20 px-6 pb-10 flex flex-col justify-between overflow-y-auto lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSearch();
              }}
              className="w-full flex items-center justify-between px-4 py-3.5 mb-6 border border-[#E7E4DD] bg-white text-sm text-[#7A8175] cursor-pointer"
            >
              <span>Search by city, residence, or type</span>
              <Search className="w-4 h-4 text-[#20231F] stroke-[1.5]" />
            </button>

            <nav aria-label="Mobile links" className="divide-y divide-[#E7E4DD]">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="block py-4 font-serif text-2xl text-[#20231F] hover:text-[#A98B63] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              {savedIds.length > 0 && (
                <Link
                  to="/properties?saved=1"
                  className="flex items-center justify-between py-4 font-serif text-2xl text-[#20231F] hover:text-[#A98B63] transition-colors"
                >
                  <span>Saved Residences</span>
                  <span className="font-sans text-sm text-[#A98B63] tabular-nums">
                    {savedIds.length}
                  </span>
                </Link>
              )}
            </nav>
          </div>

          <div className="pt-8 border-t border-[#E7E4DD] space-y-4">
            <p className="text-sm text-[#7A8175]">
              Exceptional properties. Considered living.
            </p>
            <Link
              to="/contact"
              className="block w-full text-center py-3.5 px-6 bg-[#20231F] text-[#F7F6F2] text-sm tracking-[0.04em] hover:bg-[#A98B63] transition-colors"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
