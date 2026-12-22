import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONTACT, PageRoute } from '../data/siteData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'About', route: 'about' },
  { label: 'Services', route: 'services' },
  { label: 'Properties', route: 'properties' },
  { label: 'Why Us', route: 'why-us' },
  { label: 'Testimonials', route: 'testimonials' },
];

const MOBILE_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About Us', route: 'about' },
  { label: 'Our Services', route: 'services' },
  { label: 'Properties', route: 'properties' },
  { label: 'Why Choose Us', route: 'why-us' },
  { label: 'Testimonials', route: 'testimonials' },
  { label: 'Contact Us', route: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHeroTop = currentPage === 'home' && !scrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        isHeroTop
          ? 'bg-gradient-to-b from-[#1C1B19]/70 via-[#1C1B19]/30 to-transparent text-[#FAF8F4]'
          : 'bg-[#FAF8F4]/95 backdrop-blur-md text-[#1C1B19] border-b border-[#D9CEBC]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-serif text-lg md:text-[21px] font-medium tracking-[0.16em] uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6E40]"
          aria-label="Velora Estates Home"
        >
          {BRAND_CONTACT.brandName}
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          className="hidden lg:flex items-center gap-8"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = currentPage === link.route;
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => handleLinkClick(link.route)}
                className={`relative py-1 text-sm tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6E40] ${
                  isHeroTop
                    ? active
                      ? 'text-[#FAF8F4]'
                      : 'text-[#FAF8F4]/85 hover:text-[#FAF8F4]'
                    : active
                    ? 'text-[#1C1B19] font-medium'
                    : 'text-[#5C5851] hover:text-[#1C1B19]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1px] transition-opacity duration-200 ${
                    isHeroTop ? 'bg-[#C6A975]' : 'bg-[#8A6E40]'
                  } ${active ? 'opacity-100' : 'opacity-0'}`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs tracking-[0.1em] uppercase font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6E40] ${
              isHeroTop
                ? 'bg-[#FAF8F4] text-[#1C1B19] hover:bg-[#EAE3D7]'
                : 'bg-[#1C1B19] text-[#FAF8F4] hover:bg-[#2E2C28]'
            }`}
          >
            Contact Us
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6E40]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5 stroke-[1.5]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F4] text-[#1C1B19] border-t border-[#D9CEBC]">
          <nav
            className="px-6 py-6 flex flex-col divide-y divide-[#EAE3D7]"
            aria-label="Mobile navigation"
          >
            {MOBILE_LINKS.map((link) => {
              const active = currentPage === link.route;
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => handleLinkClick(link.route)}
                  className={`py-3.5 text-left text-base flex items-center justify-between cursor-pointer ${
                    active ? 'font-medium text-[#1C1B19]' : 'text-[#5C5851]'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="text-xs tracking-[0.12em] uppercase text-[#8A6E40]">
                      Current
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
