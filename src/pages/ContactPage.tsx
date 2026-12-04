import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';
import { validateContactForm } from '../utils/validation';

const ENQUIRY_TYPES = [
  'Buying a Property',
  'Selling Your Property',
  'Luxury Rentals',
  'Property Investment Advisory',
  'Private Consultation',
  'General Enquiry',
];

const DEMO_OFFICES = [
  {
    city: 'London Desk (Demo)',
    address: '14 Mount Street, Mayfair, London W1K (Illustrative)',
    phone: '+44 20 7946 0190',
    email: 'london.demo@aurelestates.example',
  },
  {
    city: 'Dubai Desk (Demo)',
    address: 'Gate Village, DIFC, Dubai, UAE (Illustrative)',
    phone: '+971 4 555 0142',
    email: 'dubai.demo@aurelestates.example',
  },
  {
    city: 'New York Desk (Demo)',
    address: 'North Moore Street, Tribeca, NY 10013 (Illustrative)',
    phone: '+1 212 555 0184',
    email: 'newyork.demo@aurelestates.example',
  },
  {
    city: 'Lisbon Desk (Demo)',
    address: 'Rua Garrett, Chiado, 1200 Lisbon (Illustrative)',
    phone: '+351 21 555 0128',
    email: 'lisbon.demo@aurelestates.example',
  },
];

export function ContactPage() {
  const { search } = useRouter();
  const [enquiryType, setEnquiryType] = useState('Private Consultation');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const preset = params.get('enquiry');
    if (preset && ENQUIRY_TYPES.includes(preset)) {
      setEnquiryType(preset);
    }
  }, [search]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactForm({
      enquiryType,
      fullName,
      email,
      phone,
      message,
    });
    if (!res.valid) {
      setErrors(res.errors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="pt-20 lg:pt-24 bg-[#F7F6F2] min-h-screen">
      {/* Header Band */}
      <section className="bg-white border-b border-[#E7E4DD]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-[#7A8175]">
            <ol className="flex items-center gap-2">
              <li>
                <Link to="/" className="hover:text-[#20231F] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#20231F]">
                Contact
              </li>
            </ol>
          </nav>

          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] text-[#A98B63]">
              Private Advisory &amp; Enquiries
            </p>
            <h1 className="font-serif text-[clamp(2.35rem,4.4vw,3.9rem)] leading-[1.08] text-[#20231F] font-normal">
              Begin a conversation.
            </h1>
            <p className="text-sm sm:text-base text-[#7A8175] leading-relaxed">
              Whether you are acquiring an architectural residence, positioning a
              property for private sale, or seeking cross-border guidance, our
              advisors welcome your enquiry.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#E7E4DD] p-6 sm:p-10 lg:p-12">
            {submitted ? (
              <div role="status" className="py-8 space-y-6">
                <div className="w-12 h-12 bg-[#20231F] text-[#F7F6F2] flex items-center justify-center">
                  <Check className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-3">
                  <p className="text-xs tracking-[0.14em] text-[#A98B63]">
                    Demo Submission Confirmed
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#20231F] font-normal">
                    Thank you, {fullName}.
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[#7A8175] leading-relaxed max-w-lg">
                    Your <span className="text-[#20231F]">{enquiryType}</span>{' '}
                    message has been validated and recorded locally in this
                    demonstration interface. Because this is a frontend showcase,
                    no live email or CRM dispatch has been sent.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E7E4DD] flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="px-6 py-3 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.08em] hover:bg-[#A98B63] transition-colors cursor-pointer"
                  >
                    Submit Another Message
                  </button>
                  <Link
                    to="/properties"
                    className="inline-flex items-center gap-2 text-xs tracking-[0.08em] text-[#20231F] hover:text-[#A98B63] transition-colors"
                  >
                    <span>Explore Portfolio</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="pb-4 border-b border-[#E7E4DD]">
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#20231F]">
                    Send an Enquiry
                  </h2>
                  <p className="text-xs text-[#7A8175] mt-1">
                    Select an advisory area and outline how our team may assist.
                  </p>
                </div>

                {/* Enquiry Type Selector */}
                <div>
                  <span className="block text-[11px] tracking-[0.12em] text-[#7A8175] mb-2.5">
                    Enquiry Type *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {ENQUIRY_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setEnquiryType(type)}
                        aria-pressed={enquiryType === type}
                        className={`px-4 py-3 text-left text-xs tracking-[0.04em] border transition-colors cursor-pointer ${
                          enquiryType === type
                            ? 'bg-[#20231F] text-[#F7F6F2] border-[#20231F]'
                            : 'bg-[#F7F6F2] text-[#20231F] border-[#E7E4DD] hover:border-[#A98B63]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                  {errors.enquiryType && (
                    <p role="alert" className="text-xs text-red-700 mt-1.5">
                      {errors.enquiryType}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] tracking-[0.1em] text-[#7A8175] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                      }}
                      placeholder="Henrik Lindqvist"
                      className="w-full h-12 px-4 bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="text-xs text-red-700 mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] tracking-[0.1em] text-[#7A8175] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                      placeholder="henrik@example.com"
                      className="w-full h-12 px-4 bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs text-red-700 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] tracking-[0.1em] text-[#7A8175] mb-2"
                  >
                    Telephone (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                    }}
                    placeholder="+44 20 7946 0192"
                    className="w-full h-12 px-4 bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="text-xs text-red-700 mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] tracking-[0.1em] text-[#7A8175] mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                    }}
                    placeholder="Share your preferred destinations, timeline, or architectural criteria..."
                    className="w-full p-4 bg-[#F7F6F2] border border-[#E7E4DD] text-sm text-[#20231F] focus:border-[#A98B63] focus:bg-white focus:outline-none resize-none"
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs text-red-700 mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 h-12 bg-[#20231F] text-[#F7F6F2] text-xs tracking-[0.1em] hover:bg-[#A98B63] transition-colors cursor-pointer"
                  >
                    Submit Enquiry
                  </button>
                  <p className="text-[11px] text-[#7A8175]">
                    Demonstration form: validates input locally without connecting
                    to a live mail or CRM server.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT: Demo Regional Offices & Consultation Guidance */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#20231F] text-[#F7F6F2] p-8 sm:p-10 space-y-5">
              <p className="text-xs tracking-[0.16em] text-[#A98B63]">
                Private Consultations
              </p>
              <h2 className="font-serif text-3xl font-normal leading-snug">
                Schedule a dedicated advisory briefing.
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                For international buyers or sellers seeking discreet portfolio
                guidance across multiple jurisdictions, our senior desk arranges
                private in-person or video consultations by appointment.
              </p>
              <div className="pt-2 text-xs text-[#DFCCB1] space-y-1.5 border-t border-white/15">
                <p>Consultation Hours (Demo Placeholder)</p>
                <p className="text-white/70">
                  Monday – Saturday · 09:00 – 19:00 Local Desk Time
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#E7E4DD] p-8 space-y-6">
              <div>
                <p className="text-xs tracking-[0.14em] text-[#A98B63]">
                  Illustrative Regional Desks
                </p>
                <p className="text-xs text-[#7A8175] mt-1">
                  Placeholder contact details for portfolio demonstration only.
                </p>
              </div>

              <div className="divide-y divide-[#E7E4DD]">
                {DEMO_OFFICES.map((office) => (
                  <div key={office.city} className="py-5 first:pt-0 last:pb-0 space-y-2">
                    <h3 className="font-serif text-xl text-[#20231F]">
                      {office.city}
                    </h3>
                    <p className="flex items-start gap-2.5 text-xs text-[#7A8175]">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#A98B63]" aria-hidden="true" />
                      <span>{office.address}</span>
                    </p>
                    <p className="flex items-center gap-2.5 text-xs text-[#20231F] tabular-nums">
                      <Phone className="w-3.5 h-3.5 shrink-0 text-[#A98B63]" aria-hidden="true" />
                      <span>{office.phone}</span>
                    </p>
                    <p className="flex items-center gap-2.5 text-xs text-[#7A8175]">
                      <Mail className="w-3.5 h-3.5 shrink-0 text-[#A98B63]" aria-hidden="true" />
                      <span>{office.email}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
