import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute, TESTIMONIALS } from '../data/siteData';

interface TestimonialsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="pt-28 md:pt-36 bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-14 border-b border-[#D9CEBC]">
        <div className="max-w-3xl velora-fade-in">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-4">
            Client Perspectives
          </p>
          <h1
            className="font-serif text-4xl md:text-6xl font-normal text-[#1C1B19] leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Sample Testimonials
          </h1>
          <p className="text-base md:text-lg text-[#5C5851] leading-relaxed mt-6 max-w-2xl">
            Illustrative reflections representing the level of discretion,
            clarity, and service care Velora Estates strives to deliver for
            every client.
          </p>
        </div>

        <p className="mt-8 pt-5 border-t border-[#EAE3D7] text-xs md:text-sm text-[#5C5851] max-w-3xl">
          Transparency Note: The testimonials presented below are clearly
          labelled sample entries prepared for website demonstration purposes.
        </p>
      </section>

      {/* Editorial Testimonial Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((item, index) => (
            <blockquote
              key={item.id}
              className="bg-[#F3EFE7]/70 border border-[#D9CEBC] p-8 md:p-11 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#8A6E40] mb-6">
                  <span className="tabular-nums">0{index + 1}</span>
                  <span>Sample Testimonial</span>
                </div>
                <p className="font-serif text-2xl md:text-[26px] leading-[1.42] text-[#1C1B19] italic">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-10 pt-5 border-t border-[#D9CEBC] flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-[#1C1B19]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#5C5851] mt-0.5">
                    {item.role} · {item.neighbourhood}
                  </p>
                </div>
                <span className="text-xs text-[#5C5851]">
                  {item.serviceUsed}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Closing Enquiry Prompt */}
        <div className="mt-16 pt-12 border-t border-[#D9CEBC] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-normal text-[#1C1B19]">
              Experience the advisory firsthand.
            </h2>
            <p className="text-sm text-[#5C5851] mt-2 leading-relaxed">
              Reach out for an introductory conversation about buying, selling,
              or consulting on property in Hyderabad.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#1C1B19] text-[#FAF8F4] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#2E2C28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Start an Enquiry</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
