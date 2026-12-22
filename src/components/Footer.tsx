import React from 'react';
import { ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { BRAND_CONTACT, PageRoute, buildWhatsAppLink } from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

const FOOTER_PAGES: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About Us', route: 'about' },
  { label: 'Our Services', route: 'services' },
  { label: 'Properties', route: 'properties' },
  { label: 'Why Choose Us', route: 'why-us' },
  { label: 'Testimonials', route: 'testimonials' },
  { label: 'Contact Us', route: 'contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1C1B19] text-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#FAF8F4]/12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-serif text-2xl tracking-[0.16em] uppercase text-[#FAF8F4] cursor-pointer text-left"
            >
              {BRAND_CONTACT.brandName}
            </button>
            <p className="font-serif italic text-xl text-[#C6A975] mt-3">
              {BRAND_CONTACT.tagline}
            </p>
            <p className="text-sm text-[#D9CEBC] leading-relaxed mt-5 max-w-sm">
              A boutique luxury real estate advisory serving discerning buyers,
              sellers, and property investors across Hyderabad, Telangana.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs tracking-[0.14em] uppercase text-[#C6A975] mb-5">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_PAGES.map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-sm text-[#D9CEBC] hover:text-[#FAF8F4] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs tracking-[0.14em] uppercase text-[#C6A975] mb-5">
              Direct Enquiries
            </h3>
            <div className="space-y-4 text-sm text-[#D9CEBC]">
              <p>{BRAND_CONTACT.location}</p>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#FAF8F4] transition-colors w-fit"
              >
                <MessageCircle className="w-4 h-4 text-[#C6A975] shrink-0" />
                <span>WhatsApp: {BRAND_CONTACT.whatsappDisplay}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="flex items-center gap-2.5 hover:text-[#FAF8F4] transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-[#C6A975] shrink-0" />
                <span>{BRAND_CONTACT.email}</span>
              </a>
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#FAF8F4] transition-colors w-fit"
              >
                <Instagram className="w-4 h-4 text-[#C6A975] shrink-0" />
                <span>{BRAND_CONTACT.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D9CEBC]/80">
          <p>
            © {currentYear} {BRAND_CONTACT.brandName}. All rights reserved.
          </p>
          <p className="max-w-lg sm:text-right leading-relaxed">
            Featured residences and client testimonials on this website are
            illustrative fictional showcase examples, not verified live listings.
          </p>
        </div>
      </div>
    </footer>
  );
};
