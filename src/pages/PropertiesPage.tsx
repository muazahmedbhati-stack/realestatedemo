import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Heart,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import {
  LOCATIONS_LIST,
  PROPERTIES,
  PROPERTY_TYPES_LIST,
} from '../data/properties';
import type {
  ListingType,
  PropertyCategory,
  PropertyFilters,
  SortOption,
} from '../types/property';
import {
  DEFAULT_FILTERS,
  filterProperties,
  getActiveFilterChips,
  parseFiltersFromSearch,
  serializeFiltersToSearch,
  sortProperties,
} from '../utils/propertyFilter';
import { PropertyCard } from '../components/PropertyCard';

const MIN_PRICE_OPTIONS = [
  { label: 'No Minimum', value: '' },
  { label: 'USD 5k+', value: '5000' },
  { label: 'USD 500k+', value: '500000' },
  { label: 'USD 1.5M+', value: '1500000' },
  { label: 'USD 2.5M+', value: '2500000' },
  { label: 'USD 4M+', value: '4000000' },
];

const MAX_PRICE_OPTIONS = [
  { label: 'No Maximum', value: '' },
  { label: 'Up to USD 25k', value: '25000' },
  { label: 'Up to USD 2M', value: '2000000' },
  { label: 'Up to USD 3.5M', value: '3500000' },
  { label: 'Up to USD 5M', value: '5000000' },
  { label: 'Up to USD 10M', value: '10000000' },
];

const PAGE_SIZE = 6;

export function PropertiesPage() {
  const { search, navigate } = useRouter();
  const { savedIds } = useSavedProperties();

  const [filters, setFilters] = useState<PropertyFilters>(() =>
    parseFiltersFromSearch(search)
  );
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Sync when URL search changes externally (e.g., clicking Buy / Rent in Header)
  useEffect(() => {
    setFilters(parseFiltersFromSearch(search));
    setVisibleCount(PAGE_SIZE);
  }, [search]);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileDrawerOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileDrawerOpen]);

  const applyFilters = (next: PropertyFilters) => {
    setFilters(next);
    setVisibleCount(PAGE_SIZE);
    const nextSearch = serializeFiltersToSearch(next);
    navigate(`/properties${nextSearch}`, { replace: true });
  };

  const handleClearAll = () => {
    applyFilters({ ...DEFAULT_FILTERS });
  };

  const handleRemoveChip = (key: string) => {
    const next: PropertyFilters = { ...filters };
    switch (key) {
      case 'listingType':
        next.listingType = 'all';
        break;
      case 'location':
        next.location = '';
        break;
      case 'type':
        next.type = 'all';
        break;
      case 'collection':
        next.collection = 'all';
        break;
      case 'minPriceUsd':
        next.minPriceUsd = null;
        break;
      case 'maxPriceUsd':
        next.maxPriceUsd = null;
        break;
      case 'minBedrooms':
        next.minBedrooms = 0;
        break;
      case 'minBathrooms':
        next.minBathrooms = 0;
        break;
      case 'query':
        next.query = '';
        break;
      case 'savedOnly':
        next.savedOnly = false;
        break;
    }
    applyFilters(next);
  };

  const filtered = useMemo(() => {
    const matches = filterProperties(PROPERTIES, filters, savedIds);
    return sortProperties(matches, sortBy);
  }, [filters, savedIds, sortBy]);

  const activeChips = useMemo(() => getActiveFilterChips(filters), [filters]);
  const visibleProperties = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const renderFilterControls = (idPrefix: string) => (
    <div className="space-y-6">
      {/* 1. Buy / Rent */}
      <div>
        <span className="block text-[11px] tracking-[0.12em] text-[#7A8175] mb-2.5">
          Acquisition Type
        </span>
        <div className="grid grid-cols-3 border border-[#E7E4DD] bg-[#F7F6F2] p-1">
          {(['all', 'buy', 'rent'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() =>
                applyFilters({
                  ...filters,
                  listingType: mode as 'all' | ListingType,
                })
              }
              aria-pressed={filters.listingType === mode}
              className={`py-2 text-xs tracking-[0.06em] transition-colors cursor-pointer ${
                filters.listingType === mode
                  ? 'bg-[#20231F] text-[#F7F6F2]'
                  : 'text-[#7A8175] hover:text-[#20231F]'
              }`}
            >
              {mode === 'all' ? 'All' : mode === 'buy' ? 'Buy' : 'Rent'}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Location */}
      <div>
        <label
          htmlFor={`${idPrefix}-location`}
          className="block text-[11px] tracking-[0.12em] text-[#7A8175] mb-2"
        >
          Destination
        </label>
        <div className="relative">
          <select
            id={`${idPrefix}-location`}
            value={filters.location}
            onChange={(e) => applyFilters({ ...filters, location: e.target.value })}
            className="w-full h-11 pl-3 pr-9 appearance-none bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none cursor-pointer"
          >
            <option value="">All Destinations</option>
            {LOCATIONS_LIST.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
            <option value="Portugal">Portugal (Lisbon &amp; Comporta)</option>
          </select>
          <ChevronDown
            className="w-4 h-4 text-[#7A8175] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 stroke-[1.5]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* 3. Property Type */}
      <div>
        <label
          htmlFor={`${idPrefix}-type`}
          className="block text-[11px] tracking-[0.12em] text-[#7A8175] mb-2"
        >
          Property Type
        </label>
        <div className="relative">
          <select
            id={`${idPrefix}-type`}
            value={filters.type}
            onChange={(e) =>
              applyFilters({
                ...filters,
                type: e.target.value as 'all' | PropertyCategory,
              })
            }
            className="w-full h-11 pl-3 pr-9 appearance-none bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none cursor-pointer"
          >
            <option value="all">All Types</option>
            {PROPERTY_TYPES_LIST.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <ChevronDown
            className="w-4 h-4 text-[#7A8175] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 stroke-[1.5]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* 4 & 5. Min / Max Price */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor={`${idPrefix}-min-price`}
            className="block text-[11px] tracking-[0.12em] text-[#7A8175] mb-2"
          >
            Min Price (USD)
          </label>
          <div className="relative">
            <select
              id={`${idPrefix}-min-price`}
              value={filters.minPriceUsd ?? ''}
              onChange={(e) =>
                applyFilters({
                  ...filters,
                  minPriceUsd: e.target.value ? Number(e.target.value) : null,
                })
              }
              className="w-full h-11 pl-2.5 pr-7 appearance-none bg-[#F7F6F2] border border-[#E7E4DD] text-xs text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none cursor-pointer"
            >
              {MIN_PRICE_OPTIONS.map((opt) => (
                <option key={opt.label} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-3.5 h-3.5 text-[#7A8175] pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 stroke-[1.5]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-max-price`}
            className="block text-[11px] tracking-[0.12em] text-[#7A8175] mb-2"
          >
            Max Price (USD)
          </label>
          <div className="relative">
            <select
              id={`${idPrefix}-max-price`}
              value={filters.maxPriceUsd ?? ''}
              onChange={(e) =>
                applyFilters({
                  ...filters,
                  maxPriceUsd: e.target.value ? Number(e.target.value) : null,
                })
              }
              className="w-full h-11 pl-2.5 pr-7 appearance-none bg-[#F7F6F2] border border-[#E7E4DD] text-xs text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none cursor-pointer"
            >
              {MAX_PRICE_OPTIONS.map((opt) => (
                <option key={opt.label} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-3.5 h-3.5 text-[#7A8175] pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 stroke-[1.5]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* 6. Min Bedrooms */}
      <div>
        <span className="block text-[11px] tracking-[0.12em] text-[#7A8175] mb-2.5">
          Minimum Bedrooms
        </span>
        <div className="grid grid-cols-5 gap-1.5">
          {[0, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => applyFilters({ ...filters, minBedrooms: num })}
              aria-pressed={filters.minBedrooms === num}
              className={`h-10 text-xs tabular-nums border transition-colors cursor-pointer ${
                filters.minBedrooms === num
                  ? 'bg-[#20231F] text-[#F7F6F2] border-[#20231F]'
                  : 'bg-[#F7F6F2] text-[#20231F] border-[#E7E4DD] hover:border-[#A98B63]'
              }`}
            >
              {num === 0 ? 'Any' : `${num}+`}
            </button>
          ))}
        </div>
      </div>

      {/* 7. Min Bathrooms */}
      <div>
        <span className="block text-[11px] tracking-[0.12em] text-[#7A8175] mb-2.5">
          Minimum Bathrooms
        </span>
        <div className="grid grid-cols-5 gap-1.5">
          {[0, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => applyFilters({ ...filters, minBathrooms: num })}
              aria-pressed={filters.minBathrooms === num}
              className={`h-10 text-xs tabular-nums border transition-colors cursor-pointer ${
                filters.minBathrooms === num
                  ? 'bg-[#20231F] text-[#F7F6F2] border-[#20231F]'
                  : 'bg-[#F7F6F2] text-[#20231F] border-[#E7E4DD] hover:border-[#A98B63]'
              }`}
            >
              {num === 0 ? 'Any' : `${num}+`}
            </button>
          ))}
        </div>
      </div>

      {/* Saved residences filter */}
      <div className="pt-4 border-t border-[#E7E4DD]">
        <button
          type="button"
          onClick={() =>
            applyFilters({ ...filters, savedOnly: !filters.savedOnly })
          }
          aria-pressed={filters.savedOnly}
          className={`w-full h-11 px-4 border flex items-center justify-between text-xs tracking-[0.06em] transition-colors cursor-pointer ${
            filters.savedOnly
              ? 'bg-[#20231F] text-[#F7F6F2] border-[#20231F]'
              : 'bg-[#F7F6F2] text-[#20231F] border-[#E7E4DD] hover:border-[#A98B63]'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <Heart
              className={`w-3.5 h-3.5 ${filters.savedOnly ? 'fill-[#A98B63] text-[#A98B63]' : ''}`}
              aria-hidden="true"
            />
            <span>Saved Residences</span>
          </span>
          <span className="tabular-nums">{savedIds.length}</span>
        </button>
      </div>

      {activeChips.length > 0 && (
        <button
          type="button"
          onClick={handleClearAll}
          className="w-full py-2.5 text-xs tracking-[0.08em] text-[#7A8175] hover:text-[#20231F] border border-[#E7E4DD] hover:border-[#20231F] transition-colors cursor-pointer"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="pt-20 lg:pt-24 bg-[#F7F6F2] min-h-screen">
      {/* Page Header */}
      <section className="border-b border-[#E7E4DD] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-14 space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs text-[#7A8175]">
            <ol className="flex items-center gap-2">
              <li>
                <Link to="/" className="hover:text-[#20231F] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#20231F]">
                Properties
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <h1 className="font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.08] text-[#20231F] font-normal">
                Discover Exceptional Properties
              </h1>
              <p className="text-sm sm:text-base text-[#7A8175] leading-relaxed">
                Browse our illustrative international portfolio across Dubai,
                London, New York, Lisbon, Toronto, and Marbella. All listings and
                prices are fictional demonstration examples.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full lg:w-96">
              <label htmlFor="listings-search" className="sr-only">
                Search properties by name, neighbourhood, or city
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#7A8175] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="listings-search"
                  type="search"
                  value={filters.query}
                  onChange={(e) =>
                    applyFilters({ ...filters, query: e.target.value })
                  }
                  placeholder="Search by residence, district, or city..."
                  className="w-full h-12 pl-10 pr-4 bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] placeholder:text-[#7A8175] focus:border-[#A98B63] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-14">
        {/* Toolbar row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E7E4DD]">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 h-11 px-4 bg-white border border-[#E7E4DD] text-xs tracking-[0.08em] text-[#20231F] cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              <span>Filters</span>
              {activeChips.length > 0 && (
                <span className="text-[#A98B63] tabular-nums">
                  ({activeChips.length})
                </span>
              )}
            </button>

            <p className="text-sm text-[#7A8175] tabular-nums" data-testid="results-count">
              Showing{' '}
              <span className="text-[#20231F] font-medium">
                {filtered.length}
              </span>{' '}
              {filtered.length === 1 ? 'residence' : 'residences'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor="listings-sort"
                className="text-xs text-[#7A8175] hidden sm:inline"
              >
                Sort by
              </label>
              <div className="relative">
                <select
                  id="listings-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-10 pl-3 pr-8 appearance-none bg-white border border-[#E7E4DD] text-xs text-[#20231F] focus:border-[#A98B63] focus:outline-none cursor-pointer"
                >
                  <option value="newest">Newest Listings</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <ChevronDown
                  className="w-3.5 h-3.5 text-[#7A8175] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 stroke-[1.5]"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div
              role="group"
              aria-label="View layout"
              className="hidden sm:inline-flex border border-[#E7E4DD] bg-white p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`w-9 h-9 flex items-center justify-center transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#20231F] text-[#F7F6F2]'
                    : 'text-[#7A8175] hover:text-[#20231F]'
                }`}
              >
                <LayoutGrid className="w-4 h-4 stroke-[1.5]" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                className={`w-9 h-9 flex items-center justify-center transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#20231F] text-[#F7F6F2]'
                    : 'text-[#7A8175] hover:text-[#20231F]'
                }`}
              >
                <List className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>
          </div>
        </div>

        {/* Active filter chips */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5 mb-8">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => handleRemoveChip(chip.key)}
                aria-label={`Remove filter ${chip.label}`}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E7E4DD] text-xs text-[#20231F] hover:border-[#A98B63] transition-colors cursor-pointer"
              >
                <span>{chip.label}</span>
                <X className="w-3 h-3 text-[#7A8175]" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={handleClearAll}
              className="text-xs text-[#A98B63] hover:text-[#20231F] underline underline-offset-4 ml-2 cursor-pointer"
            >
              Clear all filters
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Desktop Sidebar */}
          <aside
            aria-label="Filter properties"
            className="hidden lg:block lg:col-span-3 bg-white border border-[#E7E4DD] p-6 sticky top-28"
          >
            <h2 className="font-serif text-2xl text-[#20231F] pb-4 mb-6 border-b border-[#E7E4DD]">
              Refine Search
            </h2>
            {renderFilterControls('desktop')}
          </aside>

          {/* Results Area */}
          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="bg-white border border-[#E7E4DD] p-12 sm:p-16 text-center space-y-5">
                <h2 className="font-serif text-3xl text-[#20231F]">
                  No residences match your current criteria.
                </h2>
                <p className="text-sm text-[#7A8175] max-w-md mx-auto leading-relaxed">
                  Adjust your price threshold, bedroom count, or destination to
                  view more architectural properties in our portfolio.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="px-6 py-3 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.08em] hover:bg-[#A98B63] transition-colors cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                  <Link
                    to="/contact"
                    className="px-6 py-3 border border-[#E7E4DD] text-xs tracking-[0.08em] text-[#20231F] hover:border-[#20231F] transition-colors"
                  >
                    Request Private Sourcing
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-10">
                <div
                  className={
                    viewMode === 'list'
                      ? 'flex flex-col gap-6'
                      : 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-7'
                  }
                >
                  {visibleProperties.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      layout={viewMode}
                    />
                  ))}
                </div>

                {hasMore && (
                  <div className="pt-4 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                      className="px-8 py-3.5 border border-[#20231F] text-xs tracking-[0.1em] text-[#20231F] hover:bg-[#20231F] hover:text-[#F7F6F2] transition-colors cursor-pointer"
                    >
                      Load More Properties ({filtered.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-In Filter Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#20231F]/60 backdrop-blur-xs flex justify-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter properties"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white h-full overflow-y-auto p-6 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E7E4DD]">
                <h2 className="font-serif text-2xl text-[#20231F]">
                  Refine Search
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Close filters"
                  className="w-10 h-10 flex items-center justify-center text-[#20231F] cursor-pointer"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>
              {renderFilterControls('mobile')}
            </div>

            <div className="pt-6 mt-6 border-t border-[#E7E4DD]">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="w-full py-3.5 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.08em] cursor-pointer"
              >
                Show {filtered.length}{' '}
                {filtered.length === 1 ? 'Residence' : 'Residences'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
