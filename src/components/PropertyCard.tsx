import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PropertyItem } from '../data/siteData';
import { PropertyImage } from './PropertyImage';
import { ArchitecturalPlate } from './ArchitecturalPlate';

interface PropertyCardProps {
  property: PropertyItem;
  onSelect: (property: PropertyItem) => void;
  onEnquire: (property: PropertyItem) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onSelect,
  onEnquire,
}) => {
  return (
    <article className="group flex flex-col border border-[#D9CEBC] bg-[#FAF8F4] transition-colors duration-200 hover:border-[#8A6E40]">
      <button
        type="button"
        onClick={() => onSelect(property)}
        className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#8A6E40]"
        aria-label={`View details for ${property.name}`}
      >
        {property.image ? (
          <PropertyImage
            src={property.image}
            alt={property.imageAlt || property.name}
            className="w-full h-full"
            imgClassName="group-hover:scale-[1.03]"
            fallbackTitle={property.name}
          />
        ) : (
          <ArchitecturalPlate
            variant={property.plateVariant || 'manor-elevation'}
            className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        )}
      </button>

      <div className="flex flex-col flex-1 p-6 md:p-7">
        {/* Clean unboxed metadata row */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C5851] mb-2.5">
          <span>{property.category}</span>
          <span aria-hidden="true">·</span>
          <span>{property.location}</span>
        </div>

        <h3 className="font-serif text-2xl md:text-[26px] font-medium text-[#1C1B19] leading-tight">
          <button
            type="button"
            onClick={() => onSelect(property)}
            className="text-left hover:text-[#8A6E40] transition-colors cursor-pointer"
          >
            {property.name}
          </button>
        </h3>

        <p className="text-sm text-[#5C5851] leading-relaxed mt-3 flex-1">
          {property.summary}
        </p>

        {/* Specs hairline row */}
        <div className="mt-5 pt-4 border-t border-[#EAE3D7] flex flex-wrap items-center justify-between gap-2 text-xs text-[#1C1B19] tabular-nums">
          <span>{property.bedrooms}</span>
          <span aria-hidden="true" className="text-[#8A6E40]">·</span>
          <span>{property.area}</span>
          <span aria-hidden="true" className="text-[#8A6E40]">·</span>
          <span className="text-[#5C5851]">Demo Concept</span>
        </div>

        <div className="mt-5 pt-4 border-t border-[#EAE3D7] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelect(property)}
            className="text-xs tracking-[0.08em] uppercase font-medium text-[#1C1B19] hover:text-[#8A6E40] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Brief
          </button>

          <button
            type="button"
            onClick={() => onEnquire(property)}
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.08em] uppercase font-medium text-[#8A6E40] hover:text-[#1C1B19] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Private Enquiry</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
