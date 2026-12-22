import React, { useState } from 'react';
import {
  PROPERTIES,
  PropertyCategory,
  PropertyItem,
} from '../data/siteData';
import { PropertyCard } from '../components/PropertyCard';

type FilterOption = 'All' | PropertyCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Luxury Villas',
  'Premium Apartments',
  'Premium Homes',
];

interface PropertiesPageProps {
  onSelectProperty: (property: PropertyItem) => void;
  onEnquireProperty: (property: PropertyItem) => void;
}

export const PropertiesPage: React.FC<PropertiesPageProps> = ({
  onSelectProperty,
  onEnquireProperty,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProperties =
    activeFilter === 'All'
      ? PROPERTIES
      : PROPERTIES.filter((p) => p.category === activeFilter);

  return (
    <div className="pt-28 md:pt-36 bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-12 border-b border-[#D9CEBC]">
        <div className="max-w-3xl velora-fade-in">
          <p className="text-xs tracking-[0.16em] uppercase text-[#8A6E40] mb-4">
            Showcase Collection
          </p>
          <h1
            className="font-serif text-4xl md:text-6xl font-normal text-[#1C1B19] leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Curated Residences
          </h1>
          <p className="text-base md:text-lg text-[#5C5851] leading-relaxed mt-5 max-w-2xl">
            Explore villas, sky residences, and courtyard homes representing the
            architectural caliber we seek for our Hyderabad clients.
          </p>
        </div>

        {/* Clean editorial demo disclaimer */}
        <p className="mt-8 pt-5 border-t border-[#EAE3D7] text-xs md:text-sm text-[#5C5851] max-w-3xl">
          Showcase Notice: Every residence below is a clearly labelled fictional
          demo concept created to illustrate property styles and consultation
          presentations. None of the items displayed represent verified live
          market listings.
        </p>
      </section>

      {/* Filter Bar & Property Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12 md:py-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-10">
          {/* Interactive filter controls */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EAE3D7] border border-[#D9CEBC] w-fit"
            role="tablist"
            aria-label="Filter properties by category"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`px-4 py-2 text-xs tracking-[0.06em] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1C1B19] text-[#FAF8F4]'
                      : 'text-[#5C5851] hover:text-[#1C1B19]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#5C5851] tabular-nums">
            Showing {filteredProperties.length}{' '}
            {filteredProperties.length === 1 ? 'demo concept' : 'demo concepts'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onSelect={onSelectProperty}
              onEnquire={onEnquireProperty}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
