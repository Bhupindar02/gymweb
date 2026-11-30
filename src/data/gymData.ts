export interface GymData {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  phoneClean: string;
  email: string;
  address: {
    street: string;
    landmark: string;
    locality: string;
    city: string;
    state: string;
    pincode: string;
    full: string;
  };
  mapsUrl: string;
  hours: {
    weekday: string;
    sunday: string;
    schemaWeekday: string;
    schemaSunday: string;
  };
  stats: {
    rating: string;
    reviewsCount: string;
    activeMembers: string;
    expertCoaches: string;
    floorSpace: string;
  };
  pricingTiers: Array<{
    id: string;
    name: string;
    badge?: string;
    price: number;
    billing: string;
    description: string;
    features: string[];
    isPopular?: boolean;
    isStudent?: boolean;
  }>;
  programs: Array<{
    id: string;
    title: string;
    category: string;
    description: string;
    intensity: 'High' | 'Medium' | 'Extreme';
    duration: string;
    target: string;
  }>;
  amenities: Array<{
    name: string;
    description: string;
    icon: string;
  }>;
  coaches: Array<{
    name: string;
    role: string;
    specialization: string;
    experience: string;
    certification: string;
  }>;
  testimonials: Array<{
    name: string;
    role: string;
    quote: string;
    rating: number;
  }>;
}

export const gymData: GymData = {
  name: 'Utkal Fitness Club',
  tagline: 'Forged for Strength. Built for Champions.',
  description:
    'Bhubaneswar’s premier high-performance strength and conditioning gym in Acharya Vihar. Premium imported biomechanical equipment, expert certified coaches, and an elite fitness community.',
  phone: '+91 73811 31212',
  phoneClean: '+917381131212',
  email: 'contact@utkalfitnessclub.com',
  address: {
    street: '2nd Floor, Plot No. 157, Sachivalaya Marg',
    landmark: 'Above Dalma Restaurant (Opposite Central Honda), Old AG Colony',
    locality: 'Acharya Vihar, Madhusudan Nagar',
    city: 'Bhubaneswar',
    state: 'Odisha',
    pincode: '751022',
    full: '2nd Floor, Plot No. 157, Sachivalaya Marg, Above Dalma Restaurant (opposite Central Honda), Old AG Colony, Acharya Vihar, Madhusudan Nagar, Bhubaneswar, Odisha 751022',
  },
  mapsUrl: 'https://maps.google.com/?q=Utkal+Fitness+Club+Acharya+Vihar+Bhubaneswar',
  hours: {
    weekday: 'Mon - Sat: 5:30 AM - 10:00 PM',
    sunday: 'Sun: 6:00 AM - 12:00 PM',
    schemaWeekday: 'Mo-Sa 05:30-22:00',
    schemaSunday: 'Su 06:00-12:00',
  },
  stats: {
    rating: '4.9',
    reviewsCount: '650+',
    activeMembers: '1,500+',
    expertCoaches: '25+',
    floorSpace: '8,500+ sq.ft.',
  },
  pricingTiers: [
    {
      id: 'student',
      name: 'Student Power',
      badge: 'Student ID Required',
      price: 2000,
      billing: 'per month',
      description: 'Specially discounted plan for college and school students with full floor access.',
      isStudent: true,
      features: [
        'Full gym floor & cardio deck access',
        'Locker & shower facilities',
        'Complimentary workout schedule',
        'Valid college ID mandatory',
        'Access: 10:00 AM - 5:00 PM daily',
      ],
    },
    {
      id: 'standard',
      name: 'Pro Strength',
      price: 2800,
      billing: 'per month',
      description: 'Ideal for consistent lifters, athletes, and working professionals seeking full access.',
      isPopular: true,
      features: [
        'Unlimited peak & off-peak access',
        'Free weights, Olympic platforms & machines',
        'Free 1-on-1 fitness assessment',
        'Shower, locker & steam room access',
        'Access: Mon-Sat 5:30 AM-10 PM, Sun 6 AM-12 PM',
      ],
    },
    {
      id: 'quarterly',
      name: 'Quarterly Elite',
      price: 7200,
      billing: 'per 3 months (₹2,400/mo)',
      description: 'Best balance of value and commitment to lock in serious body composition changes.',
      features: [
        'All Pro Strength benefits included',
        '2 Personal training strategy sessions',
        'Customized nutrition & macros roadmap',
        'Bi-weekly body composition scans',
        'Guest passes: 2 per quarter',
      ],
    },
    {
      id: 'annual',
      name: 'Titanium Annual',
      badge: 'Maximum Value',
      price: 22000,
      billing: 'per year (~₹1,833/mo)',
      description: 'The complete dedicated championship package for lifelong fitness transformation.',
      features: [
        '365 days unlimited all-hours access',
        '5 Dedicated 1-on-1 personal training hours',
        'Full year monthly progress tracking',
        'Free gym merchandise kit & shaker',
        '1 Month membership freeze option',
      ],
    },
  ],
  programs: [
    {
      id: 'hypertrophy',
      title: 'Hypertrophy & Bodybuilding',
      category: 'Strength',
      description: 'Structured progressive overload protocols targeted for pure lean muscle development and symmetry.',
      intensity: 'High',
      duration: '60 - 75 Mins',
      target: 'Muscle Mass & Definition',
    },
    {
      id: 'powerlifting',
      title: 'Powerlifting & Raw Strength',
      category: 'Performance',
      description: 'Master the Big 3 (Squat, Bench, Deadlift) using competition-grade calibrated plates and power racks.',
      intensity: 'Extreme',
      duration: '75 - 90 Mins',
      target: 'Absolute Neuromuscular Force',
    },
    {
      id: 'fatloss',
      title: 'HIIT & Fat Annihilation',
      category: 'Conditioning',
      description: 'High-intensity intervals pairing assault bikes, kettlebells, and battle ropes to spike metabolic rate.',
      intensity: 'High',
      duration: '45 Mins',
      target: 'Cardiovascular Endurance & Fat Loss',
    },
    {
      id: 'transformation',
      title: '12-Week Body Recomposition',
      category: 'Personal Coaching',
      description: 'Dedicated 1-on-1 coaching combining progressive training, meal planning, and weekly accountability checks.',
      intensity: 'High',
      duration: 'Customized',
      target: 'Complete Lifestyle Transformation',
    },
  ],
  amenities: [
    {
      name: 'Olympic Lifting Platforms',
      description: 'Deadlift platforms with bumper plates, competition barbells, and chalk stations.',
      icon: 'platform',
    },
    {
      name: 'Biomechanical Iso-Lateral Machines',
      description: 'Imported convergent and divergent pin-selected and plate-loaded resistance machines.',
      icon: 'machine',
    },
    {
      name: 'High-Intensity Cardio Zone',
      description: 'Commercial treadmills, curved runners, rowing machines, and air bikes.',
      icon: 'cardio',
    },
    {
      name: 'Steam & Recovery Showers',
      description: 'Hygienic, temperature-controlled shower suites and post-workout steam therapy.',
      icon: 'steam',
    },
    {
      name: 'Certified Nutrition Bar',
      description: 'On-demand pre-workout hydration, BCAAs, whey isolate shakes, and healthy protein snacks.',
      icon: 'nutrition',
    },
    {
      name: 'Secure Lockers & Changing Lounges',
      description: 'Keypad-secured storage, clean grooming areas, and high-speed Wi-Fi.',
      icon: 'locker',
    },
  ],
  coaches: [
    {
      name: 'Subrat Mohanty',
      role: 'Head Strength & Conditioning Coach',
      specialization: 'Powerlifting & Biomechanics',
      experience: '12+ Years',
      certification: 'CSCS, K11 Certified Master Trainer',
    },
    {
      name: 'Priyanka Das',
      role: 'Senior Transformation Specialist',
      specialization: 'Female Hypertrophy & Fat Loss',
      experience: '8+ Years',
      certification: 'ACE Certified Personal Trainer, PN1 Nutrition',
    },
    {
      name: 'Rakesh Pattnaik',
      role: 'Athletic Performance & Rehab Coach',
      specialization: 'Mobility, Functional Strength & Injury Prevention',
      experience: '9+ Years',
      certification: 'ISSA Master Trainer, Certified Strength Coach',
    },
  ],
  testimonials: [
    {
      name: 'Ayush Ray',
      role: 'Competitive Powerlifter & Member since 2022',
      quote:
        'Utkal Fitness Club is hands-down the best lifting environment in Bhubaneswar. Proper knurled bars, calibrated plates, and coaches who know human kinesiology inside out.',
      rating: 5,
    },
    {
      name: 'Dr. Smruti Samantaray',
      role: 'Physician & Fitness Enthusiast',
      quote:
        'The hygiene standards and equipment maintenance are world-class. It’s located right on Sachivalaya Marg in Acharya Vihar, making it super accessible before work.',
      rating: 5,
    },
    {
      name: 'Sourav Mishra',
      role: 'College Student (Utkal University)',
      quote:
        'The student plan at ₹2,000/mo is unbeatable for the quality you get. The environment pushes you to break PRs every single week.',
      rating: 5,
    },
  ],
};
