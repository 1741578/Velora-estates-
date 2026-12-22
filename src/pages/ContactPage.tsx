import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { BRAND_CONTACT, buildWhatsAppLink } from '../data/siteData';

interface ContactPageProps {
  prefilledSubject?: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  subject: string;
  message: string;
}

const SERVICE_TYPES = [
  'Property Buying Assistance',
  'Property Selling Assistance',
  'Luxury Villa Enquiry',
  'Premium Apartment Enquiry',
  'Private Site Visit',
  'Real Estate Consultation',
  'Investment Property Guidance',
];

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_REGEX = /^\+?[\d\s\-()]{8,18}$/;

export const ContactPage: React.FC<ContactPageProps> = ({
  prefilledSubject = '',
}) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    serviceType: 'Real Estate Consultation',
    subject: prefilledSubject,
    message: prefilledSubject
      ? `I would like to enquire regarding: ${prefilledSubject}.`
      : '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      const matchedService = SERVICE_TYPES.find((s) =>
        prefilledSubject.toLowerCase().includes(s.toLowerCase())
      );
      setValues((prev) => ({
        ...prev,
        serviceType: matchedService || 'Private Site Visit',
        subject: prefilledSubject,
        message: prev.message.trim()
          ? prev.message
          : `I would like to enquire regarding: ${prefilledSubject}.`,
      }));
      setSubmitted(false);
    }
  }, [prefilledSubject]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.phone.trim()) {
      nextErrors.phone = 'Please enter your phone or WhatsApp number.';
    } else if (!PHONE_DIGITS_REGEX.test(values.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number (minimum 8 digits).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const composedWhatsAppMessage = [
    `Hello Velora Estates,`,
    `Name: ${values.name.trim() || 'Prospective Client'}`,
    values.phone.trim() ? `Phone: ${values.phone.trim()}` : '',
    values.email.trim() ? `Email: ${values.email.trim()}` : '',
    values.serviceType ? `Advisory Service: ${values.serviceType}` : '',
    values.subject.trim() ? `Property / Topic: ${values.subject.trim()}` : '',
    values.message.trim() ? `Message: ${values.message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const composedMailto = `mailto:${BRAND_CONTACT.email}?subject=${encodeURIComponent(
    values.subject.trim()
      ? `Velora Estates Enquiry — ${values.subject.trim()}`
      : 'Velora Estates Real Estate Enquiry'
  )}&body=${encodeURIComponent(composedWhatsAppMessage)}`;

  return (
    <div className="pt-28 md:pt-36 bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-14 border-b border-[#D9CEBC]">
        <div className="max-w-3xl velora-fade-in">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-4">
            Contact Us
          </p>
          <h1
            className="font-serif text-4xl md:text-6xl font-normal text-[#1C1B19] leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Direct &amp; Discreet Enquiries
          </h1>
          <p className="text-base md:text-lg text-[#5C5851] leading-relaxed mt-6 max-w-2xl">
            Speak with Velora Estates directly regarding luxury villas, premium
            apartments, private site visits, or real estate consultation in
            Hyderabad.
          </p>
        </div>
      </section>

      {/* Main Split: Form + Direct Contact Channels */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-[#F3EFE7] border border-[#8A6E40]/60 p-8 md:p-10">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#8A6E40] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-serif text-3xl text-[#1C1B19]">
                      Enquiry Ready to Send
                    </h2>
                    <p className="text-sm text-[#5C5851] leading-relaxed mt-3">
                      Thank you, {values.name.trim()}. Your details have been
                      validated. Since this website operates without a backend
                      server, please send your composed message instantly via
                      WhatsApp or Email below so we can respond promptly.
                    </p>

                    <div className="mt-7 flex flex-col sm:flex-row gap-3">
                      <a
                        href={buildWhatsAppLink(composedWhatsAppMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1C1B19] text-[#FAF8F4] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#2E2C28] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#C6A975]" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={composedMailto}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#1C1B19] text-[#1C1B19] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#EAE3D7] transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open in Email</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setValues({
                          name: '',
                          email: '',
                          phone: '',
                          serviceType: 'Real Estate Consultation',
                          subject: '',
                          message: '',
                        });
                      }}
                      className="mt-6 text-xs tracking-[0.1em] uppercase text-[#5C5851] underline underline-offset-4 hover:text-[#1C1B19] cursor-pointer"
                    >
                      Compose another enquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 bg-[#F3EFE7]/55 border border-[#D9CEBC] p-7 sm:p-10"
              >
                <div className="pb-4 border-b border-[#D9CEBC]">
                  <h2 className="font-serif text-3xl font-normal text-[#1C1B19]">
                    Request a Private Consultation
                  </h2>
                  <p className="text-sm text-[#5C5851] mt-1.5">
                    Share your details and preferred property criteria below.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs tracking-[0.1em] uppercase text-[#5C5851] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-4 py-3 bg-[#FAF8F4] border text-sm text-[#1C1B19] placeholder:text-[#5C5851]/60 focus:outline-none focus:border-[#8A6E40] transition-colors ${
                        errors.name ? 'border-[#9B3B2E]' : 'border-[#D9CEBC]'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-[#9B3B2E] mt-1.5" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs tracking-[0.1em] uppercase text-[#5C5851] mb-2"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full px-4 py-3 bg-[#FAF8F4] border text-sm text-[#1C1B19] placeholder:text-[#5C5851]/60 focus:outline-none focus:border-[#8A6E40] transition-colors ${
                        errors.phone ? 'border-[#9B3B2E]' : 'border-[#D9CEBC]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#9B3B2E] mt-1.5" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs tracking-[0.1em] uppercase text-[#5C5851] mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-4 py-3 bg-[#FAF8F4] border text-sm text-[#1C1B19] placeholder:text-[#5C5851]/60 focus:outline-none focus:border-[#8A6E40] transition-colors ${
                      errors.email ? 'border-[#9B3B2E]' : 'border-[#D9CEBC]'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-[#9B3B2E] mt-1.5" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-service-type"
                      className="block text-xs tracking-[0.1em] uppercase text-[#5C5851] mb-2"
                    >
                      Advisory Service
                    </label>
                    <select
                      id="contact-service-type"
                      value={values.serviceType}
                      onChange={(e) => handleChange('serviceType', e.target.value)}
                      className="w-full px-4 py-3 bg-[#FAF8F4] border border-[#D9CEBC] text-sm text-[#1C1B19] focus:outline-none focus:border-[#8A6E40] transition-colors"
                    >
                      {SERVICE_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs tracking-[0.1em] uppercase text-[#5C5851] mb-2"
                    >
                      Preferred Location / Concept
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="e.g., Jubilee Hills, Kokapet"
                      className="w-full px-4 py-3 bg-[#FAF8F4] border border-[#D9CEBC] text-sm text-[#1C1B19] placeholder:text-[#5C5851]/60 focus:outline-none focus:border-[#8A6E40] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs tracking-[0.1em] uppercase text-[#5C5851] mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us about your preferred location, home style, or timeline..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-3 bg-[#FAF8F4] border text-sm text-[#1C1B19] placeholder:text-[#5C5851]/60 focus:outline-none focus:border-[#8A6E40] transition-colors resize-y ${
                      errors.message ? 'border-[#9B3B2E]' : 'border-[#D9CEBC]'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-[#9B3B2E] mt-1.5" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#1C1B19] text-[#FAF8F4] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#2E2C28] transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Prepare Enquiry</span>
                  </button>
                  <span className="text-xs text-[#5C5851]">
                    Direct WhatsApp &amp; email options follow submission.
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Direct Channels Column */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="border border-[#D9CEBC] bg-[#FAF8F4] p-7 sm:p-8">
              <p className="text-xs tracking-[0.14em] uppercase text-[#8A6E40] mb-5">
                Direct Contact Channels
              </p>

              <div className="divide-y divide-[#EAE3D7]">
                {/* WhatsApp */}
                <div className="pb-6">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#1C1B19]">
                    <MessageCircle className="w-4 h-4 text-[#8A6E40]" />
                    <span>WhatsApp Enquiry</span>
                  </div>
                  <p className="text-sm text-[#5C5851] mt-1.5 tabular-nums">
                    {BRAND_CONTACT.whatsappDisplay}
                  </p>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs tracking-[0.1em] uppercase font-medium text-[#1C1B19] hover:text-[#8A6E40] transition-colors"
                  >
                    <span>Message on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Email */}
                <div className="py-6">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#1C1B19]">
                    <Mail className="w-4 h-4 text-[#8A6E40]" />
                    <span>Email Contact</span>
                  </div>
                  <p className="text-sm text-[#5C5851] mt-1.5 break-all">
                    {BRAND_CONTACT.email}
                  </p>
                  <a
                    href={`mailto:${BRAND_CONTACT.email}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs tracking-[0.1em] uppercase font-medium text-[#1C1B19] hover:text-[#8A6E40] transition-colors"
                  >
                    <span>Send an Email</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Instagram */}
                <div className="py-6">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#1C1B19]">
                    <Instagram className="w-4 h-4 text-[#8A6E40]" />
                    <span>Instagram</span>
                  </div>
                  <p className="text-sm text-[#5C5851] mt-1.5">
                    {BRAND_CONTACT.instagramHandle}
                  </p>
                  <a
                    href={BRAND_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs tracking-[0.1em] uppercase font-medium text-[#1C1B19] hover:text-[#8A6E40] transition-colors"
                  >
                    <span>Visit Instagram Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Location */}
                <div className="pt-6">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#1C1B19]">
                    <MapPin className="w-4 h-4 text-[#8A6E40]" />
                    <span>Advisory Region</span>
                  </div>
                  <p className="text-sm text-[#5C5851] mt-1.5">
                    {BRAND_CONTACT.location}
                  </p>
                  <p className="text-xs text-[#5C5851] mt-1">
                    Serving Jubilee Hills, Banjara Hills, Kokapet, Gachibowli,
                    and the Financial District.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
