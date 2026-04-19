export interface Industry {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  subheadline: string;
  bullets: string[];
  exampleWebsite?: string;
}

export const INDUSTRIES: Industry[] = [
  {
    id: 'accountant',
    name: 'Accountant / Tax Prep',
    slug: 'accountant',
    tagline: 'You crunch the numbers. We build your website.',
    subheadline: 'A professional online presence for your accounting practice that builds client trust.',
    bullets: [
      'Document secure portal integration ready',
      'Services and fee schedule display',
      'Booking system for consultations',
      'Mobile-friendly design'
    ]
  },
  {
    id: 'auto-repair',
    name: 'Auto Repair Shop / Mechanic',
    slug: 'auto-repair',
    tagline: 'You fix cars. We build your website.',
    subheadline: 'Get more cars in your bays with a website that highlights your expertise.',
    bullets: [
      'Service list with transparent pricing',
      'Appointment request form',
      'Google Maps for easy navigation',
      'Click-to-call for immediate service'
    ]
  },
  {
    id: 'dentist',
    name: 'Dentist',
    slug: 'dentist',
    tagline: 'You care for smiles. We build your website.',
    subheadline: 'A beautiful, easy-to-navigate website that helps patients book appointments and learn about your practice.',
    bullets: [
      'Appointment booking integration ready',
      'Patient testimonials + treatment gallery',
      'Mobile-friendly design',
      'Insurance information section'
    ],
    exampleWebsite: 'https://example-dentist-website.com'
  },
  {
    id: 'plumber',
    name: 'Plumber',
    slug: 'plumber',
    tagline: 'You fix pipes. We build your website.',
    subheadline: 'Get a clean, professional website built for your plumbing business — fast, simple, and hassle-free.',
    bullets: [
      'Built specifically for plumbing services',
      'Mobile-friendly with click-to-call',
      'Contact form + Google Maps included',
      'Live by tomorrow morning'
    ],
    exampleWebsite: 'https://example-plumber-website.com'
  },
  {
    id: 'electrician',
    name: 'Electrician',
    slug: 'electrician',
    tagline: 'You power homes. We power your online presence.',
    subheadline: 'Build trust with a professional website that showcases your electrical services and attracts local customers.',
    bullets: [
      'Designed to showcase electrical services',
      'Mobile-friendly with emergency call button',
      'Service area map + customer reviews',
      'Live by tomorrow morning'
    ],
    exampleWebsite: 'https://example-electrician-website.com'
  },
  {
    id: 'barbershop',
    name: 'Barbershop',
    slug: 'barbershop',
    tagline: 'You style their hair. We style your website.',
    subheadline: 'A modern website for your barbershop that handles bookings and showcases your best work.',
    bullets: [
      'Gallery for cuts and fades',
      'Booking system links',
      'Hours and location prominent',
      'Instagram integration ready'
    ]
  },
  {
    id: 'landscaping',
    name: 'Landscaping / Lawn Care',
    slug: 'landscaping',
    tagline: 'You care for lawns. We care for your website.',
    subheadline: 'Showcase your work and get more quotes with a professional landscaping website.',
    bullets: [
      'Project gallery (before/after)',
      'Service area map',
      'Quote request form',
      'Mobile-optimized for on-the-go viewing'
    ]
  },
  {
    id: 'cleaning-services',
    name: 'Cleaning Services',
    slug: 'cleaning-services',
    tagline: 'You clean homes. We build your website.',
    subheadline: 'Make your cleaning business shine with a professional, trustworthy website.',
    bullets: [
      'Easy booking system',
      'Service checklist display',
      'Trust markers and reviews',
      'Special offers and promos section'
    ]
  },
  // Adding more industries from the master list...
  { id: 'bakery', name: 'Bakery', slug: 'bakery', tagline: 'You bake treats. We bake your website.', subheadline: 'Showcase your delicious creations online.', bullets: ['Menu display', 'Order form', 'Location info'] },
  { id: 'chiropractor', name: 'Chiropractor', slug: 'chiropractor', tagline: 'You adjust spines. We adjust your online presence.', subheadline: 'Reach more patients seeking relief.', bullets: ['Appointment booking', 'Patient resources', 'Service list'] },
  { id: 'daycare', name: 'Daycare / Childcare', slug: 'daycare', tagline: 'You care for kids. We care for your website.', subheadline: 'Build trust with parents searching for care.', bullets: ['Program details', 'Philosophy section', 'Safe contact form'] },
  { id: 'dry-cleaners', name: 'Dry Cleaners', slug: 'dry-cleaners', tagline: 'You clean clothes. We clean up your website.', subheadline: 'Modernize your laundry business today.', bullets: ['Service list', 'Price list', 'Pick-up request'] },
  { id: 'electrician', name: 'Electrician', slug: 'electrician', tagline: 'You power homes. We power your website.', subheadline: 'Professional electrical service showcase.', bullets: ['Emergency contact', 'Service areas', 'Certifications'] },
  { id: 'garage-door', name: 'Garage Door Repair', slug: 'garage-door', tagline: 'You fix doors. We fix your website.', subheadline: 'Get more calls for garage door services.', bullets: ['Emergency service', 'Photo gallery', 'Service area'] },
  { id: 'gym', name: 'Gym / Fitness Studio', slug: 'gym', tagline: 'You build bodies. We build your website.', subheadline: 'Attract new members to your gym.', bullets: ['Class schedules', 'Membership plans', 'Trainer profiles'] },
  { id: 'hair-salon', name: 'Hair & Nail Salon', slug: 'hair-salon', tagline: 'You create beauty. We create your website.', subheadline: 'A beautiful home for your salon.', bullets: ['Style gallery', 'Booking system', 'Service menu'] },
  { id: 'handyman', name: 'Handyman', slug: 'handyman', tagline: 'You fix things. We build your website.', subheadline: 'Showcase your varied skills.', bullets: ['Service list', 'Quote request', 'Certifications'] },
  { id: 'hvac', name: 'HVAC / AC Repair', slug: 'hvac', tagline: 'You cool homes. We cool your website.', subheadline: 'Be the first choice for AC repair.', bullets: ['Emergency contact', 'Service area', 'Pricing guide'] },
  { id: 'insurance', name: 'Insurance Broker', slug: 'insurance', tagline: 'You protect people. We build your website.', subheadline: 'Professional insurance service presence.', bullets: ['Quote request', 'Policy info', 'Trust markers'] },
  { id: 'junk-removal', name: 'Junk Removal', slug: 'junk-removal', tagline: 'You clear junk. We clear your website.', subheadline: 'Get more scrap jobs and removals.', bullets: ['Pricing list', 'Booking form', 'Photos of work'] },
  { id: 'lawyer', name: 'Lawyer / Notary', slug: 'lawyer', tagline: 'You defend rights. We build your website.', subheadline: 'A prestigious home for your firm.', bullets: ['Practice areas', 'Team bios', 'Consultation form'] },
  { id: 'locksmith', name: 'Locksmith', slug: 'locksmith', tagline: 'You unlock doors. We build your website.', subheadline: 'Fast, reliable locksmith presence.', bullets: ['Emergency call button', 'Service area', 'Transparent pricing'] },
  { id: 'moving-company', name: 'Moving Company', slug: 'moving-company', tagline: 'You move homes. We move your website.', subheadline: 'The top choice for local moves.', bullets: ['Quote calculator', 'Service levels', 'Reviews'] },
  { id: 'optometrist', name: 'Optometrist', slug: 'optometrist', tagline: 'You help vision. We build your website.', subheadline: 'A clear view for your practice.', bullets: ['Booking system', 'Frame gallery', 'Patient info'] },
  { id: 'painter', name: 'Painter', slug: 'painter', tagline: 'You paint homes. We paint your website.', subheadline: 'Showcase your color and finish.', bullets: ['Photo gallery', 'Quote request', 'Testimonials'] },
  { id: 'pest-control', name: 'Pest Control', slug: 'pest-control', tagline: 'You clear pests. We clear your website.', subheadline: 'Be the first call for infestations.', bullets: ['Emergency service', 'Pest info', 'Safe products'] },
  { id: 'pet-grooming', name: 'Pet Grooming', slug: 'pet-grooming', tagline: 'You groom pets. We groom your website.', subheadline: 'Paws-itively perfect online presence.', bullets: ['Service list', 'Booking portal', 'Happy pet gallery'] },
  { id: 'pharmacy', name: 'Pharmacy', slug: 'pharmacy', tagline: 'You dispense care. We fix your website.', subheadline: 'Trustworthy neighborhood pharmacy home.', bullets: ['Refill portal', 'Store info', 'Health resources'] },
  { id: 'physiotherapist', name: 'Physiotherapist', slug: 'physiotherapist', tagline: 'You heal bodies. We build your website.', subheadline: 'Professional rehab and healing.', bullets: ['Booking system', 'Service list', 'Exercise resources'] },
  { id: 'real-estate', name: 'Real Estate Agent', slug: 'real-estate', tagline: 'You sell homes. We sell your brand.', subheadline: 'A stunning home for your listings.', bullets: ['Property feed', 'Market guide', 'Contact form'] },
  { id: 'restaurant', name: 'Restaurant / Café', slug: 'restaurant', tagline: 'You serve food. We serve your website.', subheadline: 'A delicious home for your menu.', bullets: ['Online ordering', 'Menu display', 'Reservation system'] },
  { id: 'roofer', name: 'Roofer', slug: 'roofer', tagline: 'You fix roofs. We fix your website.', subheadline: 'Be the top roof service online.', bullets: ['Quote request', 'Project photos', 'Service area'] },
  { id: 'tempo', name: 'Tempo / Shelters', slug: 'tempo', tagline: 'You install shelters. We build your website.', subheadline: 'Get ready for the winter rush.', bullets: ['Installation booking', 'Shelter types', 'Maintenance info'] },
  { id: 'towing', name: 'Towing Service', slug: 'towing', tagline: 'You tow cars. We build your website.', subheadline: 'Emergency towing presence.', bullets: ['Emergency call button', 'Service area', 'Flat pricing'] },
  { id: 'used-car-dealer', name: 'Used Car Dealer', slug: 'used-car-dealer', tagline: 'You sell cars. We build your website.', subheadline: 'Inventory showcase that sells.', bullets: ['Dynamic car feed', 'Finance application', 'Trade-in value'] },
  { id: 'window-cleaning', name: 'Window Cleaning', slug: 'window-cleaning', tagline: 'You clean windows. We build your website.', subheadline: 'Crystal clear presence for your biz.', bullets: ['Quote form', 'Gallery', 'Package pricing'] }
];

export const getIndustryBySlug = (slug: string) => INDUSTRIES.find(i => i.slug === slug);
