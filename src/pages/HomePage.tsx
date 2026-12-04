import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  Compass,
  KeyRound,
  Landmark,
} from 'lucide-react';
import { Link } from '../context/RouterContext';
import {
  ABOUT_EDITORIAL_IMAGE,
  APPROACH_STEPS,
  CURATED_COLLECTIONS,
  DESTINATIONS,
  FINAL_CTA_IMAGE,
  HERO_IMAGE,
  INSIGHT_ARTICLES,
  PROPERTIES,
  SERVICES,
} from '../data/properties';
import type { InsightArticle } from '../types/property';
import { validateNewsletterEmail } from '../utils/validation';
import { HeroSearchBar } from '../components/HeroSearchBar';
import { MediaImage } from '../components/MediaImage';
import { PropertyCard } from '../components/PropertyCard';

interface HomePageProps {
  onSelectInsight: (article: InsightArticle) => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  buying: <KeyRound className="w-5 h-5 stroke-[1.35] text-[#A98B63]" aria-hidden="true" />,
  selling: <Compass className="w-5 h-5 stroke-[1.35] text-[#A98B63]" aria-hidden="true" />,
  rentals: <Building2 className="w-5 h-5 stroke-[1.35] text-[#A98B63]" aria-hidden="true" />,
  investment: <Landmark className="w-5 h-5 stroke-[1.35] text-[#A98B63]" aria-hidden="true" />,
};

export function HomePage({ onSelectInsight }: HomePageProps) {
  const featuredProperties = PROPERTIES.filter((p) => p.featured).slice(0, 6);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateNewsletterEmail(newsletterEmail);
    if (!res.valid) {
      setNewsletterError(res.errors.email);
      setNewsletterSuccess(false);
      return;
    }
    setNewsletterError(null);
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  return (
    <div className="bg-[#F7F6F2] text-[#20231F]">
      {/* HERO SECTION */}
      <section className="relative">
        <div className="relative min-h-[82vh] lg:min-h-[90vh] flex items-center overflow-hidden bg-[#20231F]">
          <div className="absolute inset-0">
            <MediaImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              loading="eager"
              className="w-full h-full"
            />
            {/* Measured gradient scrim for effortless text legibility */}
            <div className="absolute inset-0 bg-[#20231F]/35 lg:bg-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#20231F]/82 via-[#20231F]/52 to-[#20231F]/22" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#20231F]/72 via-transparent to-[#20231F]/35" />
          </div>

          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-32 lg:pt-36 lg:pb-44">
            <div className="animate-hero-enter max-w-2xl space-y-6">
              <p className="font-sans text-xs tracking-[0.22em] uppercase text-[#DFCCB1]">
                Discover a different way to live
              </p>

              <h1 className="font-serif text-[clamp(2.65rem,5.4vw,4.75rem)] leading-[1.06] font-normal text-white">
                Find a place that feels like yours.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-white/85 max-w-xl font-normal">
                Explore exceptional homes, distinctive architecture and carefully
                selected properties in the world&apos;s most desirable destinations.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  to="/properties"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F7F6F2] text-[#20231F] text-xs tracking-[0.1em] hover:bg-[#A98B63] hover:text-white transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Explore Properties</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <a
                  href="#approach"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/55 text-white text-xs tracking-[0.1em] hover:bg-white/10 hover:border-white transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Discover Our Approach</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping Hero Search Panel */}
        <div className="relative z-20 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 -mt-16 lg:-mt-20">
          <HeroSearchBar />
        </div>
      </section>

      {/* SECTION A — BRAND INTRODUCTION */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="w-12 h-[1px] bg-[#A98B63] mx-auto" aria-hidden="true" />
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.15] text-[#20231F] font-normal">
            A more considered approach to property.
          </h2>
          <p className="text-base sm:text-lg text-[#7A8175] leading-relaxed max-w-2xl mx-auto">
            Exceptional real estate is about more than location. It is about
            finding spaces that reflect the way you want to live, work and invest.
          </p>
        </div>
      </section>

      {/* SECTION B — FEATURED PROPERTIES */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-24 lg:pb-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E7E4DD] mb-10">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs tracking-[0.16em] text-[#A98B63]">
              Selected Portfolio
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] text-[#20231F] font-normal">
              Exceptional properties, thoughtfully selected.
            </h2>
            <p className="text-sm sm:text-base text-[#7A8175] leading-relaxed">
              Explore a selection of distinctive residences from some of the
              world&apos;s most desirable destinations.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#20231F] text-xs tracking-[0.08em] text-[#20231F] hover:bg-[#20231F] hover:text-[#F7F6F2] transition-colors whitespace-nowrap"
            >
              <span>View All Properties</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <span className="text-[11px] text-[#7A8175]">
              Illustrative portfolio examples · Fictional pricing
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 lg:gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* SECTION C — CURATED COLLECTIONS (Asymmetric Editorial Grid) */}
      <section className="bg-white border-y border-[#E7E4DD] py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs tracking-[0.16em] text-[#A98B63]">
                Curated Collections
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] text-[#20231F] font-normal">
                Residences defined by architecture and setting.
              </h2>
            </div>
            <p className="text-sm text-[#7A8175] max-w-sm leading-relaxed">
              Three distinct ways of living—each curated for light, craft, and an
              enduring sense of place.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Primary Marquee Collection Tile */}
            {(() => {
              const primary = CURATED_COLLECTIONS[0];
              return (
                <Link
                  to={`/properties?collection=${primary.slug}`}
                  className="group relative lg:col-span-7 min-h-[420px] lg:min-h-[580px] flex flex-col justify-end overflow-hidden bg-[#20231F]"
                >
                  <div className="absolute inset-0">
                    <MediaImage
                      src={primary.image.src}
                      alt={primary.image.alt}
                      crop={primary.image.crop}
                      zoomOnHover
                      className="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#20231F]/85 via-[#20231F]/30 to-transparent" />
                  </div>
                  <div className="relative z-10 p-7 sm:p-10 text-white space-y-3 max-w-lg">
                    <p className="text-xs tracking-[0.14em] text-[#DFCCB1]">
                      {primary.subtitle}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl font-normal">
                      {primary.title}
                    </h3>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {primary.description}
                    </p>
                    <span className="inline-flex items-center gap-2 pt-2 text-xs tracking-[0.1em] text-white group-hover:text-[#DFCCB1] transition-colors">
                      <span>Explore Collection</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })()}

            {/* Two Stacked Editorial Tiles */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-8">
              {CURATED_COLLECTIONS.slice(1).map((col) => (
                <Link
                  key={col.slug}
                  to={`/properties?collection=${col.slug}`}
                  className="group relative min-h-[275px] flex flex-col justify-end overflow-hidden bg-[#20231F]"
                >
                  <div className="absolute inset-0">
                    <MediaImage
                      src={col.image.src}
                      alt={col.image.alt}
                      crop={col.image.crop}
                      zoomOnHover
                      className="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#20231F]/85 via-[#20231F]/35 to-transparent" />
                  </div>
                  <div className="relative z-10 p-6 sm:p-8 text-white space-y-2">
                    <p className="text-[11px] tracking-[0.14em] text-[#DFCCB1]">
                      {col.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal">
                      {col.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-2">
                      {col.description}
                    </p>
                    <span className="inline-flex items-center gap-2 pt-1.5 text-xs tracking-[0.1em] text-white group-hover:text-[#DFCCB1] transition-colors">
                      <span>Explore Collection</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D — INTERNATIONAL DESTINATIONS */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs tracking-[0.16em] text-[#A98B63]">
              International Destinations
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] text-[#20231F] font-normal">
              Exceptional living, across the world.
            </h2>
          </div>
          <Link
            to="/properties"
            className="text-xs tracking-[0.1em] text-[#20231F] hover:text-[#A98B63] underline underline-offset-8 decoration-[#E7E4DD] hover:decoration-[#A98B63] transition-colors"
          >
            Browse all six markets
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {DESTINATIONS.map((dest) => (
            <Link
              key={dest.name}
              to={`/properties?location=${encodeURIComponent(dest.filterValue)}`}
              className="group bg-white border border-[#E7E4DD] hover:border-[#A98B63]/60 transition-colors flex flex-col"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <MediaImage
                  src={dest.image.src}
                  alt={dest.image.alt}
                  crop={dest.image.crop}
                  zoomOnHover
                  className="w-full h-full"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.12em] text-[#7A8175]">
                    {dest.country}
                  </p>
                  <h3 className="font-serif text-2xl text-[#20231F] mt-1">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-[#7A8175] mt-1.5">{dest.tagline}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.08em] text-[#20231F] group-hover:text-[#A98B63] transition-colors pt-3 border-t border-[#E7E4DD]">
                  <span>Explore Properties</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION E — ABOUT AUREL (Split-Screen Editorial) */}
      <section className="bg-white border-y border-[#E7E4DD]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 min-h-[380px] lg:min-h-[600px]">
            <MediaImage
              src={ABOUT_EDITORIAL_IMAGE.src}
              alt={ABOUT_EDITORIAL_IMAGE.alt}
              className="w-full h-full"
            />
          </div>

          <div className="lg:col-span-6 px-6 sm:px-10 lg:px-16 xl:px-20 py-16 lg:py-24 flex flex-col justify-center space-y-6">
            <p className="text-xs tracking-[0.18em] uppercase text-[#A98B63]">
              The Aurel Difference
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.3vw,3.1rem)] leading-[1.12] text-[#20231F] font-normal">
              Property decisions deserve a more personal perspective.
            </h2>
            <div className="space-y-4 text-[15px] leading-[1.75] text-[#7A8175] max-w-xl">
              <p>
                Acquiring or representing an extraordinary residence is rarely a
                transactional exercise. It demands architectural literacy, quiet
                market judgement, and an understanding of how light, proportion,
                and neighbourhood character shape daily life.
              </p>
              <p>
                At AUREL ESTATES, our advisors work with a focused portfolio of
                clients across global capitals—delivering unhurried discovery,
                discreet advisory, and thoughtful representation from first
                conversation to final handover.
              </p>
            </div>
            <div className="pt-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.08em] hover:bg-[#A98B63] transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION F — OUR SERVICES */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="max-w-xl space-y-3 mb-14">
          <p className="text-xs tracking-[0.16em] text-[#A98B63]">Our Services</p>
          <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] text-[#20231F] font-normal">
            Tailored advisory for every chapter of ownership.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-[#E7E4DD]">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="py-8 md:pr-8 lg:px-7 lg:first:pl-0 lg:last:pr-0 border-b lg:border-b-0 lg:border-r lg:last:border-r-0 border-[#E7E4DD] flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div>{SERVICE_ICONS[service.id]}</div>
                <h3 className="font-serif text-2xl text-[#20231F] leading-snug">
                  {service.title}
                </h3>
                <p className="text-sm text-[#7A8175] leading-relaxed">
                  {service.description}
                </p>
              </div>
              <Link
                to={`/contact?enquiry=${encodeURIComponent(service.enquiryType)}`}
                className="inline-flex items-center gap-2 text-xs tracking-[0.08em] text-[#20231F] hover:text-[#A98B63] transition-colors w-fit"
              >
                <span>Enquire</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION G — OUR APPROACH */}
      <section
        id="approach"
        className="bg-white border-y border-[#E7E4DD] py-24 lg:py-32 scroll-mt-20"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs tracking-[0.16em] text-[#A98B63]">
                Our Approach
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] text-[#20231F] font-normal">
                Clarity at every stage of the search.
              </h2>
            </div>
            <p className="text-sm text-[#7A8175] max-w-md leading-relaxed">
              A calm, methodical framework designed to respect your time and
              protect your interests across international markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.number}
                className="pt-8 border-t border-[#20231F]/20 space-y-4"
              >
                <span className="font-serif text-4xl text-[#A98B63] tabular-nums block">
                  {step.number}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#20231F]">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#7A8175] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION H — EDITORIAL INSIGHTS */}
      <section
        id="insights"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32 scroll-mt-20"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs tracking-[0.16em] text-[#A98B63]">
              Editorial Insights
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] text-[#20231F] font-normal">
              Perspectives on architecture and global living.
            </h2>
          </div>
          <p className="text-sm text-[#7A8175] max-w-sm">
            Essays and advisory guides exploring residential design, cross-border
            ownership, and considered living.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {INSIGHT_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group bg-white border border-[#E7E4DD] hover:border-[#A98B63]/60 transition-colors flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectInsight(article)}
                className="block w-full aspect-[4/3] overflow-hidden text-left cursor-pointer"
                aria-label={`Read article: ${article.title}`}
              >
                <MediaImage
                  src={article.image.src}
                  alt={article.image.alt}
                  crop={article.image.crop}
                  zoomOnHover
                  className="w-full h-full"
                />
              </button>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#7A8175]">
                    <span className="text-[#A98B63]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#20231F] leading-snug">
                    <button
                      type="button"
                      onClick={() => onSelectInsight(article)}
                      className="text-left hover:text-[#A98B63] transition-colors cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </h3>
                  <p className="text-sm text-[#7A8175] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectInsight(article)}
                  className="inline-flex items-center gap-2 text-xs tracking-[0.08em] text-[#20231F] hover:text-[#A98B63] transition-colors pt-4 border-t border-[#E7E4DD] w-full justify-between cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION I — FINAL CTA */}
      <section className="relative overflow-hidden bg-[#20231F]">
        <div className="absolute inset-0">
          <MediaImage
            src={FINAL_CTA_IMAGE.src}
            alt={FINAL_CTA_IMAGE.alt}
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-[#20231F]/62" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-36 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#DFCCB1]">
              Private Advisory
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.75rem)] leading-[1.1] text-white font-normal">
              Your next chapter begins with the right address.
            </h2>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Let us help you discover a property that feels unmistakably yours.
            </p>
            <div className="pt-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#F7F6F2] text-[#20231F] text-xs tracking-[0.1em] hover:bg-[#A98B63] hover:text-white transition-colors"
              >
                <span>Speak With Our Team</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION J — NEWSLETTER */}
      <section className="bg-[#F7F6F2] border-t border-[#E7E4DD] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto bg-white border border-[#E7E4DD] p-8 sm:p-12 text-center space-y-6">
            <div className="space-y-2.5">
              <p className="text-xs tracking-[0.16em] text-[#A98B63]">
                The Private Dispatch
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#20231F] font-normal">
                Quietly curated residences, delivered quarterly.
              </h2>
              <p className="text-sm text-[#7A8175] max-w-lg mx-auto">
                Receive notes on newly represented architecture, private listings,
                and seasonal market perspectives.
              </p>
            </div>

            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="max-w-md mx-auto space-y-3"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="home-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="home-newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterError) setNewsletterError(null);
                    if (newsletterSuccess) setNewsletterSuccess(false);
                  }}
                  placeholder="Enter your email address"
                  className="flex-1 h-12 px-4 bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] placeholder:text-[#7A8175] focus:border-[#A98B63] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-12 px-7 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.08em] hover:bg-[#A98B63] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Subscribe
                </button>
              </div>

              {newsletterError && (
                <p role="alert" className="text-xs text-red-700 text-left">
                  {newsletterError}
                </p>
              )}

              {newsletterSuccess && (
                <p
                  role="status"
                  className="flex items-center justify-center gap-2 text-xs text-[#20231F] bg-[#F7F6F2] border border-[#A98B63]/40 px-4 py-2.5"
                >
                  <Check className="w-4 h-4 text-[#A98B63] shrink-0" aria-hidden="true" />
                  <span>
                    Subscription saved in this demo preview. No external email has
                    been dispatched.
                  </span>
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
