export interface Property {
  id: string;
  title: string;
  category?: string;
  description?: string;
  price: number;
  currency: string;
  purpose: 'rent' | 'buy';
  type: 'House' | 'Apartment' | 'Land' | 'Commercial' | 'Villa' | 'Development';
  agentId?: string;
  location: {
    neighborhood: string;
    city: string;
    lat: number;
    lng: number;
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    sqm: number;
  };
  floorPlans?: Array<{
    label: string;
    url: string;
    size?: string;
  }>;
  amenities?: string[];
  catalogueUrl?: string;
  isVerified: boolean;
  imageUrl: string;
  agent: {
    name: string;
    image: string;
  };
  images?: { url?: string; isPrimary?: boolean }[];
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Modern 3-Bedroom Apartment with City View',
    category: 'residential',
    description: 'Impeccably finished 3-bedroom apartment with panoramic skyline views, elevator access, backup generator, and heated pool.',
    price: 25000000,
    currency: 'KES',
    purpose: 'buy',
    type: 'Apartment',
    location: {
      neighborhood: 'Westlands',
      city: 'Nairobi, Kenya',
      lat: -1.2683,
      lng: 36.8111,
    },
    features: {
      bedrooms: 3,
      bathrooms: 3,
      sqm: 180,
    },
    amenities: ['Swimming Pool', 'Gym', 'High Speed Lifts', 'Borehole', '24/7 Security', 'Backup Generator'],
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1000',
    agent: {
      name: 'Sarah Kamau',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    },
  },
  {
    id: '2',
    title: 'Luxury 5-Bedroom Villa in Gated Community',
    category: 'residential',
    description: 'Exclusive 5-bedroom all en-suite residence on half an acre mature garden with private swimming pool and DSQ.',
    price: 85000000,
    currency: 'KES',
    purpose: 'buy',
    type: 'House',
    location: {
      neighborhood: 'Karen',
      city: 'Nairobi, Kenya',
      lat: -1.3192,
      lng: 36.7065,
    },
    features: {
      bedrooms: 5,
      bathrooms: 6,
      sqm: 450,
    },
    amenities: ['Private Garden', 'Swimming Pool', 'Solar Water Heating', 'Electric Fence', 'DSQ for 2'],
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000',
    agent: {
      name: 'David Ochieng',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    },
  },
  {
    id: '3',
    title: 'Cozy 2-Bedroom Apartment near Yaya Centre',
    category: 'residential',
    description: 'Bright and airy furnished 2-bedroom flat with open-plan kitchen, balcony, gym, and 24-hour guarded gate.',
    price: 85000,
    currency: 'KES/mo',
    purpose: 'rent',
    type: 'Apartment',
    location: {
      neighborhood: 'Kilimani',
      city: 'Nairobi, Kenya',
      lat: -1.2921,
      lng: 36.7889,
    },
    features: {
      bedrooms: 2,
      bathrooms: 2,
      sqm: 120,
    },
    amenities: ['Fitted Kitchen', 'High Speed Lifts', 'CCTV Surveillance', 'Intercom System'],
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1000',
    agent: {
      name: 'Grace Wanjiku',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    },
  },
  {
    id: '4',
    title: 'Prime Grade-A Commercial Office Floor',
    category: 'commercial',
    description: 'Fitted corporate office floor with biometric access, high-speed fiber, central AC, and reserved basement parking.',
    price: 150000,
    currency: 'KES/mo',
    purpose: 'rent',
    type: 'Commercial',
    location: {
      neighborhood: 'Upper Hill',
      city: 'Nairobi, Kenya',
      lat: -1.2985,
      lng: 36.8167,
    },
    features: {
      bedrooms: 0,
      bathrooms: 2,
      sqm: 200,
    },
    amenities: ['Central AC', 'Biometric Security', 'Fiber Internet', 'Basement Parking', 'Power Backup'],
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000',
    agent: {
      name: 'James Mwangi',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    },
  },
  {
    id: '5',
    title: 'Spacious 4-Bedroom Family Townhouse with Garden',
    category: 'residential',
    description: 'Stunning 4-bedroom townhouse in a quiet cul-de-sac with mature landscaped lawn, fireplace, and mahogany hardwood floors.',
    price: 45000000,
    currency: 'KES',
    purpose: 'buy',
    type: 'House',
    location: {
      neighborhood: 'Lavington',
      city: 'Nairobi, Kenya',
      lat: -1.2756,
      lng: 36.7654,
    },
    features: {
      bedrooms: 4,
      bathrooms: 4,
      sqm: 320,
    },
    amenities: ['Private Garden', 'Fireplace', 'DSQ', 'Perimeter Wall', 'Clubhouse'],
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1000',
    agent: {
      name: 'Faith Mutua',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    },
  },
  {
    id: '6',
    title: 'Half Acre Prime Residential Land with Title Deed',
    category: 'land',
    description: 'Rectangular red soil plot ready for development in a serene, controlled development neighborhood of Runda.',
    price: 65000000,
    currency: 'KES',
    purpose: 'buy',
    type: 'Land',
    location: {
      neighborhood: 'Runda',
      city: 'Nairobi, Kenya',
      lat: -1.2185,
      lng: 36.8045,
    },
    features: {
      bedrooms: 0,
      bathrooms: 0,
      sqm: 2023,
    },
    amenities: ['Clean Title Deed', 'Red Soil', 'Paved Access Road', 'Water & Electricity Connected'],
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000',
    agent: {
      name: 'Peter Kimani',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    },
  },
  {
    id: '7',
    title: 'Executive Serviced 1-Bedroom Suite',
    category: 'residential',
    description: 'Fully furnished studio apartment featuring modern kitchen, high-speed WiFi, housekeeping services, and rooftop terrace.',
    price: 95000,
    currency: 'KES/mo',
    purpose: 'rent',
    type: 'Apartment',
    location: {
      neighborhood: 'Parklands',
      city: 'Nairobi, Kenya',
      lat: -1.2635,
      lng: 36.8241,
    },
    features: {
      bedrooms: 1,
      bathrooms: 1,
      sqm: 65,
    },
    amenities: ['Fully Furnished', 'Housekeeping', 'Rooftop Lounge', 'Gym', 'High Speed WiFi'],
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000',
    agent: {
      name: 'Alice Njoroge',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    },
  },
  {
    id: '8',
    title: 'Modern 3-Bedroom Townhouse in Gated Estate',
    category: 'residential',
    description: 'Contemporary multi-level townhouse with private terrace, open kitchen, dedicated parking, and community play area.',
    price: 120000,
    currency: 'KES/mo',
    purpose: 'rent',
    type: 'House',
    location: {
      neighborhood: 'Langata',
      city: 'Nairobi, Kenya',
      lat: -1.3411,
      lng: 36.7824,
    },
    features: {
      bedrooms: 3,
      bathrooms: 3,
      sqm: 150,
    },
    amenities: ['Gated Security', 'Solar Heating', 'Kids Play Area', 'Visitor Parking'],
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
    agent: {
      name: 'John Kariuki',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
    },
  },
  {
    id: '9',
    title: 'The Haven: 2 & 3 Bedroom Off-Plan Development',
    category: 'new-development',
    description: 'Upcoming luxury residences in Kileleshwa featuring smart home automation, infinity pool, fitness club, and flexible payment plans.',
    price: 14500000,
    currency: 'KES',
    purpose: 'buy',
    type: 'Development',
    location: {
      neighborhood: 'Kileleshwa',
      city: 'Nairobi, Kenya',
      lat: -1.2825,
      lng: 36.7830,
    },
    features: {
      bedrooms: 3,
      bathrooms: 3,
      sqm: 165,
    },
    amenities: ['Off-Plan Discount', 'Smart Home Tech', 'Infinity Pool', 'Children Play Zone', 'NCA Approved'],
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1000',
    agent: {
      name: 'Sarah Kamau',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    },
  },
  {
    id: '10',
    title: 'Serene Karura View Vacation Villa',
    category: 'recreation',
    description: 'Architectural resort villa overlooking lush green canopy with private infinity pool, outdoor lounge, and firepit.',
    price: 135000000,
    currency: 'KES',
    purpose: 'buy',
    type: 'Villa',
    location: {
      neighborhood: 'Muthaiga',
      city: 'Nairobi, Kenya',
      lat: -1.2580,
      lng: 36.8320,
    },
    features: {
      bedrooms: 5,
      bathrooms: 5,
      sqm: 520,
    },
    amenities: ['Karura Forest View', 'Infinity Pool', 'Firepit Lounge', 'Wine Cellar', 'Smart Security'],
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1000',
    agent: {
      name: 'David Ochieng',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    },
  },
  {
    id: '11',
    title: 'Furnished 3-Bedroom Penthouse with Panoramic Terrace',
    category: 'residential',
    description: 'High-floor penthouse in Riverside featuring private rooftop terrace, jacuzzis, Italian marble finishes, and concierge service.',
    price: 240000,
    currency: 'KES/mo',
    purpose: 'rent',
    type: 'Apartment',
    location: {
      neighborhood: 'Riverside',
      city: 'Nairobi, Kenya',
      lat: -1.2720,
      lng: 36.7980,
    },
    features: {
      bedrooms: 3,
      bathrooms: 4,
      sqm: 290,
    },
    amenities: ['Rooftop Terrace', 'Private Jacuzzi', 'Concierge', 'Full Backup Power', 'Heated Pool'],
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=1000',
    agent: {
      name: 'Grace Wanjiku',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    },
  },
  {
    id: '12',
    title: 'Modern 4-Bedroom Gated Villa near Nairobi National Park',
    category: 'residential',
    description: 'Contemporary family home in a secure park-side estate with private garden, study room, and spacious open living area.',
    price: 38000000,
    currency: 'KES',
    purpose: 'buy',
    type: 'House',
    location: {
      neighborhood: 'Karen',
      city: 'Nairobi, Kenya',
      lat: -1.3340,
      lng: 36.7150,
    },
    features: {
      bedrooms: 4,
      bathrooms: 4,
      sqm: 310,
    },
    amenities: ['Park Proximity', 'Solar Lighting', 'Borehole', 'Clubhouse & Pool', 'DSQ'],
    isVerified: true,
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
    agent: {
      name: 'Peter Kimani',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    },
  }
];
