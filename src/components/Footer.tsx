import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from '../context/RouterContext';
import { validateNewsletterEmail } from '../utils/validation';

interface FooterProps {
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateNewsletterEmail(email);
    if (!result.valid) {
      setError(result.errors.email);
      setSubscribed(false);
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#20231F] text-[#F7F6F2]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 pb-12">
        {/* Top brand identity & navigation grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/12">
          {/* LEFT: Large Wordmark & Brand Statement */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              to="/"
              className="inline-block font-serif text-3xl sm:text-4xl tracking-[0.2em] text-[#F7F6F2] font-normal"
            >
              AUREL ESTATES
            </Link>
            <p className="font-serif italic text-xl text-[#A98B63]">
              Exceptional properties. Considered living.
            </p>
            <p className="text-sm leading-relaxed text-white/65 max-w-sm">
              International residential advisory connecting discerning clients with
              architecturally distinctive homes across Dubai, London, New York,
              Lisbon, Toronto, and Marbella.
            </p>
          </div>

          {/* CENTRE: Explore & Property Types */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-sans text-xs tracking-[0.14em] text-[#A98B63] mb-5 font-medium">
                Explore
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  <Link to="/properties" className="hover:text-[#A98B63] transition-colors">
                    Properties
                  </Link>
                </li>
                <li>
                  <Link to="/properties?listingType=buy" className="hover:text-[#A98B63] transition-colors">
                    Buy
                  </Link>
                </li>
                <li>
                  <Link to="/properties?listingType=rent" className="hover:text-[#A98B63] transition-colors">
                    Rent
                  </Link>
                </li>
                <li>
                  <Link to="/contact?enquiry=Selling%20Your%20Property" className="hover:text-[#A98B63] transition-colors">
                    Sell
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#A98B63] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/#insights" className="hover:text-[#A98B63] transition-colors">
                    Insights
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs tracking-[0.14em] text-[#A98B63] mb-5 font-medium">
                Property Types
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  <Link to="/properties?type=Villa" className="hover:text-[#A98B63] transition-colors">
                    Villas
                  </Link>
                </li>
                <li>
                  <Link to="/properties?type=Apartment" className="hover:text-[#A98B63] transition-colors">
                    Apartments
                  </Link>
                </li>
                <li>
                  <Link to="/properties?type=Penthouse" className="hover:text-[#A98B63] transition-colors">
                    Penthouses
                  </Link>
                </li>
                <li>
                  <Link
                    to="/properties?collection=coastal-retreats"
                    className="hover:text-[#A98B63] transition-colors"
                  >
                    Coastal Homes
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT: Get in touch & Newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="font-sans text-xs tracking-[0.14em] text-[#A98B63] font-medium">
              Get in Touch
            </h3>
            <div className="flex flex-wrap items-center gap-6 text-sm text-white/85">
              <Link to="/contact" className="hover:text-[#A98B63] transition-colors">
                Contact
              </Link>
              <span className="text-white/25" aria-hidden="true">·</span>
              <Link
                to="/contact?enquiry=Private%20Consultation"
                className="inline-flex items-center gap-1.5 text-[#F7F6F2] hover:text-[#A98B63] transition-colors"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="pt-2">
              <p className="text-xs text-white/60 mb-3">
                Receive curated quarterly portfolio releases and architectural essays.
              </p>
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address for newsletter
                </label>
                <div className="flex border-b border-white/30 focus-within:border-[#A98B63] transition-colors">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                      if (subscribed) setSubscribed(false);
                    }}
                    placeholder="Your email address"
                    className="w-full bg-transparent py-2.5 pr-3 text-sm text-[#F7F6F2] placeholder:text-white/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="py-2.5 pl-3 text-xs tracking-[0.08em] text-[#A98B63] hover:text-white whitespace-nowrap transition-colors cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {error && (
                  <p role="alert" className="text-xs text-amber-300">
                    {error}
                  </p>
                )}
                {subscribed && (
                  <p role="status" className="flex items-center gap-1.5 text-xs text-[#C7B08E]">
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Recorded in this demo session. Connect a mailing provider for live dispatch.</span>
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/55">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© {new Date().getFullYear()} AUREL ESTATES. Illustrative portfolio demonstration.</span>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Use
            </button>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#A98B63] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#A98B63] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#A98B63] transition-colors"
            >
              Pinterest
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
