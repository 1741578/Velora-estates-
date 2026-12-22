/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { PageRoute, PropertyItem, BRAND_CONTACT } from './data/siteData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PropertiesPage } from './pages/PropertiesPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about',
  'services',
  'properties',
  'why-us',
  'testimonials',
  'contact',
];

const PAGE_TITLES: Record<PageRoute, string> = {
  home: `${BRAND_CONTACT.brandName} — ${BRAND_CONTACT.tagline} | Hyderabad`,
  about: `About Us — ${BRAND_CONTACT.brandName}`,
  services: `Our Services — ${BRAND_CONTACT.brandName}`,
  properties: `Properties — ${BRAND_CONTACT.brandName}`,
  'why-us': `Why Choose Us — ${BRAND_CONTACT.brandName}`,
  testimonials: `Testimonials — ${BRAND_CONTACT.brandName}`,
  contact: `Contact Us — ${BRAND_CONTACT.brandName}`,
};

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (VALID_ROUTES.includes(hash as PageRoute)) {
    return hash as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    parseRouteFromHash()
  );
  const [selectedProperty, setSelectedProperty] = useState<PropertyItem | null>(
    null
  );
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');

  const navigate = useCallback((page: PageRoute, subject?: string) => {
    setSelectedProperty(null);
    if (subject !== undefined) {
      setPrefilledSubject(subject);
    } else if (page !== 'contact') {
      setPrefilledSubject('');
    }
    setCurrentPage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  const handleEnquireProperty = useCallback(
    (property: PropertyItem) => {
      navigate('contact', `${property.name} (${property.location})`);
    },
    [navigate]
  );

  const handleEnquireService = useCallback(
    (serviceName: string) => {
      navigate('contact', serviceName);
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1B19]">
      <Navbar currentPage={currentPage} onNavigate={(page) => navigate(page)} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={(page) => navigate(page)}
            onSelectProperty={setSelectedProperty}
            onEnquireProperty={handleEnquireProperty}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage onNavigate={(page) => navigate(page)} />
        )}
        {currentPage === 'services' && (
          <ServicesPage onEnquireService={handleEnquireService} />
        )}
        {currentPage === 'properties' && (
          <PropertiesPage
            onSelectProperty={setSelectedProperty}
            onEnquireProperty={handleEnquireProperty}
          />
        )}
        {currentPage === 'why-us' && (
          <WhyChooseUsPage onNavigate={(page) => navigate(page)} />
        )}
        {currentPage === 'testimonials' && (
          <TestimonialsPage onNavigate={(page) => navigate(page)} />
        )}
        {currentPage === 'contact' && (
          <ContactPage prefilledSubject={prefilledSubject} />
        )}
      </main>

      <Footer onNavigate={(page) => navigate(page)} />
      <FloatingWhatsApp />

      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onEnquireViaForm={handleEnquireProperty}
      />
    </div>
  );
}
