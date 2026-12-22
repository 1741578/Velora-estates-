import React from 'react';
import { ArrowRight, ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import {
  BRAND_CONTACT,
  HERO_IMAGE,
  PROPERTIES,
  PropertyItem,
  PageRoute,
  SERVICES,
  STRENGTHS,
  TESTIMONIALS,
  buildWhatsAppLink,
} from '../data/siteData';
import { PropertyCard } from '../components/PropertyCard';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectProperty: (property: PropertyItem) => void;
  onEnquireProperty: (property: PropertyItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProperty,
  onEnquireProperty,
}) => {
  const featuredProperties = PROPERTIES.filter((p) => p.featured);
  const previewServices = SERVICES.slice(0, 4);
  const previewTestimonials = TESTIMONIALS.slice(0, 2);

  return (
    <div>
      {/* 1. Full-screen Cinematic Luxury Villa Hero */}
      <section className="relative min-h-[100svh] flex items-end bg-[#1C1B19] text-[#FAF8F4] overflow-hidden">
        <img
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1C1B19]/90 via-[#1C1B19]/42 to-[#1C1B19]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pt-36 pb-16 md:pb-24">
          <div className="max-w-2xl velora-fade-in">
            <p className="text-xs tracking-[0.18em] uppercase text-[#C6A975] mb-5">
              Private Real Estate Consultancy · Hyderabad, India
            </p>
            <h1
              className="font-serif text-[clamp(2.65rem,5.4vw,4.75rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#FAF8F4]"
              style={{ textWrap: 'balance' }}
            >
              Discover Exceptional Living.
            </h1>
            <p className="text-base md:text-lg text-[#EAE3D7] leading-relaxed mt-6 max-w-xl">
              An established luxury real estate consultancy providing bespoke
              buying representation, discreet selling advisory, private site
              visits, and consultation across Hyderabad’s premier addresses.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#FAF8F4] text-[#1C1B19] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#EAE3D7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('properties')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-[#FAF8F4]/70 text-[#FAF8F4] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#FAF8F4]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Properties</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Advisory Pillars Strip */}
      <section className="bg-[#FAF8F4] border-b border-[#D9CEBC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#EAE3D7]">
          {[
            { label: '01', title: 'Private Consultation', sub: 'Tailored Hyderabad market briefings' },
            { label: '02', title: 'Buying Assistance', sub: 'Shortlisting through negotiation' },
            { label: '03', title: 'Selling Assistance', sub: 'Discreet representation for owners' },
            { label: '04', title: 'Property Site Visits', sub: 'Unhurried private walkthroughs' },
          ].map((pillar) => (
            <button
              key={pillar.label}
              type="button"
              onClick={() => onNavigate('services')}
              className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 text-left group cursor-pointer transition-colors hover:bg-[#F3EFE7]/60"
            >
              <span className="text-xs tracking-[0.14em] text-[#8A6E40] tabular-nums">
                {pillar.label}
              </span>
              <h2 className="font-serif text-xl font-medium text-[#1C1B19] mt-1.5 group-hover:text-[#8A6E40] transition-colors">
                {pillar.title}
              </h2>
              <p className="text-xs text-[#5C5851] mt-1">{pillar.sub}</p>
            </button>
          ))}
        </div>
      </section>

      {/* 2. Services Overview (Consultancy-First Focus) */}
      <section className="py-20 md:py-28 bg-[#F3EFE7] border-b border-[#D9CEBC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-3">
                Consultancy Services
              </p>
              <h2
                className="font-serif text-3xl md:text-4xl font-normal text-[#1C1B19] leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                Dedicated representation at every stage.
              </h2>
              <p className="text-sm text-[#5C5851] leading-relaxed mt-4">
                Velora Estates operates strictly as a private real estate
                consultancy—not a marketplace or storefront. Our mandate is to
                advise buyers, sellers, and investors with clarity, discretion,
                and local expertise.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="mt-7 inline-flex items-center gap-2 px-6 py-3 bg-[#1C1B19] text-[#FAF8F4] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#2E2C28] transition-colors cursor-pointer"
              >
                <span>Explore All 7 Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#D9CEBC] border-t border-b border-[#D9CEBC]">
              {previewServices.map((service) => (
                <div
                  key={service.number}
                  className="py-7 md:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                >
                  <span className="sm:col-span-2 text-xs tracking-[0.14em] text-[#8A6E40] tabular-nums">
                    {service.number}.
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-2xl md:text-[28px] font-normal text-[#1C1B19]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#5C5851] leading-relaxed mt-2 max-w-xl">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Properties (Showcase Concepts) */}
      <section className="py-20 md:py-28 bg-[#FAF8F4] border-b border-[#D9CEBC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D9CEBC]">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-3">
                Representative Portfolio
              </p>
              <h2
                className="font-serif text-3xl md:text-5xl font-normal text-[#1C1B19] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Featured Residences
              </h2>
              <p className="text-sm text-[#5C5851] mt-3 leading-relaxed">
                Illustrative showcase concepts presenting the architectural
                standard of villas, sky apartments, and courtyard homes we
                advise on in Hyderabad. Not verified live listings.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('properties')}
              className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase font-medium text-[#1C1B19] hover:text-[#8A6E40] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>View Showcase Concepts</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-12">
            {featuredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onSelect={onSelectProperty}
                onEnquire={onEnquireProperty}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-20 md:py-28 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-3">
                The Velora Approach
              </p>
              <h2
                className="font-serif text-3xl md:text-5xl font-normal text-[#1C1B19] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Why Choose Us
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('why-us')}
              className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase font-medium text-[#1C1B19] hover:text-[#8A6E40] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Our Standards</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
            {STRENGTHS.map((item) => (
              <div
                key={item.number}
                className="pt-6 border-t border-[#D9CEBC]"
              >
                <span className="text-xs tracking-[0.14em] text-[#8A6E40] tabular-nums">
                  {item.number}
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#1C1B19] mt-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C5851] leading-relaxed mt-3">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Customer Testimonials (Sample Preview) */}
      <section className="py-20 md:py-28 bg-[#EAE3D7]/60 border-t border-[#D9CEBC]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-3">
                Client Perspectives · Sample Testimonials
              </p>
              <h2
                className="font-serif text-3xl md:text-5xl font-normal text-[#1C1B19] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Words of Trust
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('testimonials')}
              className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase font-medium text-[#1C1B19] hover:text-[#8A6E40] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Read All Samples</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {previewTestimonials.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[#FAF8F4] border border-[#D9CEBC] p-8 md:p-10 flex flex-col justify-between"
              >
                <p className="font-serif text-xl md:text-[23px] leading-relaxed text-[#1C1B19] italic">
                  “{item.quote}”
                </p>
                <footer className="mt-8 pt-5 border-t border-[#EAE3D7] flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-[#1C1B19]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#5C5851] mt-0.5">
                      {item.role} · {item.neighbourhood}
                    </p>
                  </div>
                  <span className="text-xs text-[#8A6E40]">
                    Sample Testimonial
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Strong Enquiry CTA */}
      <section className="py-20 md:py-24 bg-[#1C1B19] text-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C6A975] mb-3">
              Private Consultation
            </p>
            <h2
              className="font-serif text-3xl md:text-5xl font-normal leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Begin a quiet conversation about your next address.
            </h2>
            <p className="text-sm md:text-base text-[#D9CEBC] mt-4 leading-relaxed">
              Reach out directly to schedule a private consultation or discuss
              current residential opportunities in Hyderabad.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C6A975] text-[#1C1B19] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#FAF8F4] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#FAF8F4]/35 text-[#FAF8F4] text-xs tracking-[0.12em] uppercase font-medium hover:border-[#C6A975] hover:text-[#C6A975] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            <a
              href={`mailto:${BRAND_CONTACT.email}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#FAF8F4]/35 text-[#FAF8F4] text-xs tracking-[0.12em] uppercase font-medium hover:border-[#C6A975] hover:text-[#C6A975] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
