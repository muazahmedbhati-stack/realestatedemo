import { ArrowRight } from 'lucide-react';
import { Link } from '../context/RouterContext';
import {
  ABOUT_EDITORIAL_IMAGE,
  APPROACH_STEPS,
  FINAL_CTA_IMAGE,
  SERVICES,
} from '../data/properties';
import { MediaImage } from '../components/MediaImage';

const VALUES = [
  {
    number: '01',
    title: 'Architectural Discernment',
    description:
      'We focus on homes defined by enduring proportion, natural daylight, and tactile craftsmanship—selecting residences we believe in rather than aggregating volume.',
  },
  {
    number: '02',
    title: 'Personal Discretion',
    description:
      'Every client brief is handled quietly and directly. Whether acquiring a primary residence or positioning an estate privately, confidentiality guides our work.',
  },
  {
    number: '03',
    title: 'Cross-Border Perspective',
    description:
      'Our international footprint allows buyers and sellers to move smoothly between major urban capitals and coastal enclaves with a unified standard of service.',
  },
];

const MARKET_PRESENCE = [
  { city: 'Dubai', country: 'United Arab Emirates', focus: 'Waterfront villas & sky residences' },
  { city: 'London', country: 'United Kingdom', focus: 'Period townhouses & lateral apartments' },
  { city: 'New York', country: 'United States', focus: 'Architectural lofts & skyline penthouses' },
  { city: 'Lisbon', country: 'Portugal', focus: 'Heritage apartments & Comporta coastal retreats' },
  { city: 'Toronto', country: 'Canada', focus: 'Parkland estates & contemporary family homes' },
  { city: 'Marbella', country: 'Spain', focus: 'Hillside Mediterranean villas & coastal estates' },
];

export function AboutPage() {
  return (
    <div className="pt-16 lg:pt-20 bg-[#F7F6F2] text-[#20231F]">
      {/* Editorial Hero */}
      <section className="relative bg-[#20231F] text-white overflow-hidden">
        <div className="absolute inset-0">
          <MediaImage
            src={FINAL_CTA_IMAGE.src}
            alt="Contemporary Mediterranean limestone estate illuminated at twilight"
            loading="eager"
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-[#20231F]/65" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-36 space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs text-white/65">
            <ol className="flex items-center gap-2">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                About
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#DFCCB1]">
              About AUREL ESTATES
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,4.8vw,4.25rem)] leading-[1.08] font-normal">
              Considered advisory for exceptional residential architecture.
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              AUREL ESTATES is an international luxury real estate brokerage
              concept built around a clear conviction: remarkable homes deserve
              thoughtful curation, quiet expertise, and unhurried personal service.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Philosophy Split */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs tracking-[0.16em] text-[#A98B63]">
              Brand Philosophy
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.3vw,3.15rem)] leading-[1.12] font-normal">
              Exceptional properties. Considered living.
            </h2>
            <div className="space-y-4 text-[15px] leading-[1.8] text-[#7A8175]">
              <p>
                Modern property discovery is frequently overwhelmed by noise—endless
                portals, hurried viewings, and transactional language that misses
                what makes a home genuinely compelling.
              </p>
              <p>
                We take the opposite stance. By pairing editorial presentation with
                focused advisory, we help buyers, sellers, and international
                investors identify properties whose architectural quality, light,
                and neighbourhood permanence hold enduring appeal.
              </p>
              <p className="text-xs text-[#7A8175]/90 pt-2">
                Note: AUREL ESTATES is an illustrative brand showcase created to
                demonstrate international luxury real estate presentation and
                digital user experience.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[4/3]">
            <MediaImage
              src={ABOUT_EDITORIAL_IMAGE.src}
              alt={ABOUT_EDITORIAL_IMAGE.alt}
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-white border-y border-[#E7E4DD] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl space-y-3 mb-14">
            <p className="text-xs tracking-[0.16em] text-[#A98B63]">
              Mission &amp; Values
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] font-normal">
              Guided by clarity, craft, and trust.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
            {VALUES.map((val) => (
              <div
                key={val.number}
                className="pt-8 border-t border-[#E7E4DD] space-y-3.5"
              >
                <span className="font-serif text-3xl text-[#A98B63] tabular-nums">
                  {val.number}
                </span>
                <h3 className="font-serif text-2xl text-[#20231F]">{val.title}</h3>
                <p className="text-sm text-[#7A8175] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="max-w-xl space-y-3 mb-14">
          <p className="text-xs tracking-[0.16em] text-[#A98B63]">Our Approach</p>
          <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] font-normal">
            Three deliberate steps from brief to keys.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {APPROACH_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-[#E7E4DD] p-8 space-y-4"
            >
              <span className="font-serif text-4xl text-[#A98B63] tabular-nums">
                {step.number}
              </span>
              <h3 className="font-serif text-2xl text-[#20231F]">{step.title}</h3>
              <p className="text-sm text-[#7A8175] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Services & Destination Presence */}
      <section className="bg-white border-y border-[#E7E4DD] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
          <div>
            <div className="max-w-xl space-y-3 mb-12">
              <p className="text-xs tracking-[0.16em] text-[#A98B63]">
                Advisory Capabilities
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.12] font-normal">
                Our Services
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {SERVICES.map((service) => (
                <div
                  key={service.id}
                  className="p-8 bg-[#F7F6F2] border border-[#E7E4DD] flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <h3 className="font-serif text-2xl text-[#20231F]">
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
                    <span>Discuss {service.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-12 border-t border-[#E7E4DD]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <p className="text-xs tracking-[0.16em] text-[#A98B63]">
                  Destination Presence
                </p>
                <h2 className="font-serif text-[clamp(2rem,3vw,2.8rem)] leading-[1.12] font-normal">
                  Six international markets, one considered standard.
                </h2>
              </div>
              <Link
                to="/properties"
                className="text-xs tracking-[0.08em] text-[#20231F] hover:text-[#A98B63] underline underline-offset-8 decoration-[#E7E4DD]"
              >
                Explore all properties
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {MARKET_PRESENCE.map((market) => (
                <Link
                  key={market.city}
                  to={`/properties?location=${encodeURIComponent(
                    market.city === 'Lisbon' ? 'Portugal' : market.city
                  )}`}
                  className="group p-6 border border-[#E7E4DD] hover:border-[#A98B63] transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="text-[11px] tracking-[0.12em] text-[#7A8175]">
                      {market.country}
                    </p>
                    <h3 className="font-serif text-2xl text-[#20231F] group-hover:text-[#A98B63] transition-colors mt-0.5">
                      {market.city}
                    </h3>
                    <p className="text-xs text-[#7A8175] mt-1.5">{market.focus}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#20231F] group-hover:text-[#A98B63] transition-colors pt-2">
                    <span>View residences</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Consultation CTA */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <p className="text-xs tracking-[0.16em] text-[#A98B63]">
            Private Consultation
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] font-normal">
            Begin a quiet conversation about your next residence.
          </h2>
          <p className="text-sm sm:text-base text-[#7A8175] leading-relaxed">
            Share your preferred destination, architectural sensibilities, or
            representation requirements with our advisory desk.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.1em] hover:bg-[#A98B63] transition-colors"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
