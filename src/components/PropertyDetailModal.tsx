import React, { useEffect } from 'react';
import { X, MessageCircle, Mail } from 'lucide-react';
import { PropertyItem, buildWhatsAppLink } from '../data/siteData';
import { PropertyImage } from './PropertyImage';
import { ArchitecturalPlate } from './ArchitecturalPlate';

interface PropertyDetailModalProps {
  property: PropertyItem | null;
  onClose: () => void;
  onEnquireViaForm: (property: PropertyItem) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  onClose,
  onEnquireViaForm,
}) => {
  useEffect(() => {
    if (!property) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [property, onClose]);

  if (!property) return null;

  const waMessage = `Hello Velora Estates, I would like to enquire about the illustrative residence "${property.name}" (${property.location}).`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1B19]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF8F4] text-[#1C1B19] border border-[#D9CEBC]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close property details"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-[#FAF8F4]/90 text-[#1C1B19] border border-[#D9CEBC] hover:bg-[#1C1B19] hover:text-[#FAF8F4] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-full bg-[#EAE3D7]">
            {property.image ? (
              <PropertyImage
                src={property.image}
                alt={property.imageAlt || property.name}
                className="w-full h-full"
                fallbackTitle={property.name}
              />
            ) : (
              <ArchitecturalPlate
                variant={property.plateVariant || 'manor-elevation'}
                className="w-full h-full min-h-[300px]"
              />
            )}
          </div>

          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C5851] mb-2">
              <span>{property.category}</span>
              <span aria-hidden="true">·</span>
              <span>Illustrative Demo Concept</span>
            </div>

            <h2
              id="property-modal-title"
              className="font-serif text-3xl font-medium text-[#1C1B19]"
            >
              {property.name}
            </h2>
            <p className="text-sm text-[#8A6E40] mt-1">{property.location}</p>

            <p className="text-sm text-[#5C5851] leading-relaxed mt-5">
              {property.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6 pt-5 border-t border-[#EAE3D7] text-sm">
              <div>
                <p className="text-xs text-[#5C5851]">Built-up Area</p>
                <p className="font-medium text-[#1C1B19] tabular-nums mt-0.5">
                  {property.area}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C5851]">Accommodation</p>
                <p className="font-medium text-[#1C1B19] tabular-nums mt-0.5">
                  {property.bedrooms} · {property.bathrooms}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C5851]">Parking</p>
                <p className="font-medium text-[#1C1B19] mt-0.5">
                  {property.parking}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C5851]">Orientation</p>
                <p className="font-medium text-[#1C1B19] mt-0.5">
                  {property.facing}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#EAE3D7]">
              <p className="text-xs tracking-[0.12em] uppercase text-[#5C5851] mb-3">
                Key Highlights
              </p>
              <ul className="space-y-2 text-sm text-[#1C1B19]">
                {property.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#8A6E40] mt-[3px]" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-[#5C5851] mt-6 pt-4 border-t border-[#EAE3D7]">
              Note: This showcase property is a fictional demo concept created to
              illustrate the style of residences Velora Estates advises on—not a
              verified live listing.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onEnquireViaForm(property)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1C1B19] text-[#FAF8F4] text-xs tracking-[0.1em] uppercase font-medium hover:bg-[#2E2C28] transition-colors cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Request Visit</span>
              </button>
              <a
                href={buildWhatsAppLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#1C1B19] text-[#1C1B19] text-xs tracking-[0.1em] uppercase font-medium hover:bg-[#EAE3D7] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Advisory</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
