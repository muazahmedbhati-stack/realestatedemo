export type CurrencyCode = 'AED' | 'GBP' | 'EUR' | 'USD' | 'CAD';

export type ListingType = 'buy' | 'rent';

export type PropertyCategory =
  | 'Villa'
  | 'Apartment'
  | 'Penthouse'
  | 'House'
  | 'Townhouse';

export type CollectionSlug =
  | 'city-residences'
  | 'coastal-retreats'
  | 'contemporary-villas';

export type ImageCropMode = 'full' | 'left-half' | 'right-half';

export interface PropertyImage {
  src: string;
  alt: string;
  caption: string;
  crop?: ImageCropMode;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  city: string;
  district: string;
  country: string;
  listingType: ListingType;
  category: PropertyCategory;
  collection: CollectionSlug;
  price: number;
  currency: CurrencyCode;
  pricePeriod?: 'month';
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  areaSqft: number;
  plotSqm?: number;
  yearBuilt: number;
  listedDate: string; // ISO date string for sorting by newest
  featured: boolean;
  summary: string;
  description: string[];
  highlights: string[];
  interiorFeatures: string[];
  exteriorFeatures: string[];
  locationOverview: string;
  nearbyLandmarks: { name: string; distance: string }[];
  images: PropertyImage[];
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc';

export interface PropertyFilters {
  listingType: 'all' | ListingType;
  location: string;
  type: 'all' | PropertyCategory;
  collection: 'all' | CollectionSlug;
  minPriceUsd: number | null;
  maxPriceUsd: number | null;
  minBedrooms: number;
  minBathrooms: number;
  query: string;
  savedOnly: boolean;
}

export interface ActiveFilterChip {
  key: string;
  label: string;
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: PropertyImage;
  paragraphs: string[];
  keyTakeaways: string[];
}

export interface EnquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  message: string;
  preferredDate?: string;
}

export interface ContactFormData {
  enquiryType: string;
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}
