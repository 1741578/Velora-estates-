import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND_CONTACT, buildWhatsAppLink } from '../data/siteData';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BRAND_CONTACT.brandName} on WhatsApp at ${BRAND_CONTACT.whatsappDisplay}`}
      className="fixed bottom-5 right-5 z-30 group inline-flex items-center gap-2.5 h-12 px-4 bg-[#1C1B19] text-[#FAF8F4] border border-[#C6A975]/55 hover:bg-[#2E2C28] hover:border-[#C6A975] transition-colors duration-200 shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6E40]"
    >
      <MessageCircle className="w-4 h-4 text-[#C6A975] shrink-0" />
      <span className="text-xs tracking-[0.08em] uppercase font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
};
