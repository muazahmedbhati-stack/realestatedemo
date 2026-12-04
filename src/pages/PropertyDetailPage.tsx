import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Expand,
  Heart,
  MapPin,
  Share2,
} from 'lucide-react';
import { Link } from '../context/RouterContext';
import { useSavedProperties } from '../context/SavedPropertiesContext';
import { PROPERTIES } from '../data/properties';
import { formatPropertyPrice } from '../utils/propertyFilter';
import { validateEnquiryForm } from '../utils/validation';
import { LightboxModal } from '../components/LightboxModal';
import { MediaImage } from '../components/MediaImage';
import { PropertyCard } from '../components/PropertyCard';

interface PropertyDetailPageProps {
  slug: string;
}

export function PropertyDetailPage({ slug }: PropertyDetailPageProps) {
  const property = PROPERTIES.find((p) => p.slug === slug);
  const { isSaved, toggleSaved } = useSavedProperties();

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [enquiryMode, setEnquiryMode] = useState<'enquiry' | 'viewing'>('enquiry');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!property) {
    return (
      <div className="pt-32 pb-28 px-5 sm:px-8 max-w-3xl mx-auto text-center space-y-6">
        <p className="text-xs tracking-[0.16em] text-[#A98B63]">Portfolio Notice</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#20231F]">
          Residence not found.
        </h1>
        <p className="text-sm text-[#7A8175]">
          The requested listing may have been moved or is no longer featured in
          our demonstration portfolio.
        </p>
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.08em] hover:bg-[#A98B63] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Return to All Properties</span>
        </Link>
      </div>
    );
  }

  const saved = isSaved(property.id);
  const priceLabel = formatPropertyPrice(
    property.price,
    property.currency,
    property.pricePeriod
  );

  const similarProperties = PROPERTIES.filter((p) => p.id !== property.id)
    .sort((a, b) => {
      const aScore =
        (a.collection === property.collection ? 2 : 0) +
        (a.country === property.country ? 1 : 0);
      const bScore =
        (b.collection === property.collection ? 2 : 0) +
        (b.country === property.country ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 3);

  const handleCopyShare = () => {
    try {
      navigator.clipboard?.writeText(window.location.href);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2400);
  };

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateEnquiryForm({
      fullName,
      email,
      phone,
      message,
      preferredDate,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const primaryImg = property.images[0];
  const secondaryImgs = property.images.slice(1);

  return (
    <div className="pt-20 lg:pt-24 bg-[#F7F6F2] min-h-screen">
      {/* Top Breadcrumbs & Title Band */}
      <section className="bg-white border-b border-[#E7E4DD]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-12 space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs text-[#7A8175]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-[#20231F] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  to="/properties"
                  className="hover:text-[#20231F] transition-colors"
                >
                  Properties
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#20231F]">
                {property.title}
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-[0.08em] text-[#7A8175]">
                <span className="text-[#A98B63]">
                  {property.listingType === 'buy' ? 'For Sale' : 'For Rent'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{property.category}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {property.district}, {property.city}, {property.country}
                </span>
              </div>
              <h1 className="font-serif text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.08] text-[#20231F] font-normal">
                {property.title}
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6">
              <div className="lg:text-right">
                <p className="font-serif text-3xl text-[#20231F] tabular-nums">
                  {priceLabel}
                </p>
                <p className="text-[11px] text-[#7A8175]">
                  Illustrative demo guide price
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleSaved(property.id)}
                  aria-pressed={saved}
                  aria-label={
                    saved
                      ? `Remove ${property.title} from favourites`
                      : `Save ${property.title} to favourites`
                  }
                  className={`h-11 px-4 border inline-flex items-center gap-2 text-xs tracking-[0.06em] transition-colors cursor-pointer ${
                    saved
                      ? 'border-[#A98B63] text-[#A98B63] bg-[#F7F6F2]'
                      : 'border-[#E7E4DD] text-[#20231F] hover:border-[#20231F]'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 stroke-[1.5] ${saved ? 'fill-[#A98B63]' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{saved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyShare}
                  aria-label="Copy link to property"
                  className="h-11 px-4 border border-[#E7E4DD] text-xs tracking-[0.06em] text-[#20231F] hover:border-[#20231F] inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-[#A98B63]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 lg:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label={`Open full-screen view of ${primaryImg?.caption || property.title}`}
            className="group relative lg:col-span-8 aspect-[16/10] overflow-hidden bg-[#20231F] text-left cursor-pointer"
          >
            <MediaImage
              src={primaryImg?.src || ''}
              alt={primaryImg?.alt || property.title}
              crop={primaryImg?.crop}
              loading="eager"
              zoomOnHover
              className="w-full h-full"
            />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 bg-[#20231F]/80 text-[#F7F6F2] text-xs tracking-[0.06em] backdrop-blur-xs">
              <Expand className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Gallery ({property.images.length})</span>
            </span>
          </button>

          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
            {secondaryImgs.slice(0, 2).map((img, idx) => (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(idx + 1)}
                aria-label={`Open full-screen view of ${img.caption}`}
                className="group relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[150px] overflow-hidden bg-[#20231F] text-left cursor-pointer"
              >
                <MediaImage
                  src={img.src}
                  alt={img.alt}
                  crop={img.crop}
                  zoomOnHover
                  className="w-full h-full"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Mobile quick jump to enquiry */}
        <div className="mt-5 lg:hidden">
          <a
            href="#enquiry-panel"
            onClick={() => setEnquiryMode('viewing')}
            className="w-full py-3.5 px-5 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.08em] inline-flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Schedule a Private Viewing</span>
          </a>
        </div>
      </section>

      {/* Main Two-Column Content */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT: Property Specification & Editorial Detail */}
          <div className="lg:col-span-8 space-y-12">
            {/* Key Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-y border-[#E7E4DD] py-6 gap-6">
              <div>
                <span className="block text-[11px] tracking-[0.12em] text-[#7A8175]">
                  Bedrooms
                </span>
                <span className="font-serif text-3xl text-[#20231F] tabular-nums">
                  {property.bedrooms}
                </span>
              </div>
              <div>
                <span className="block text-[11px] tracking-[0.12em] text-[#7A8175]">
                  Bathrooms
                </span>
                <span className="font-serif text-3xl text-[#20231F] tabular-nums">
                  {property.bathrooms}
                </span>
              </div>
              <div>
                <span className="block text-[11px] tracking-[0.12em] text-[#7A8175]">
                  Interior Area
                </span>
                <span className="font-serif text-3xl text-[#20231F] tabular-nums">
                  {property.areaSqm.toLocaleString()} sqm
                </span>
                <span className="block text-xs text-[#7A8175] tabular-nums">
                  {property.areaSqft.toLocaleString()} sq ft
                </span>
              </div>
              <div>
                <span className="block text-[11px] tracking-[0.12em] text-[#7A8175]">
                  {property.plotSqm ? 'Plot Area' : 'Completed'}
                </span>
                <span className="font-serif text-3xl text-[#20231F] tabular-nums">
                  {property.plotSqm
                    ? `${property.plotSqm.toLocaleString()} sqm`
                    : property.yearBuilt}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h2 className="font-serif text-3xl text-[#20231F] font-normal">
                The Residence
              </h2>
              <p className="font-serif italic text-xl text-[#20231F]/85 leading-relaxed">
                {property.summary}
              </p>
              <div className="space-y-4 text-[15px] leading-[1.8] text-[#20231F]/80">
                {property.description.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Property Highlights */}
            <div className="pt-8 border-t border-[#E7E4DD] space-y-5">
              <h2 className="font-serif text-3xl text-[#20231F] font-normal">
                Property Highlights
              </h2>
              <ul className="space-y-3 text-[15px] text-[#20231F]/85">
                {property.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="text-xs font-medium text-[#A98B63] tabular-nums pt-1">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interior & Exterior Features */}
            <div className="pt-8 border-t border-[#E7E4DD] grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <h3 className="font-serif text-2xl text-[#20231F]">
                  Interior Features
                </h3>
                <ul className="space-y-2.5 text-sm text-[#7A8175]">
                  {property.interiorFeatures.map((feat, idx) => (
                    <li
                      key={idx}
                      className="pb-2.5 border-b border-[#E7E4DD]/70 text-[#20231F]/80"
                    >
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="font-serif text-2xl text-[#20231F]">
                  Exterior &amp; Grounds
                </h3>
                <ul className="space-y-2.5 text-sm text-[#7A8175]">
                  {property.exteriorFeatures.map((feat, idx) => (
                    <li
                      key={idx}
                      className="pb-2.5 border-b border-[#E7E4DD]/70 text-[#20231F]/80"
                    >
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Location Overview */}
            <div className="pt-8 border-t border-[#E7E4DD] space-y-5">
              <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-[#A98B63]">
                <MapPin className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                <span>
                  {property.district}, {property.city}
                </span>
              </div>
              <h2 className="font-serif text-3xl text-[#20231F] font-normal">
                Location Overview
              </h2>
              <p className="text-[15px] leading-[1.8] text-[#20231F]/80">
                {property.locationOverview}
              </p>

              {property.nearbyLandmarks.length > 0 && (
                <div className="bg-white border border-[#E7E4DD] p-6 mt-4">
                  <p className="text-xs tracking-[0.12em] text-[#7A8175] mb-4">
                    Proximity &amp; Connectivity (Illustrative)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {property.nearbyLandmarks.map((landmark) => (
                      <div
                        key={landmark.name}
                        className="flex items-center justify-between gap-3 pb-3 border-b border-[#E7E4DD]/70 text-sm"
                      >
                        <span className="text-[#20231F]">{landmark.name}</span>
                        <span className="text-xs text-[#7A8175] tabular-nums whitespace-nowrap">
                          {landmark.distance}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Sticky Enquiry & Viewing Panel */}
          <aside
            id="enquiry-panel"
            className="lg:col-span-4 bg-white border border-[#E7E4DD] p-6 sm:p-8 lg:sticky lg:top-28 space-y-6 scroll-mt-24"
          >
            <div className="space-y-1.5">
              <p className="text-xs tracking-[0.14em] text-[#A98B63]">
                Private Advisory Desk
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#20231F]">
                Enquire About This Residence
              </h2>
            </div>

            {/* Mode Toggle: General Enquiry vs Schedule Viewing */}
            <div className="grid grid-cols-2 border border-[#E7E4DD] bg-[#F7F6F2] p-1">
              <button
                type="button"
                onClick={() => setEnquiryMode('enquiry')}
                aria-pressed={enquiryMode === 'enquiry'}
                className={`py-2.5 text-xs tracking-[0.06em] transition-colors cursor-pointer ${
                  enquiryMode === 'enquiry'
                    ? 'bg-[#20231F] text-[#F7F6F2]'
                    : 'text-[#7A8175] hover:text-[#20231F]'
                }`}
              >
                Enquire
              </button>
              <button
                type="button"
                onClick={() => setEnquiryMode('viewing')}
                aria-pressed={enquiryMode === 'viewing'}
                className={`py-2.5 text-xs tracking-[0.06em] transition-colors cursor-pointer ${
                  enquiryMode === 'viewing'
                    ? 'bg-[#20231F] text-[#F7F6F2]'
                    : 'text-[#7A8175] hover:text-[#20231F]'
                }`}
              >
                Schedule a Viewing
              </button>
            </div>

            {submitted ? (
              <div
                role="status"
                className="bg-[#F7F6F2] border border-[#A98B63]/50 p-6 space-y-4"
              >
                <div className="w-10 h-10 bg-[#20231F] text-[#F7F6F2] flex items-center justify-center">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl text-[#20231F]">
                  {enquiryMode === 'viewing'
                    ? 'Viewing Request Recorded'
                    : 'Enquiry Received'}
                </h3>
                <p className="text-sm text-[#7A8175] leading-relaxed">
                  Thank you, <span className="text-[#20231F]">{fullName}</span>.
                  Your demonstration enquiry regarding{' '}
                  <span className="text-[#20231F]">{property.title}</span> has
                  been validated in this preview. In production, this form would
                  dispatch directly to our advisory CRM.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFullName('');
                    setEmail('');
                    setPhone('');
                    setPreferredDate('');
                    setMessage('');
                  }}
                  className="text-xs tracking-[0.08em] text-[#A98B63] hover:text-[#20231F] underline underline-offset-4 cursor-pointer"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitEnquiry} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[11px] tracking-[0.1em] text-[#7A8175] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                    }}
                    placeholder="Claire Moreau"
                    className="w-full h-11 px-3.5 bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none"
                  />
                  {errors.fullName && (
                    <p role="alert" className="text-xs text-red-700 mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-[11px] tracking-[0.1em] text-[#7A8175] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                    }}
                    placeholder="claire@example.com"
                    className="w-full h-11 px-3.5 bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="text-xs text-red-700 mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-[11px] tracking-[0.1em] text-[#7A8175] mb-1.5"
                  >
                    Telephone *
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                    }}
                    placeholder="+44 20 7946 0192"
                    className="w-full h-11 px-3.5 bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="text-xs text-red-700 mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {enquiryMode === 'viewing' && (
                  <div>
                    <label
                      htmlFor="enquiry-date"
                      className="block text-[11px] tracking-[0.1em] text-[#7A8175] mb-1.5"
                    >
                      Preferred Viewing Date
                    </label>
                    <input
                      id="enquiry-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full h-11 px-3.5 bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-[11px] tracking-[0.1em] text-[#7A8175] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                    }}
                    placeholder={`I would like further architectural details or to arrange a viewing of ${property.title}.`}
                    className="w-full p-3.5 bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none resize-none"
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs text-red-700 mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full h-12 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.1em] hover:bg-[#A98B63] transition-colors cursor-pointer"
                >
                  {enquiryMode === 'viewing'
                    ? 'Request Private Viewing'
                    : 'Submit Enquiry'}
                </button>

                <p className="text-[11px] text-[#7A8175] leading-relaxed">
                  Demo advisory form — submissions are validated locally and not
                  transmitted to an external service.
                </p>
              </form>
            )}
          </aside>
        </div>
      </section>

      {/* Similar Properties */}
      <section className="border-t border-[#E7E4DD] bg-white py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.14em] text-[#A98B63]">
                Further Exploration
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#20231F] mt-1 font-normal">
                Similar Residences
              </h2>
            </div>
            <Link
              to="/properties"
              className="text-xs tracking-[0.08em] text-[#20231F] hover:text-[#A98B63] underline underline-offset-8 decoration-[#E7E4DD]"
            >
              View full portfolio
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {similarProperties.map((sim) => (
              <PropertyCard key={sim.id} property={sim} />
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        images={property.images}
        currentIndex={lightboxIndex}
        propertyTitle={property.title}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
