import type {
  ActiveFilterChip,
  CollectionSlug,
  CurrencyCode,
  ListingType,
  Property,
  PropertyCategory,
  PropertyFilters,
  SortOption,
} from '../types/property';

/**
 * Approximate illustrative conversion rates to USD for cross-currency
 * filtering and sorting across international markets.
 */
export const CURRENCY_TO_USD: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 1.08,
  GBP: 1.27,
  CAD: 0.73,
  AED: 0.2723,
};

export const DEFAULT_FILTERS: PropertyFilters = {
  listingType: 'all',
  location: '',
  type: 'all',
  collection: 'all',
  minPriceUsd: null,
  maxPriceUsd: null,
  minBedrooms: 0,
  minBathrooms: 0,
  query: '',
  savedOnly: false,
};

const COLLECTION_LABELS: Record<CollectionSlug, string> = {
  'city-residences': 'City Residences',
  'coastal-retreats': 'Coastal Retreats',
  'contemporary-villas': 'Contemporary Villas',
};

export function toUsdEquivalent(price: number, currency: CurrencyCode): number {
  return Math.round(price * CURRENCY_TO_USD[currency]);
}

export function formatPropertyPrice(
  price: number,
  currency: CurrencyCode,
  pricePeriod?: 'month'
): string {
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(price);
  const base = `${currency} ${formatted}`;
  return pricePeriod === 'month' ? `${base} / month` : base;
}

export function formatUsdCompact(amount: number): string {
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    const clean = Number.isInteger(millions) ? millions.toString() : millions.toFixed(1);
    return `USD ${clean}M`;
  }
  if (amount >= 1_000) {
    return `USD ${Math.round(amount / 1_000)}k`;
  }
  return `USD ${amount}`;
}

export function filterProperties(
  properties: Property[],
  filters: PropertyFilters,
  savedIds: string[] = []
): Property[] {
  const normalizedLocation = filters.location.trim().toLowerCase();
  const normalizedQuery = filters.query.trim().toLowerCase();
  const savedSet = new Set(savedIds);

  return properties.filter((property) => {
    if (filters.listingType !== 'all' && property.listingType !== filters.listingType) {
      return false;
    }

    if (filters.type !== 'all' && property.category !== filters.type) {
      return false;
    }

    if (filters.collection !== 'all' && property.collection !== filters.collection) {
      return false;
    }

    if (filters.savedOnly && !savedSet.has(property.id)) {
      return false;
    }

    if (normalizedLocation) {
      const locHaystack = `${property.city} ${property.district} ${property.country}`.toLowerCase();
      if (!locHaystack.includes(normalizedLocation)) {
        return false;
      }
    }

    if (normalizedQuery) {
      const searchHaystack = [
        property.title,
        property.city,
        property.district,
        property.country,
        property.category,
        property.summary,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchHaystack.includes(normalizedQuery)) {
        return false;
      }
    }

    const usdPrice = toUsdEquivalent(property.price, property.currency);
    if (filters.minPriceUsd !== null && usdPrice < filters.minPriceUsd) {
      return false;
    }
    if (filters.maxPriceUsd !== null && usdPrice > filters.maxPriceUsd) {
      return false;
    }

    if (filters.minBedrooms > 0 && property.bedrooms < filters.minBedrooms) {
      return false;
    }

    if (filters.minBathrooms > 0 && property.bathrooms < filters.minBathrooms) {
      return false;
    }

    return true;
  });
}

export function sortProperties(properties: Property[], sortBy: SortOption): Property[] {
  const copy = [...properties];
  switch (sortBy) {
    case 'price-asc':
      return copy.sort(
        (a, b) =>
          toUsdEquivalent(a.price, a.currency) - toUsdEquivalent(b.price, b.currency)
      );
    case 'price-desc':
      return copy.sort(
        (a, b) =>
          toUsdEquivalent(b.price, b.currency) - toUsdEquivalent(a.price, a.currency)
      );
    case 'newest':
    default:
      return copy.sort(
        (a, b) => new Date(b.listedDate).getTime() - new Date(a.listedDate).getTime()
      );
  }
}

export function getActiveFilterChips(filters: PropertyFilters): ActiveFilterChip[] {
  const chips: ActiveFilterChip[] = [];

  if (filters.listingType !== 'all') {
    chips.push({
      key: 'listingType',
      label: filters.listingType === 'buy' ? 'For Sale' : 'For Rent',
    });
  }
  if (filters.location.trim()) {
    chips.push({
      key: 'location',
      label: `Destination: ${filters.location.trim()}`,
    });
  }
  if (filters.type !== 'all') {
    chips.push({
      key: 'type',
      label: `Type: ${filters.type}`,
    });
  }
  if (filters.collection !== 'all') {
    chips.push({
      key: 'collection',
      label: COLLECTION_LABELS[filters.collection],
    });
  }
  if (filters.minPriceUsd !== null) {
    chips.push({
      key: 'minPriceUsd',
      label: `Min: ${formatUsdCompact(filters.minPriceUsd)}`,
    });
  }
  if (filters.maxPriceUsd !== null) {
    chips.push({
      key: 'maxPriceUsd',
      label: `Max: ${formatUsdCompact(filters.maxPriceUsd)}`,
    });
  }
  if (filters.minBedrooms > 0) {
    chips.push({
      key: 'minBedrooms',
      label: `${filters.minBedrooms}+ Bedrooms`,
    });
  }
  if (filters.minBathrooms > 0) {
    chips.push({
      key: 'minBathrooms',
      label: `${filters.minBathrooms}+ Bathrooms`,
    });
  }
  if (filters.query.trim()) {
    chips.push({
      key: 'query',
      label: `Search: "${filters.query.trim()}"`,
    });
  }
  if (filters.savedOnly) {
    chips.push({
      key: 'savedOnly',
      label: 'Saved Residences',
    });
  }

  return chips;
}

const VALID_LISTING_TYPES: ListingType[] = ['buy', 'rent'];
const VALID_CATEGORIES: PropertyCategory[] = [
  'Villa',
  'Apartment',
  'Penthouse',
  'House',
  'Townhouse',
];
const VALID_COLLECTIONS: CollectionSlug[] = [
  'city-residences',
  'coastal-retreats',
  'contemporary-villas',
];

export function parseFiltersFromSearch(search: string): PropertyFilters {
  const params = new URLSearchParams(search);
  const next: PropertyFilters = { ...DEFAULT_FILTERS };

  const listing = params.get('listingType');
  if (listing && VALID_LISTING_TYPES.includes(listing as ListingType)) {
    next.listingType = listing as ListingType;
  }

  const location = params.get('location');
  if (location) {
    next.location = location;
  }

  const type = params.get('type');
  if (type && VALID_CATEGORIES.includes(type as PropertyCategory)) {
    next.type = type as PropertyCategory;
  }

  const collection = params.get('collection');
  if (collection && VALID_COLLECTIONS.includes(collection as CollectionSlug)) {
    next.collection = collection as CollectionSlug;
  }

  const minPrice = params.get('minPrice');
  if (minPrice && !Number.isNaN(Number(minPrice)) && Number(minPrice) > 0) {
    next.minPriceUsd = Number(minPrice);
  }

  const maxPrice = params.get('maxPrice');
  if (maxPrice && !Number.isNaN(Number(maxPrice)) && Number(maxPrice) > 0) {
    next.maxPriceUsd = Number(maxPrice);
  }

  const minBeds = params.get('minBeds');
  if (minBeds && !Number.isNaN(Number(minBeds)) && Number(minBeds) > 0) {
    next.minBedrooms = Number(minBeds);
  }

  const minBaths = params.get('minBaths');
  if (minBaths && !Number.isNaN(Number(minBaths)) && Number(minBaths) > 0) {
    next.minBathrooms = Number(minBaths);
  }

  const q = params.get('q');
  if (q) {
    next.query = q;
  }

  if (params.get('saved') === '1') {
    next.savedOnly = true;
  }

  return next;
}

export function serializeFiltersToSearch(filters: PropertyFilters): string {
  const params = new URLSearchParams();
  if (filters.listingType !== 'all') params.set('listingType', filters.listingType);
  if (filters.location.trim()) params.set('location', filters.location.trim());
  if (filters.type !== 'all') params.set('type', filters.type);
  if (filters.collection !== 'all') params.set('collection', filters.collection);
  if (filters.minPriceUsd !== null) params.set('minPrice', String(filters.minPriceUsd));
  if (filters.maxPriceUsd !== null) params.set('maxPrice', String(filters.maxPriceUsd));
  if (filters.minBedrooms > 0) params.set('minBeds', String(filters.minBedrooms));
  if (filters.minBathrooms > 0) params.set('minBaths', String(filters.minBathrooms));
  if (filters.query.trim()) params.set('q', filters.query.trim());
  if (filters.savedOnly) params.set('saved', '1');

  const serialized = params.toString();
  return serialized ? `?${serialized}` : '';
}
