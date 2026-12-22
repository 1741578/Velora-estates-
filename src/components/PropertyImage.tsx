import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface PropertyImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export const PropertyImage: React.FC<PropertyImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  fallbackTitle = 'VELORA ESTATES',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EAE3D7] text-[#5C5851] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 mb-3 stroke-[1.25] text-[#8A6E40]" />
        <p className="font-serif text-lg tracking-wide text-[#1C1B19]">{fallbackTitle}</p>
        <p className="text-xs text-[#5C5851] mt-1">Architectural residence preview</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EAE3D7] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
      />
    </div>
  );
};
