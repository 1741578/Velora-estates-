import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { SERVICES, buildWhatsAppLink } from '../data/siteData';

interface ServicesPageProps {
  onEnquireService: (serviceName: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onEnquireService,
}) => {
  return (
    <div className="pt-28 md:pt-36 bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16 md:pb-20 border-b border-[#D9CEBC]">
        <div className="max-w-3xl velora-fade-in">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-4">
            Our Services
          </p>
          <h1
            className="font-serif text-4xl md:text-6xl font-normal text-[#1C1B19] leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Private real estate advisory tailored to every mandate.
          </h1>
          <p className="text-base md:text-lg text-[#5C5851] leading-relaxed mt-6 max-w-2xl">
            From acquiring an architectural villa to positioning a family
            residence for private sale, our seven core service lines provide
            structured, personal support throughout Hyderabad.
          </p>
        </div>
      </section>

      {/* All 7 Services */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-10 md:py-16">
        <div className="divide-y divide-[#D9CEBC]">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-4">
                <span className="text-xs tracking-[0.14em] text-[#8A6E40] tabular-nums">
                  {service.number}.
                </span>
                <h2 className="font-serif text-3xl md:text-[34px] font-normal text-[#1C1B19] leading-[1.15] mt-2">
                  {service.title}
                </h2>
              </div>

              <div className="lg:col-span-5">
                <p className="text-sm md:text-base text-[#5C5851] leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#1C1B19]">
                  {service.deliverables.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="text-[#8A6E40] mt-[1px]" aria-hidden="true">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3 flex flex-col gap-3 lg:items-end lg:pt-6">
                <button
                  type="button"
                  onClick={() => onEnquireService(service.enquirySubject)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1C1B19] text-[#FAF8F4] text-xs tracking-[0.1em] uppercase font-medium hover:bg-[#2E2C28] transition-colors whitespace-nowrap cursor-pointer w-full sm:w-auto"
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={buildWhatsAppLink(
                    `Hello Velora Estates, I would like to enquire about your "${service.title}" service in Hyderabad.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#D9CEBC] text-[#1C1B19] text-xs tracking-[0.1em] uppercase font-medium hover:border-[#8A6E40] hover:bg-[#F3EFE7] transition-colors whitespace-nowrap w-full sm:w-auto"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#8A6E40]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
