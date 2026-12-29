export interface Venture {
  slug: string;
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
  location?: string;
}

export const ventures: Venture[] = [
  {
    slug: 'applift-labs',
    name: 'Applift Labs',
    category: 'Technology consultancy and venture builder',
    status: 'Operating',
    role: 'Founder and Managing Director',
    location: 'Uyo, Akwa Ibom',
    summary:
      'Software services, research, and product development built from Uyo for government parastatals, individuals, and established businesses.',
    whatItIs:
      'Applift Labs is the operating engine behind everything else I build. We partner with public institutions, private companies, and founders to research problems, engineer software, and spin out original products.',
    whyImBuildingIt:
      'Real markets outside Lagos are routinely underserved by serious technical teams. Running a disciplined consultancy keeps us close to paying problems, grounds our research in reality, and funds long-term product bets.',
    whereItStands:
      'Actively operating out of Uyo with client delivery across government parastatals, major businesses, and individual commissions, alongside internal venture incubation.',
    featured: true,
  },
  {
    slug: 'pouch',
    name: 'Pouch',
    category: 'Identity infrastructure',
    status: 'Active build',
    role: 'Product and strategy',
    summary: 'Portable verified identity for Nigeria.',
    whatItIs:
      'A portable identity layer that lets individuals verify once and present reliable proof across institutions without repeating the photocopy-and-waiting loop at every counter.',
    whyImBuildingIt:
      'Broken verification creates a quiet tax on commerce, credit, and everyday dignity. Trust should travel with the person instead of resetting inside every database.',
    whereItStands:
      'In active product development and validation, narrowing the simplest verification flows that ordinary institutions can actually adopt.',
  },
  {
    slug: 'power-renting',
    name: 'Power Renting',
    category: 'Energy infrastructure',
    status: 'Active build',
    role: 'Venture architecture',
    summary: 'Power-as-a-Service for Nigerian businesses.',
    whatItIs:
      'A service model that turns electricity reliability into a predictable operating expense for businesses, replacing heavy upfront hardware spend with dependable access.',
    whyImBuildingIt:
      'Digital ambition stalls when businesses act as their own mini utility companies. Removing upfront energy capital traps lets shops and teams stay open and focus on their actual trade.',
    whereItStands:
      'Refining unit economics, deployment design, and early commercial partnerships around business clusters with clear, measurable load needs.',
  },
  {
    slug: 'modools',
    name: 'Modools',
    category: 'Higher education tools',
    status: 'Active build',
    role: 'Founder',
    summary: 'Digitized lab manuals for Nigerian universities.',
    whatItIs:
      'Structured digital laboratory manuals built for the practical realities of Nigerian university departments, making coursework, submissions, and tracking legible on mobile phones.',
    whyImBuildingIt:
      'Being a Computer Engineering student at UNIUYO means living inside paper-heavy lab workflows every semester. Fixing the tools students touch weekly removes needless friction from technical education.',
    whereItStands:
      'Iterating from direct campus experience ahead of broader departmental rollout.',
  },
  {
    slug: 'motion-capital',
    name: 'Motion Capital',
    category: 'Directional fund',
    status: 'Forming',
    role: 'Long-term thesis',
    summary:
      'An early-stage, directional fund held quietly in the background while the operating track record compounds.',
    whatItIs:
      'A future investment vehicle focused on grounded builders solving tangible African market bottlenecks outside the usual hype corridors.',
    whyImBuildingIt:
      'Capital matters most when paired with operators who have built in hard markets themselves. Earning the right to back others starts with doing the operating work first.',
    whereItStands:
      'Early and directional. Not raising loudly; taking notes, building relationships, and putting operating proof ahead of headlines.',
    quiet: true,
  },
];

export const activeVentures = ventures.filter((v) => !v.quiet);
export const leadVenture = ventures.find((v) => v.featured);
export const secondaryActiveVentures = ventures.filter(
  (v) => !v.featured && !v.quiet
);
export const quietVenture = ventures.find((v) => v.quiet);
