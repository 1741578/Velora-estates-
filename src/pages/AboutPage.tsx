import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BRAND_CONTACT,
  HYDERABAD_CORRIDORS,
  PageRoute,
} from '../data/siteData';
import { ArchitecturalPlate } from '../components/ArchitecturalPlate';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 md:pt-36 bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16 md:pb-20 border-b border-[#D9CEBC]">
        <div className="max-w-3xl velora-fade-in">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-4">
            About Velora Estates
          </p>
          <h1
            className="font-serif text-4xl md:text-6xl font-normal text-[#1C1B19] leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Measured real estate guidance rooted in Hyderabad.
          </h1>
          <p className="text-base md:text-lg text-[#5C5851] leading-relaxed mt-6 max-w-2xl">
            Velora Estates is a boutique luxury real estate advisory serving
            families, private buyers, homeowners, and long-term investors across{' '}
            {BRAND_CONTACT.location}.
          </p>
        </div>
      </section>

      {/* Brand Introduction & Monograph Split */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="font-serif text-3xl md:text-4xl font-normal text-[#1C1B19] leading-[1.15]">
              A service built on discernment, never volume.
            </h2>
            <p className="text-sm md:text-base text-[#5C5851] leading-relaxed mt-6">
              Choosing a primary residence or parting with a family home is
              among the most personal decisions a household makes. We created
              Velora Estates as an alternative to crowded listing portals and
              hurried brokerage visits.
            </p>
            <p className="text-sm md:text-base text-[#5C5851] leading-relaxed mt-4">
              Every mandate is handled with personal attention, architectural
              literacy, and clear local context—prioritizing proportion,
              daylight, privacy, and neighbourhood resilience over fleeting
              trends.
            </p>
          </div>

          <div className="lg:col-span-6">
            <ArchitecturalPlate
              variant="about-monograph"
              className="h-full"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F3EFE7] border-y border-[#D9CEBC] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          <div className="pt-6 border-t border-[#8A6E40]/50">
            <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-3">
              Our Vision
            </p>
            <h3 className="font-serif text-3xl font-normal text-[#1C1B19]">
              To set a calmer standard for luxury residential advisory.
            </h3>
            <p className="text-sm md:text-base text-[#5C5851] leading-relaxed mt-4">
              We envision a real estate experience in Hyderabad defined by
              architectural appreciation, transparent dialogue, and enduring
              client relationships built across generations rather than single
              transactions.
            </p>
          </div>

          <div className="pt-6 border-t border-[#8A6E40]/50">
            <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-3">
              Our Mission
            </p>
            <h3 className="font-serif text-3xl font-normal text-[#1C1B19]">
              To guide every client toward homes of lasting substance.
            </h3>
            <p className="text-sm md:text-base text-[#5C5851] leading-relaxed mt-4">
              Through thoughtful shortlisting, unhurried site visits, discreet
              seller representation, and grounded micro-market consultation, we
              bring clarity and confidence to every buying, selling, or
              investment decision.
            </p>
          </div>
        </div>
      </section>

      {/* Local Real Estate Expertise */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-3">
            Local Expertise
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-normal text-[#1C1B19]">
            Key Hyderabad Residential Corridors
          </h2>
          <p className="text-sm text-[#5C5851] leading-relaxed mt-3">
            Our advisory focuses on established hilltop enclaves and
            fast-maturing western corridors across the city.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {HYDERABAD_CORRIDORS.map((corridor, idx) => (
            <div
              key={corridor.area}
              className="p-7 border border-[#D9CEBC] bg-[#FAF8F4]"
            >
              <span className="text-xs tracking-[0.14em] text-[#8A6E40] tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#1C1B19] mt-2">
                {corridor.area}
              </h3>
              <p className="text-sm text-[#5C5851] leading-relaxed mt-2">
                {corridor.character}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 pt-14 border-t border-[#D9CEBC]">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-3">
            Practice Principles
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-normal text-[#1C1B19] mb-10">
            Consultancy Standards
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Confidentiality',
                text: 'Every client brief, private sale discussion, and site visit is handled with quiet discretion.',
              },
              {
                title: 'Unbiased Guidance',
                text: 'Objective market perspective focused on long-term residential fit rather than short-term transactions.',
              },
              {
                title: 'Architectural Discernment',
                text: 'Attention to daylight, plot proportions, build quality, and street privacy across every evaluation.',
              },
              {
                title: 'Direct Accountability',
                text: 'Personal advisory communication directly via WhatsApp, email, and scheduled consultations.',
              },
            ].map((principle) => (
              <div key={principle.title} className="pt-5 border-t border-[#8A6E40]/50">
                <h3 className="font-serif text-xl font-medium text-[#1C1B19]">
                  {principle.title}
                </h3>
                <p className="text-sm text-[#5C5851] leading-relaxed mt-2">
                  {principle.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-[#D9CEBC] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl md:text-3xl text-[#1C1B19]">
              Explore how we work with private clients.
            </h3>
            <p className="text-sm text-[#5C5851] mt-1">
              Review our advisory services or request a direct conversation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1C1B19] text-[#FAF8F4] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#2E2C28] transition-colors cursor-pointer"
            >
              <span>Our Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#1C1B19] text-[#1C1B19] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#EAE3D7] transition-colors cursor-pointer"
            >
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
