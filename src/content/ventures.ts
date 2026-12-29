import type { PlateArtId } from './stage';

export interface Venture {
  slug: string;
  artId: PlateArtId;
  name: string;
  category: string;
  status: 'Operating' | 'Active build' | 'Forming';
  role: string;
  summary: string;
  whatItIs: string;
  whyImBuildingIt: string;
  whereItStands: string;
  featured?: boolean;
  quiet?: boolean;
}

// Add new ventures here to surface them across /projects, Index, and Quick Jump.
export const ventures: Venture[] = [
  {
    slug: 'applift-labs',
    artId: 'applift',
    name: 'Applift Labs',
    category: 'Technology consultancy and venture builder',
    status: 'Operating',
    role: 'Founder and Managing Director',
    summary:
      'Software services, research, and product development out of Uyo for government parastatals, individuals, and big businesses.',
    whatItIs:
      'The operating engine behind everything else I build. We partner with public institutions, established companies, and founders to research bottlenecks, build software, and incubate original products.',
    whyImBuildingIt:
      'Serious technical teams skip markets outside Lagos. Running a consultancy keeps us next to real paying demand and funds long-term ventures.',
    whereItStands:
      'Operating full-time from Uyo across government parastatals, major businesses, and individual commissions.',
    featured: true,
  },
  {
    slug: 'pouch',
    artId: 'pouch',
    name: 'Pouch',
    category: 'Identity infrastructure',
    status: 'Active build',
    role: 'Product and strategy',
    summary: 'Portable verified identity for Nigeria.',
    whatItIs:
      'Verify once and carry trusted proof across institutions instead of repeating manual verification at every counter.',
    whyImBuildingIt:
      'Repeated verification is a hidden tax on credit, onboarding, and everyday trust.',
    whereItStands:
      'Active build and validation around minimal verification flows institutions will actually adopt.',
  },
  {
    slug: 'power-renting',
    artId: 'power',
    name: 'Power Renting',
    category: 'Energy infrastructure',
    status: 'Active build',
    role: 'Venture architecture',
    summary: 'Power-as-a-Service for Nigerian businesses.',
    whatItIs:
      'Turns electricity uptime into a predictable operating expense instead of a heavy upfront hardware trap.',
    whyImBuildingIt:
      'Shops and teams stall when they have to become their own tiny utility companies before serving customers.',
    whereItStands:
      'Refining unit economics, deployment design, and early commercial pilots around predictable business clusters.',
  },
  {
    slug: 'modools',
    artId: 'modools',
    name: 'Modools',
    category: 'Higher education tools',
    status: 'Active build',
    role: 'Founder',
    summary: 'Digitized lab manuals for Nigerian universities.',
    whatItIs:
      'Structured mobile-first lab manuals built for how Nigerian university departments run practicals and submissions.',
    whyImBuildingIt:
      'Living inside paper lab workflows as a Computer Engineering student at UNIUYO makes the friction obvious every semester.',
    whereItStands:
      'Iterating from direct campus use ahead of broader departmental rollout.',
  },
  {
    slug: 'motion-capital',
    artId: 'motion',
    name: 'Motion Capital',
    category: 'Directional fund',
    status: 'Forming',
    role: 'Long-term thesis',
    summary: 'Early-stage directional fund held quietly behind operating proof.',
    whatItIs:
      'A future investment vehicle backing grounded builders solving tangible African market constraints.',
    whyImBuildingIt:
      'Capital carries weight only when paired with real operating history in hard markets.',
    whereItStands:
      'Early and directional. Not raising loudly.',
    quiet: true,
  },
];

export const leadVenture = ventures.find((v) => v.featured);
export const secondaryActiveVentures = ventures.filter(
  (v) => !v.featured && !v.quiet
);
export const quietVenture = ventures.find((v) => v.quiet);
