import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_FILTERS,
  filterProperties,
  formatPropertyPrice,
  getActiveFilterChips,
  parseFiltersFromSearch,
  serializeFiltersToSearch,
  sortProperties,
  toUsdEquivalent,
} from './propertyFilter';
import type { Property } from '../types/property';

const SAMPLE_PROPERTIES: Property[] = [
  {
    id: 'p1',
    slug: 'palm-residence',
    title: 'Palm Residence',
    city: 'Dubai',
    district: 'Palm Jumeirah',
    country: 'UAE',
    listingType: 'buy',
    category: 'Villa',
    collection: 'contemporary-villas',
    price: 8950000,
    currency: 'AED',
    bedrooms: 5,
    bathrooms: 6,
    areaSqm: 640,
    areaSqft: 6889,
    yearBuilt: 2024,
    listedDate: '2026-10-15',
    featured: true,
    summary: 'Waterfront villa on Palm Jumeirah.',
    description: ['Description'],
    highlights: ['Private beach'],
    interiorFeatures: ['Travertine flooring'],
    exteriorFeatures: ['Infinity pool'],
    locationOverview: 'Palm Jumeirah.',
    nearbyLandmarks: [],
    images: [],
  },
  {
    id: 'p2',
    slug: 'kensington-house',
    title: 'Kensington House',
    city: 'London',
    district: 'Kensington',
    country: 'UK',
    listingType: 'buy',
    category: 'Apartment',
    collection: 'city-residences',
    price: 2450000,
    currency: 'GBP',
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 215,
    areaSqft: 2314,
    yearBuilt: 1895,
    listedDate: '2026-11-12',
    featured: true,
    summary: 'Period lateral apartment in Kensington.',
    description: ['Description'],
    highlights: ['Garden square views'],
    interiorFeatures: ['Herringbone oak'],
    exteriorFeatures: ['Private terrace'],
    locationOverview: 'Kensington.',
    nearbyLandmarks: [],
    images: [],
  },
  {
    id: 'p3',
    slug: 'lisbon-chiado-loft',
    title: 'Chiado Heritage Loft',
    city: 'Lisbon',
    district: 'Chiado',
    country: 'Portugal',
    listingType: 'rent',
    category: 'Apartment',
    collection: 'city-residences',
    price: 9200,
    currency: 'EUR',
    pricePeriod: 'month',
    bedrooms: 2,
    bathrooms: 2,
    areaSqm: 168,
    areaSqft: 1808,
    yearBuilt: 2023,
    listedDate: '2026-11-20',
    featured: false,
    summary: 'Architectural rental loft in Chiado.',
    description: ['Description'],
    highlights: ['River views'],
    interiorFeatures: ['Lioz limestone'],
    exteriorFeatures: ['Juliet balconies'],
    locationOverview: 'Chiado, Lisbon.',
    nearbyLandmarks: [],
    images: [],
  },
];

test('filters by listingType, location, category, bedrooms, and savedIds', () => {
  const dubaiVillas = filterProperties(SAMPLE_PROPERTIES, {
    ...DEFAULT_FILTERS,
    listingType: 'buy',
    location: 'dubai',
    type: 'Villa',
    minBedrooms: 4,
  });
  assert.equal(dubaiVillas.length, 1);
  assert.equal(dubaiVillas[0].slug, 'palm-residence');

  const rentals = filterProperties(SAMPLE_PROPERTIES, {
    ...DEFAULT_FILTERS,
    listingType: 'rent',
  });
  assert.equal(rentals.length, 1);
  assert.equal(rentals[0].slug, 'lisbon-chiado-loft');

  const savedOnly = filterProperties(
    SAMPLE_PROPERTIES,
    { ...DEFAULT_FILTERS, savedOnly: true },
    ['p2']
  );
  assert.equal(savedOnly.length, 1);
  assert.equal(savedOnly[0].id, 'p2');
});

test('filters cross-currency price ranges using USD normalization', () => {
  // Palm Residence AED 8,950,000 ~= USD 2,437,085
  // Kensington House GBP 2,450,000 ~= USD 3,111,500
  assert.ok(toUsdEquivalent(2450000, 'GBP') > toUsdEquivalent(8950000, 'AED'));

  const highRange = filterProperties(SAMPLE_PROPERTIES, {
    ...DEFAULT_FILTERS,
    minPriceUsd: 2_800_000,
  });
  assert.equal(highRange.length, 1);
  assert.equal(highRange[0].slug, 'kensington-house');
});

test('sorts by newest, price-asc, and price-desc accurately', () => {
  const newest = sortProperties(SAMPLE_PROPERTIES, 'newest');
  assert.deepEqual(
    newest.map((p) => p.id),
    ['p3', 'p2', 'p1']
  );

  const lowToHigh = sortProperties(SAMPLE_PROPERTIES, 'price-asc');
  assert.deepEqual(
    lowToHigh.map((p) => p.id),
    ['p3', 'p1', 'p2']
  );

  const highToLow = sortProperties(SAMPLE_PROPERTIES, 'price-desc');
  assert.deepEqual(
    highToLow.map((p) => p.id),
    ['p2', 'p1', 'p3']
  );
});

test('serializes and parses filter query parameters round-trip', () => {
  const original = {
    ...DEFAULT_FILTERS,
    listingType: 'buy' as const,
    location: 'London',
    type: 'Apartment' as const,
    minPriceUsd: 1_500_000,
    minBedrooms: 3,
  };
  const query = serializeFiltersToSearch(original);
  const parsed = parseFiltersFromSearch(query);
  assert.deepEqual(parsed, original);
});

test('generates readable active filter chips and formatted prices', () => {
  assert.equal(formatPropertyPrice(8950000, 'AED'), 'AED 8,950,000');
  assert.equal(formatPropertyPrice(9200, 'EUR', 'month'), 'EUR 9,200 / month');

  const chips = getActiveFilterChips({
    ...DEFAULT_FILTERS,
    listingType: 'buy',
    location: 'Dubai',
    minBedrooms: 4,
  });
  assert.equal(chips.length, 3);
  assert.equal(chips[0].label, 'For Sale');
});
