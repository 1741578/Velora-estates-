import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute, STRENGTHS } from '../data/siteData';

interface WhyChooseUsPageProps {
  onNavigate: (page: PageRoute) => void;
}

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Private Brief',
    description:
      'We begin with a quiet call or meeting to understand household priorities, preferred Hyderabad corridors, timeline, and budget range.',
  },
  {
    step: '02',
    title: 'Curated Shortlist',
    description:
      'Rather than forwarding broad listings, we assemble a concise selection of properties aligned with your architectural and lifestyle criteria.',
  },
  {
    step: '03',
    title: 'Guided Site Visits',
    description:
      'Private walkthroughs scheduled thoughtfully so you can assess daylight, street character, acoustics, and build quality firsthand.',
  },
  {
    step: '04',
    title: 'Decision & Coordination',
    description:
      'Clear consultation support alongside your own legal and financial advisors through negotiation and transition milestones.',
  },
];

export const WhyChooseUsPage: React.FC<WhyChooseUsPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="pt-28 md:pt-36 bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16 md:pb-20 border-b border-[#D9CEBC]">
        <div className="max-w-3xl velora-fade-in">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-4">
            Why Choose Us
          </p>
          <h1
            className="font-serif text-4xl md:text-6xl font-normal text-[#1C1B19] leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Advisory defined by restraint, clarity, and care.
          </h1>
          <p className="text-base md:text-lg text-[#5C5851] leading-relaxed mt-6 max-w-2xl">
            Clients choose Velora Estates for thoughtful property guidance
            grounded in genuine personal attention rather than high-pressure
            brokerage tactics.
          </p>
        </div>
      </section>

      {/* Four Core Strengths */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-14">
          {STRENGTHS.map((item) => (
            <article
              key={item.number}
              className="pt-8 border-t border-[#8A6E40]/60"
            >
              <span className="text-xs tracking-[0.14em] text-[#8A6E40] tabular-nums">
                {item.number}
              </span>
              <h2 className="font-serif text-3xl font-normal text-[#1C1B19] mt-2">
                {item.title}
              </h2>
              <p className="text-base font-medium text-[#1C1B19] leading-relaxed mt-4">
                {item.summary}
              </p>
              <p className="text-sm md:text-base text-[#5C5851] leading-relaxed mt-3">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Advisory Journey */}
      <section className="bg-[#F3EFE7] border-y border-[#D9CEBC] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-3">
              How We Work
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-normal text-[#1C1B19]">
              A Calm Four-Step Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#FAF8F4] border border-[#D9CEBC] p-7 flex flex-col"
              >
                <span className="text-xs tracking-[0.14em] text-[#8A6E40] tabular-nums">
                  Step {item.step}
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#1C1B19] mt-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C5851] leading-relaxed mt-3">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-24 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="font-serif text-3xl md:text-4xl font-normal text-[#1C1B19]">
            Ready to discuss your property criteria?
          </h2>
          <p className="text-sm md:text-base text-[#5C5851] mt-3 leading-relaxed">
            Share your preferred Hyderabad locations and residence style for a
            confidential initial consultation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#1C1B19] text-[#FAF8F4] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#2E2C28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Contact Us</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};
