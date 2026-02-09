// Brand Colors
export const COLORS = {
  primary: '#003E7E',
  primaryDark: '#002952',
  primaryLight: '#0054A6',
  accentRed: '#DC143C',
  accentTeal: '#008B8B',
  success: '#10B981',
  white: '#FFFFFF',
  grayDark: '#333333',
  grayLight: '#F5F5F5',
} as const;

// School Information
export const SCHOOL_INFO = {
  name: 'Pearl Matriculation Higher Secondary School',
  tagline: 'Study-Serve-Shine',
  established: 2004,
  students: '500+',
  campusSize: '25 acres',
  passRate: '100%',
  yearsOfExcellence: '22+',
  location: 'Therekalputhoor, Tamil Nadu',
  email: 'info@pearlmatricschool.com',
  phone: {
    admissions: '+91-9489601444',
    office: '+91-9489694441',
    accounts: '+91-9489694442',
  },
  address: 'Theroor Rd, Therekalputhoor, Tamil Nadu 629901',
  coordinates: {
    lat: 8.1833,
    lng: 77.5500,
  },
} as const;

// Navigation Items with Dropdown Support
export type NavItem = {
  label: string;
  href: string;
  subItems?: { label: string; href: string; description?: string }[];
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about',
    subItems: [
      { label: 'Overview', href: '/about', description: 'Our story and legacy' },
      { label: 'History', href: '/about/history', description: 'Journey since 2004' },
      { label: 'Mission & Vision', href: '/about/mission', description: 'Our guiding principles' },
      { label: 'Leadership', href: '/about/leadership', description: 'Meet our leaders' },
      { label: 'Faculty', href: '/about/faculty', description: 'Our expert educators' },
    ],
  },
  {
    label: 'Academics',
    href: '/academics',
    subItems: [
      { label: 'Overview', href: '/academics', description: 'Academic philosophy' },
      { label: 'Pre-Primary', href: '/academics/pre-primary', description: 'Pre-KG & KG (Ages 3-5)' },
      { label: 'Primary', href: '/academics/primary', description: 'Grades I-V (Ages 6-10)' },
      { label: 'Middle School', href: '/academics/middle', description: 'Grades VI-VIII (Ages 11-13)' },
      { label: 'Secondary', href: '/academics/secondary', description: 'Grades IX-X (Ages 14-15)' },
      { label: 'Higher Secondary', href: '/academics/higher-secondary', description: 'Grades XI-XII (Ages 16-17)' },
    ],
  },
  {
    label: 'Infrastructure',
    href: '/infrastructure',
    subItems: [
      { label: 'Campus & Facilities', href: '/infrastructure', description: '25-acre green campus' },
      { label: 'Safety & Security', href: '/infrastructure/safety', description: 'CCTV, security measures' },
      { label: 'Transport', href: '/infrastructure/transport', description: 'GPS-enabled buses' },
    ],
  },
  {
    label: 'Admissions',
    href: '/admissions',
    subItems: [
      { label: 'Overview', href: '/admissions', description: 'Why choose Pearl' },
      { label: 'Admission Process', href: '/admissions/process', description: 'Step-by-step guide' },
      { label: 'Fee Structure', href: '/admissions/fees', description: 'Fees & payment options' },
      { label: 'Apply Online', href: '/admissions/apply', description: 'Start your application' },
    ],
  },
  {
    label: 'Achievements',
    href: '/achievements',
    subItems: [
      { label: 'Academic Results', href: '/achievements', description: '100% pass rate' },
      { label: 'Sports', href: '/achievements/sports', description: 'Sports championships' },
      { label: 'Cultural', href: '/achievements/cultural', description: 'Arts & cultural wins' },
      { label: 'Alumni', href: '/achievements/alumni', description: 'Success stories' },
    ],
  },
  { label: 'Gallery', href: '/gallery' },
  {
    label: 'Contact',
    href: '/contact',
    subItems: [
      { label: 'Contact Us', href: '/contact', description: 'Phone, email & form' },
      { label: 'Visit Campus', href: '/contact/visit', description: 'Directions & tours' },
    ],
  },
];

// Mobile Bottom Navigation (5 items only)
export const MOBILE_NAV_ITEMS = [
  { label: 'Home', href: '/', icon: 'home' },
  { label: 'About', href: '/about', icon: 'info' },
  { label: 'Academics', href: '/academics', icon: 'book' },
  { label: 'Admissions', href: '/admissions', icon: 'form' },
  { label: 'Contact', href: '/contact', icon: 'phone' },
] as const;

// Trust Badges
export const TRUST_BADGES = [
  { label: '100% Pass Rate', value: '22+ Years' },
  { label: 'Students', value: '500+' },
  { label: 'Campus', value: '25 Acres' },
  { label: 'Faculty', value: '50+' },
] as const;

// Academic Year
export const ACADEMIC_YEAR = '2026-2027' as const;

// Extend SCHOOL_INFO to include academicYear
export const SCHOOL_INFO_EXTENDED = {
  ...SCHOOL_INFO,
  academicYear: ACADEMIC_YEAR,
} as const;
