import React, { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { LOCATIONS_LIST, PROPERTY_TYPES_LIST } from '../data/properties';
import type { ListingType, PropertyCategory } from '../types/property';
import { DEFAULT_FILTERS, serializeFiltersToSearch } from '../utils/propertyFilter';

const BUY_BUDGET_OPTIONS = [
  { label: 'Any Budget', value: '' },
  { label: 'Up to USD 2M', value: '2000000' },
  { label: 'Up to USD 3.5M', value: '3500000' },
  { label: 'Up to USD 5M', value: '5000000' },
  { label: 'Up to USD 10M', value: '10000000' },
];

const RENT_BUDGET_OPTIONS = [
  { label: 'Any Monthly Budget', value: '' },
  { label: 'Up to USD 12k / mo', value: '12000' },
  { label: 'Up to USD 20k / mo', value: '20000' },
  { label: 'Up to USD 30k / mo', value: '30000' },
];

export function HeroSearchBar() {
  const { navigate } = useRouter();
  const [listingType, setListingType] = useState<ListingType>('buy');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState<'all' | PropertyCategory>('all');
  const [maxBudget, setMaxBudget] = useState('');

  const budgetOptions =
    listingType === 'buy' ? BUY_BUDGET_OPTIONS : RENT_BUDGET_OPTIONS;

  const handleListingTypeChange = (next: ListingType) => {
    setListingType(next);
    setMaxBudget('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const search = serializeFiltersToSearch({
      ...DEFAULT_FILTERS,
      listingType,
      location,
      type: propertyType,
      maxPriceUsd: maxBudget ? Number(maxBudget) : null,
    });
    navigate(`/properties${search}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Search international properties"
      className="bg-white border border-[#E7E4DD] p-5 sm:p-6 lg:p-7 shadow-[0_18px_45px_-28px_rgba(32,35,31,0.22)]"
    >
      {/* Top row: Buy / Rent segmented selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-[#E7E4DD]">
        <div
          role="group"
          aria-label="Transaction type"
          className="inline-flex border border-[#E7E4DD] bg-[#F7F6F2] p-1"
        >
          <button
            type="button"
            onClick={() => handleListingTypeChange('buy')}
            aria-pressed={listingType === 'buy'}
            className={`px-5 py-2 text-xs tracking-[0.08em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
              listingType === 'buy'
                ? 'bg-[#20231F] text-[#F7F6F2]'
                : 'text-[#7A8175] hover:text-[#20231F]'
            }`}
          >
            Buy
          </button>
          <button
            type="button"
            onClick={() => handleListingTypeChange('rent')}
            aria-pressed={listingType === 'rent'}
            className={`px-5 py-2 text-xs tracking-[0.08em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
              listingType === 'rent'
                ? 'bg-[#20231F] text-[#F7F6F2]'
                : 'text-[#7A8175] hover:text-[#20231F]'
            }`}
          >
            Rent
          </button>
        </div>

        <p className="text-xs text-[#7A8175] hidden sm:block">
          Dubai · London · New York · Lisbon · Toronto · Marbella
        </p>
      </div>

      {/* Bottom row: Inputs + Submit */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5 items-end">
        <div className="lg:col-span-3">
          <label
            htmlFor="hero-location"
            className="block text-[11px] tracking-[0.1em] text-[#7A8175] mb-2"
          >
            Location
          </label>
          <input
            id="hero-location"
            list="hero-location-suggestions"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City, neighbourhood, or country"
            className="w-full h-11 px-3.5 bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] placeholder:text-[#7A8175]/80 focus:border-[#A98B63] focus:bg-white focus:outline-none transition-colors"
          />
          <datalist id="hero-location-suggestions">
            {LOCATIONS_LIST.map((loc) => (
              <option key={loc} value={loc} />
            ))}
          </datalist>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="hero-property-type"
            className="block text-[11px] tracking-[0.1em] text-[#7A8175] mb-2"
          >
            Property Type
          </label>
          <div className="relative">
            <select
              id="hero-property-type"
              value={propertyType}
              onChange={(e) =>
                setPropertyType(e.target.value as 'all' | PropertyCategory)
              }
              className="w-full h-11 pl-3.5 pr-9 appearance-none bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none transition-colors cursor-pointer"
            >
              <option value="all">All Property Types</option>
              {PROPERTY_TYPES_LIST.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-4 h-4 text-[#7A8175] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 stroke-[1.5]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="hero-budget"
            className="block text-[11px] tracking-[0.1em] text-[#7A8175] mb-2"
          >
            Budget (USD eq.)
          </label>
          <div className="relative">
            <select
              id="hero-budget"
              value={maxBudget}
              onChange={(e) => setMaxBudget(e.target.value)}
              className="w-full h-11 pl-3.5 pr-9 appearance-none bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none transition-colors cursor-pointer"
            >
              {budgetOptions.map((opt) => (
                <option key={opt.label} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-4 h-4 text-[#7A8175] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 stroke-[1.5]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="lg:col-span-3">
          <button
            type="submit"
            className="w-full h-11 px-6 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.08em] hover:bg-[#A98B63] transition-colors duration-200 inline-flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 stroke-[1.75] shrink-0" aria-hidden="true" />
            <span>Search Properties</span>
          </button>
        </div>
      </div>
    </form>
  );
}
