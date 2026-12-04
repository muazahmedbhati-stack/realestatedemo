import { ArrowRight, Heart } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import type { Property } from '../types/property';
import { formatPropertyPrice } from '../utils/propertyFilter';
import { MediaImage } from './MediaImage';

interface PropertyCardProps {
  property: Property;
  layout?: 'grid' | 'list';
}

export function PropertyCard({ property, layout = 'grid' }: PropertyCardProps) {
  const { isSaved, toggleSaved } = useSavedProperties();
  const saved = isSaved(property.id);
  const primaryImage = property.images[0];
  const priceLabel = formatPropertyPrice(
    property.price,
    property.currency,
    property.pricePeriod
  );

  if (layout === 'list') {
    return (
      <article className="group bg-white border border-[#E7E4DD] transition-colors duration-200 hover:border-[#A98B63]/60 grid grid-cols-1 md:grid-cols-12">
        <div className="relative md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[260px]">
          <Link to={`/properties/${property.slug}`} className="block w-full h-full">
            <MediaImage
              src={primaryImage?.src || ''}
              alt={primaryImage?.alt || property.title}
              crop={primaryImage?.crop}
              zoomOnHover
              className="w-full h-full"
            />
          </Link>
          <button
            type="button"
            onClick={() => toggleSaved(property.id)}
            aria-pressed={saved}
            aria-label={
              saved
                ? `Remove ${property.title} from saved properties`
                : `Save ${property.title} to favourites`
            }
            className={`absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-[#F7F6F2]/92 backdrop-blur-xs border border-[#E7E4DD] transition-colors duration-200 cursor-pointer ${
              saved
                ? 'text-[#A98B63] border-[#A98B63]'
                : 'text-[#20231F] hover:text-[#A98B63]'
            }`}
          >
            <Heart
              className={`w-4 h-4 stroke-[1.6] ${saved ? 'fill-[#A98B63]' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs tracking-[0.08em] text-[#7A8175]">
              <span>
                {property.city}, {property.country}
              </span>
              <span aria-hidden="true">·</span>
              <span>{property.category}</span>
              <span aria-hidden="true">·</span>
              <span>{property.listingType === 'buy' ? 'For Sale' : 'For Rent'}</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h3 className="font-serif text-2xl sm:text-[28px] text-[#20231F] leading-tight">
                <Link
                  to={`/properties/${property.slug}`}
                  className="hover:text-[#A98B63] transition-colors"
                >
                  {property.title}
                </Link>
              </h3>
              <p className="font-sans text-base font-medium text-[#20231F] tabular-nums whitespace-nowrap">
                {priceLabel}
              </p>
            </div>

            <p className="text-sm text-[#7A8175] leading-relaxed line-clamp-2">
              {property.summary}
            </p>
          </div>

          <div className="pt-5 border-t border-[#E7E4DD] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-xs text-[#20231F]/80 tabular-nums">
              <span>{property.bedrooms} Beds</span>
              <span className="text-[#E7E4DD]" aria-hidden="true">|</span>
              <span>{property.bathrooms} Baths</span>
              <span className="text-[#E7E4DD]" aria-hidden="true">|</span>
              <span>{property.areaSqm.toLocaleString()} sqm</span>
            </div>

            <Link
              to={`/properties/${property.slug}`}
              className="inline-flex items-center gap-2 text-xs tracking-[0.08em] text-[#20231F] hover:text-[#A98B63] transition-colors whitespace-nowrap"
            >
              <span>View Property</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white border border-[#E7E4DD] transition-all duration-300 hover:border-[#A98B63]/60 hover:-translate-y-0.5 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link to={`/properties/${property.slug}`} className="block w-full h-full">
          <MediaImage
            src={primaryImage?.src || ''}
            alt={primaryImage?.alt || property.title}
            crop={primaryImage?.crop}
            zoomOnHover
            className="w-full h-full"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleSaved(property.id)}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${property.title} from saved properties`
              : `Save ${property.title} to favourites`
          }
          className={`absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-[#F7F6F2]/92 backdrop-blur-xs border border-[#E7E4DD] transition-colors duration-200 cursor-pointer ${
            saved
              ? 'text-[#A98B63] border-[#A98B63]'
              : 'text-[#20231F] hover:text-[#A98B63]'
          }`}
        >
          <Heart
            className={`w-4 h-4 stroke-[1.6] ${saved ? 'fill-[#A98B63]' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs tracking-[0.06em] text-[#7A8175]">
            <span>
              {property.city}, {property.country}
            </span>
            <span aria-hidden="true">·</span>
            <span>{property.category}</span>
          </div>

          <h3 className="font-serif text-2xl text-[#20231F] leading-snug">
            <Link
              to={`/properties/${property.slug}`}
              className="hover:text-[#A98B63] transition-colors"
            >
              {property.title}
            </Link>
          </h3>

          <p className="font-sans text-[15px] font-medium text-[#20231F] tabular-nums">
            {priceLabel}
          </p>
        </div>

        <div className="pt-4 border-t border-[#E7E4DD] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs text-[#7A8175] tabular-nums">
            <span>{property.bedrooms} Beds</span>
            <span aria-hidden="true">·</span>
            <span>{property.bathrooms} Baths</span>
            <span aria-hidden="true">·</span>
            <span>{property.areaSqm.toLocaleString()} sqm</span>
          </div>

          <Link
            to={`/properties/${property.slug}`}
            aria-label={`View ${property.title}`}
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.06em] text-[#20231F] hover:text-[#A98B63] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
