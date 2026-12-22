export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'properties'
  | 'why-us'
  | 'testimonials'
  | 'contact';

export type PropertyCategory = 'Luxury Villas' | 'Premium Apartments' | 'Premium Homes';

export interface PropertyItem {
  id: string;
  name: string;
  category: PropertyCategory;
  location: string;
  area: string;
  bedrooms: string;
  bathrooms: string;
  parking: string;
  facing: string;
  priceIndication: string;
  image?: string;
  imageAlt?: string;
  plateVariant?: 'manor-elevation';
  summary: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export interface ServiceItem {
  number: string;
  title: string;
  shortDesc: string;
  description: string;
  deliverables: string[];
  enquirySubject: string;
}

export interface StrengthItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  neighbourhood: string;
  serviceUsed: string;
}

export const BRAND_CONTACT = {
  brandName: 'VELORA ESTATES',
  tagline: 'Discover Exceptional Living.',
  location: 'Hyderabad, Telangana, India',
  whatsappDisplay: '+91 7780575155',
  whatsappNumber: '917780575155',
  email: 'sanalark430@gmail.com',
  instagramUrl:
    'https://www.instagram.com/prasanna_basayyagari_14?bqrl=Nzc2MmZ1ajQ1cGg=',
  instagramHandle: '@prasanna_basayyagari_14',
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_villa_hyderabad_1797915247814.jpg',
  alt: 'Twilight view of a cantilevered limestone luxury villa with glowing bronze-framed glass and an infinity pool overlooking Hyderabad',
};

export const PROPERTIES: PropertyItem[] = [
  {
    id: 'villa-aurelia',
    name: 'Villa Aurelia',
    category: 'Luxury Villas',
    location: 'Jubilee Hills, Hyderabad',
    area: '6,850 sq. ft.',
    bedrooms: '5 Bedrooms',
    bathrooms: '6 Bathrooms',
    parking: '4 Covered Bays',
    facing: 'East Facing',
    priceIndication: 'Price on Private Enquiry',
    image: '/src/assets/images/villa_jubilee_ridge_1797915250250.jpg',
    imageAlt:
      'Villa Aurelia pale sandstone and dark timber hillside villa with a landscaped terraced lawn and reflecting pool in Jubilee Hills',
    summary:
      'A terraced sandstone residence pairing louvered privacy screens with a quiet garden reflecting pool.',
    description:
      'Conceived as an illustrative hillside sanctuary in Jubilee Hills, Villa Aurelia arranges formal living volumes across stepped lawns. Natural sandstone masonry, dark timber shading louvers, and deep shaded balconies temper the Hyderabad afternoon sun while opening onto mature frangipani and olive courtyards.',
    highlights: [
      'Terraced private garden with rectangular reflecting pool',
      'Full-width bronze timber louvers for passive cooling',
      'Double-height drawing room opening to stone deck',
      'Private elevator connecting basement lounge to sky terrace',
    ],
    featured: true,
  },
  {
    id: 'travertine-house',
    name: 'The Travertine House',
    category: 'Luxury Villas',
    location: 'Kokapet, Hyderabad',
    area: '5,420 sq. ft.',
    bedrooms: '4 Bedrooms',
    bathrooms: '5 Bathrooms',
    parking: '3 Covered Bays',
    facing: 'North-East Facing',
    priceIndication: 'Price on Private Enquiry',
    image: '/src/assets/images/villa_kokapet_pavilion_1797915249732.jpg',
    imageAlt:
      'The Travertine House double-height living pavilion opening onto a shaded stone veranda with floating oak staircase and lush garden',
    summary:
      'An indoor-outdoor pavilion residence defined by honed travertine planes and a floating oak staircase.',
    description:
      'Designed as a demonstration concept for West Hyderabad villa communities, The Travertine House dissolves the threshold between living salon and veranda through pocketed glass walls. Soft plaster surfaces, custom white oak millwork, and a lush planted garden frame calm family living away from urban noise.',
    highlights: [
      'Double-height living room with seamless veranda transition',
      'Floating oak and low-iron glass architectural staircase',
      'Shaded pergola lounge facing the private plunge pool',
      'Dedicated guest suite on the ground garden level',
    ],
    featured: false,
  },
  {
    id: 'skyline-residence-14',
    name: 'Skyline Residence 14',
    category: 'Premium Apartments',
    location: 'Banjara Hills, Hyderabad',
    area: '4,180 sq. ft.',
    bedrooms: '4 Bedrooms',
    bathrooms: '4 Bathrooms',
    parking: '3 Covered Bays',
    facing: 'East Facing',
    priceIndication: 'Price on Private Enquiry',
    image: '/src/assets/images/apartment_banjara_crest_1797915249153.jpg',
    imageAlt:
      'Skyline Residence 14 corner apartment living room with panoramic floor-to-ceiling windows, curved ivory sofa, and honed marble flooring',
    summary:
      'A sunlit single-floor sky residence offering unobstructed corner views across green hills.',
    description:
      'Representing the caliber of single-floor apartments we curate in Banjara Hills, Skyline Residence 14 balances expansive daylight with intimate gallery proportions. Honed beige marble, concealed linear climate control, and dual-aspect corner glazing establish a serene urban retreat.',
    highlights: [
      'Panoramic dual-aspect corner living and dining gallery',
      'Private lift foyer serving one residence per floor',
      'Honed beige marble flooring and bespoke walnut joinery',
      'Wraparound viewing ledge framed by low-iron acoustic glass',
    ],
    featured: true,
  },
  {
    id: 'atelier-glass-penthouse',
    name: 'Atelier Glass Penthouse',
    category: 'Premium Apartments',
    location: 'Financial District, Hyderabad',
    area: '5,900 sq. ft.',
    bedrooms: '4 Bedrooms',
    bathrooms: '5 Bathrooms',
    parking: '4 Covered Bays',
    facing: 'West Sunset Facing',
    priceIndication: 'Price on Private Enquiry',
    image: '/src/assets/images/apartment_financial_district_1797915251484.jpg',
    imageAlt:
      'Atelier Glass Penthouse evening dining and lounge suite opening to a landscaped sky balcony with dark charcoal stone accents',
    summary:
      'A dusk-lit penthouse suite framed in charcoal stone, champagne bronze, and a planted sky terrace.',
    description:
      'Positioned conceptually above the Financial District skyline, Atelier Glass Penthouse combines dramatic evening entertaining spaces with quiet private quarters. French terrace doors open to a landscaped sky balcony, while dark stone cabinetry and brushed brass illumination cultivate warm hospitality.',
    highlights: [
      'Landscaped private sky terrace designed for evening dining',
      'Charcoal honed stone feature wall with bronze shelving',
      'Formal 10-seat dining salon adjacent to recessed bar',
      'Acoustic triple-glazed doors overlooking city horizon',
    ],
    featured: false,
  },
  {
    id: 'veranda-courtyard-home',
    name: 'Veranda Courtyard Home',
    category: 'Premium Homes',
    location: 'Gachibowli, Hyderabad',
    area: '4,600 sq. ft.',
    bedrooms: '4 Bedrooms',
    bathrooms: '4 Bathrooms',
    parking: '2 Covered Bays',
    facing: 'North Facing',
    priceIndication: 'Price on Private Enquiry',
    image: '/src/assets/images/home_gachibowli_courtyard_1797915250691.jpg',
    imageAlt:
      'Veranda Courtyard Home lime-plaster courtyard with carved teak doors, skylight timber beams, and a sunken stone water basin',
    summary:
      'A quiet lime-plaster residence built around a skylit stone water court and carved teak entry.',
    description:
      'An illustrative study in understated Indian modernism, Veranda Courtyard Home centers daily life around a serene sunken water court illuminated by timber-framed skylights. Breathable lime-plaster walls, reclaimed teak craftsmanship, and natural stone steps bring cool microclimatic comfort year-round.',
    highlights: [
      'Central skylit sunken courtyard with calm water basin',
      'Hand-finished lime-plaster walls and carved teak doors',
      'Cross-ventilated living and dining corridors',
      'Shaded rear verandah suited to morning gatherings',
    ],
    featured: true,
  },
  {
    id: 'limestone-manor-concept',
    name: 'The Limestone Manor',
    category: 'Premium Homes',
    location: 'Manikonda, Hyderabad',
    area: '5,150 sq. ft.',
    bedrooms: '5 Bedrooms',
    bathrooms: '5 Bathrooms',
    parking: '3 Covered Bays',
    facing: 'East Facing',
    priceIndication: 'Architectural Concept Study',
    plateVariant: 'manor-elevation',
    summary:
      'A bespoke multi-generational estate concept presented through its architectural elevation study.',
    description:
      'Included as an architectural blueprint concept rather than a photographed dwelling, The Limestone Manor illustrates the custom plot-and-build advisory guidance Velora Estates offers to families planning independent residences in emerging West Hyderabad corridors.',
    highlights: [
      'Symmetric limestone elevation with recessed sun courts',
      'Dual living wings supporting multi-generational privacy',
      'Prepared for rainwater harvesting and solar roof integration',
      'Advisory support from plot vetting through handover',
    ],
    featured: false,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Luxury Villa Sales',
    shortDesc:
      'Discreet representation for gated villas and architectural estates across Jubilee Hills, Kokapet, and West Hyderabad.',
    description:
      'We connect discerning families and private buyers with architect-designed villas, corner estates, and boutique gated communities. Every presentation emphasizes architectural merit, plot proportions, light orientation, and neighbourhood maturity.',
    deliverables: [
      'Curated shortlist matching architectural and family priorities',
      'Comparative neighbourhood orientation across Hyderabad villa corridors',
      'Discreet coordination with property owners and representatives',
    ],
    enquirySubject: 'Luxury Villa Sales',
  },
  {
    number: '02',
    title: 'Premium Apartment Sales',
    shortDesc:
      'Advisory for full-floor sky residences, penthouses, and low-density luxury towers in prime urban districts.',
    description:
      'For clients seeking elevated urban living with lock-and-leave convenience, we identify low-density towers, single-floor residences, and penthouses in Banjara Hills, Madhapur, Gachibowli, and the Financial District.',
    deliverables: [
      'Floor-plate, density, and view corridor evaluation',
      'Specification comparison across leading residential developments',
      'Support for resale luxury suites and newly completed residences',
    ],
    enquirySubject: 'Premium Apartment Sales',
  },
  {
    number: '03',
    title: 'Property Buying Assistance',
    shortDesc:
      'End-to-end buyer representation from requirement discovery and shortlisting through negotiation guidance.',
    description:
      'Acquiring a primary home or legacy address demands clarity and patience. We structure the buying journey with disciplined shortlisting, objective property walkthrough notes, and clear milestone coordination alongside your legal advisors.',
    deliverables: [
      'Dedicated buyer brief covering location, layout, and timeline',
      'Structured property comparison sheets without sales pressure',
      'Coordinated negotiation and documentation milestone checklist',
    ],
    enquirySubject: 'Property Buying Assistance',
  },
  {
    number: '04',
    title: 'Property Selling Assistance',
    shortDesc:
      'Thoughtful positioning, photography direction, and private buyer outreach for discerning homeowners.',
    description:
      'Selling a distinctive home requires reaching qualified buyers while protecting privacy. We guide homeowners on presentation readiness, realistic market positioning, and targeted introductions tailored to the residence.',
    deliverables: [
      'Positioning review highlighting architectural and locational strengths',
      'Guidance on staging and editorial visual presentation',
      'Direct scheduling of pre-qualified private buyer viewings',
    ],
    enquirySubject: 'Property Selling Assistance',
  },
  {
    number: '05',
    title: 'Real Estate Consultation',
    shortDesc:
      'Unbiased advisory sessions covering Hyderabad micro-markets, resale readiness, and portfolio alignment.',
    description:
      'Whether you are relocating to Hyderabad, evaluating a residential upgrade, or comparing independent homes against high-rise living, our one-on-one consultations deliver grounded local perspective.',
    deliverables: [
      'Micro-market overview across Jubilee Hills, Banjara Hills, and Kokapet',
      'Lifestyle vs. long-term livability trade-off assessments',
      'Clear next-step roadmap before committing capital',
    ],
    enquirySubject: 'Real Estate Consultation',
  },
  {
    number: '06',
    title: 'Property Site Visits',
    shortDesc:
      'Privately scheduled, unhurried walkthroughs tailored around your calendar and preferred neighbourhoods.',
    description:
      'Experience properties at the right time of day to appreciate natural light, street tranquility, and commute connectivity. We arrange calm, single-party site visits with concise briefing notes prepared in advance.',
    deliverables: [
      'Custom multi-property route planning across Hyderabad',
      'Light, ventilation, and neighbourhood context observations',
      'Flexible weekday, evening, or weekend appointments',
    ],
    enquirySubject: 'Property Site Visits',
  },
  {
    number: '07',
    title: 'Investment Property Guidance',
    shortDesc:
      'Long-horizon guidance for residential land, appreciation corridors, and rental-ready premium homes.',
    description:
      'For investors assessing Hyderabad’s evolving western and northern growth corridors, we provide balanced guidance focused on infrastructure connectivity, end-user appeal, and resilient residential demand.',
    deliverables: [
      'Corridor comparison linking upcoming transit and civic infrastructure',
      'Focus on low-density, durable asset formats with end-user demand',
      'Ongoing market check-ins as personal goals evolve',
    ],
    enquirySubject: 'Investment Property Guidance',
  },
];

export const STRENGTHS: StrengthItem[] = [
  {
    number: '01',
    title: 'Personalized Property Assistance',
    summary: 'Every search begins with how you live—never with an automated inventory feed.',
    detail:
      'We listen carefully to commute rhythms, natural light preferences, multi-generational space needs, and privacy expectations before presenting a focused shortlist.',
  },
  {
    number: '02',
    title: 'Premium Property Selection',
    summary: 'Quality over volume, curated for architectural integrity and lasting neighbourhoods.',
    detail:
      'Rather than overwhelming clients with dozens of mismatched options, we highlight residences that demonstrate sound proportions, honest materials, and enduring address value.',
  },
  {
    number: '03',
    title: 'Professional Consultation',
    summary: 'Measured, transparent guidance grounded in Hyderabad’s evolving real estate landscape.',
    detail:
      'From comparing Jubilee Hills hilltops against Kokapet villa enclaves to weighing resale vs. new builds, our advice stays direct, calm, and aligned with your long-term interest.',
  },
  {
    number: '04',
    title: 'Customer-Focused Service',
    summary: 'Direct WhatsApp and email communication from initial conversation to site visits.',
    detail:
      'Clients work directly with dedicated advisory support—no call centers, no aggressive follow-up loops, and complete discretion throughout every enquiry and viewing.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sample-1',
    quote:
      'What stood out most was the calm pace of the entire search. Instead of pushing ten apartments in a single weekend, Velora Estates understood our preference for natural light and narrowed our visits to three truly thoughtful residences in Banjara Hills.',
    name: 'Arvind & Meera Reddy',
    role: 'Homeowners',
    neighbourhood: 'Banjara Hills, Hyderabad',
    serviceUsed: 'Premium Apartment Sales',
  },
  {
    id: 'sample-2',
    quote:
      'Relocating back to Hyderabad required honest guidance on how West Hyderabad has grown. Every consultation felt objective, well-prepared, and respectful of our time, giving our family clarity before we even scheduled site visits.',
    name: 'Kavitha Deshmukh',
    role: 'Senior Medical Director',
    neighbourhood: 'Jubilee Hills, Hyderabad',
    serviceUsed: 'Real Estate Consultation',
  },
  {
    id: 'sample-3',
    quote:
      'When preparing our family home for sale, we valued discretion above all else. The presentation advice and quiet coordination of pre-qualified viewings made a complex transition feel straightforward and dignified.',
    name: 'Siddharth Rao',
    role: 'Architectural Consultant',
    neighbourhood: 'Gachibowli, Hyderabad',
    serviceUsed: 'Property Selling Assistance',
  },
  {
    id: 'sample-4',
    quote:
      'Our private site visits across Kokapet and the Financial District were timed deliberately around late afternoon light and traffic patterns. That attention to practical detail helped us compare options with complete confidence.',
    name: 'Ananya & Rohan Kulkarni',
    role: 'Technology Executives',
    neighbourhood: 'Kokapet, Hyderabad',
    serviceUsed: 'Property Site Visits',
  },
];

export const HYDERABAD_CORRIDORS = [
  {
    area: 'Jubilee Hills',
    character: 'Elevated tree-lined plots, established privacy, bespoke independent villas.',
  },
  {
    area: 'Banjara Hills',
    character: 'Central cultural prestige, boutique low-density luxury apartments and heritage avenues.',
  },
  {
    area: 'Kokapet',
    character: 'Emerging luxury villa corridors with seamless Outer Ring Road connectivity.',
  },
  {
    area: 'Gachibowli & Financial District',
    character: 'Contemporary glass residences, skyline penthouses, and proximity to global campuses.',
  },
];

export function buildWhatsAppLink(customMessage?: string): string {
  const defaultMsg =
    'Hello Velora Estates, I would like to enquire about your luxury real estate services in Hyderabad.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${text}`;
}
