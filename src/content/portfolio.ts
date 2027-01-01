export type PlateArtId =
  | 'uyo'
  | 'applift'
  | 'writing'
  | 'pouch'
  | 'power'
  | 'modools'
  | 'community'
  | 'motion';

export interface ManifestoLine {
  text: string;
  emphasis: 'primary' | 'muted';
}

export interface ProjectItem {
  id: string;
  artId: PlateArtId;
  title: string;
  category: string;
  year: string;
  status: string;
  layout: 'small' | 'large' | 'wide';
  summary: string;
  scope: string;
  outcome: string;
  placeholder?: boolean;
}

export interface ExperienceItem {
  id: string;
  artId: PlateArtId;
  period: string;
  organization: string;
  role: string;
  kind: string;
  detail: string;
  placeholder?: boolean;
}

export const portfolio = {
  name: 'Fortune Yusuf Ishaku',
  firstName: 'Fortune',
  lastName: 'Ishaku',
  tagline: 'Founder, Applift Labs — Computer Engineering, UNIUYO',
  heroStatement:
    'Building businesses and software systems from Uyo, reaching markets that the Lagos hype hasn’t got to yet.',
  location: 'Uyo, Akwa Ibom, Nigeria',
  shortLocation: 'Uyo, NG',
  coordinates: '5.0377° N, 7.9128° E',
  timeZone: 'Africa/Lagos',
  email: 'hello@fortuneishaku.com',
  domain: 'https://fortuneishaku.com',
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/fortuneishaku' },
    { label: 'X', href: 'https://x.com/fortuneishaku' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fortuneishaku' },
  ],

  // 5-line manifesto rendered on the Matter.js physics canvas (Reference 2)
  manifestoLines: [
    { text: 'BUILDING', emphasis: 'primary' },
    { text: 'FROM UYO', emphasis: 'muted' },
    { text: 'TO REACH MARKETS', emphasis: 'muted' },
    { text: 'THE LAGOS HYPE', emphasis: 'primary' },
    { text: 'HASN’T TOUCHED.', emphasis: 'primary' },
  ] satisfies ManifestoLine[],

  // Exact About copy provided by Fortune
  aboutHeadlineParts: [
    { text: 'A final-year Computer Engineering student and ', italic: false },
    { text: 'venture builder', italic: true },
    { text: ' turning overlooked regional demand into ', italic: false },
    { text: 'durable businesses.', italic: true },
  ],
  aboutParagraphs: [
    'I’m Fortune Yusuf Ishaku, 22, based in Uyo, and a final-year Computer Engineering student at the University of Uyo. What I truly love is building businesses.',
    'I’m the founder and Managing Director of Applift Labs, a technology consultancy and venture builder that does software services, research, and product development. My business experience includes working with government parastatals, individuals, and big businesses.',
    'Building from Uyo was a strategic choice, to reach markets that the Lagos hype hasn’t got to yet.',
    'In the community, I’ve contributed through Postman as a student (2024 to 2025), TEDxIBB Avenue (2025), where I handled tech on the organizing committee, and ICCOMTECH (2026). I also serve as Programs Director of my Youth Fellowship. In 2026, I received 2nd Best Presenter at SciBiz and an Award of Recognition from ICCOMTECH.',
  ],

  // Pinned 2.5D featured venture showcase (Reference 1)
  featuredVenture: {
    name: 'Applift Labs',
    role: 'Founder & Managing Director',
    summary:
      'A Uyo-based technology consultancy and venture builder delivering software services, market research, and original product development.',
    pillars: ['Software Services', 'Market Research', 'Product Development'],
    clients: 'Government parastatals, individuals & big businesses',
    status: 'Operating full-time in Uyo',
  },

  // Swappable project entries (mix of Fortune's active builds + clearly marked dummy slots)
  projects: [
    {
      id: 'pouch',
      artId: 'pouch',
      title: 'Pouch',
      category: 'Identity Infrastructure',
      year: '2026',
      status: 'Active build',
      layout: 'small',
      summary: 'Portable verified identity for Nigeria.',
      scope: 'Product architecture, verification flows, mobile web',
      outcome:
        'Designed so citizens verify once and carry trusted proof across institutions without repeating manual checks.',
    },
    {
      id: 'power-renting',
      artId: 'power',
      title: 'Power Renting',
      category: 'Energy Infrastructure',
      year: '2026',
      status: 'Active build',
      layout: 'large',
      summary: 'Power-as-a-Service for Nigerian businesses.',
      scope: 'Venture design, unit economics, deployment operations',
      outcome:
        'Turns electricity uptime into a predictable operating expense instead of a heavy upfront hardware trap.',
    },
    {
      id: 'modools',
      artId: 'modools',
      title: 'Modools',
      category: 'University Systems',
      year: '2025',
      status: 'Active build',
      layout: 'wide',
      summary: 'Digitized lab manuals for Nigerian universities.',
      scope: 'Campus research, mobile-first coursework UX, engineering',
      outcome:
        'Born from Computer Engineering practicals at UNIUYO to replace fragmented paper lab workflows.',
    },
    {
      id: 'civicops',
      artId: 'applift',
      title: 'CivicOps Registry',
      category: 'Public Sector Software',
      year: '2025',
      status: 'Placeholder case',
      layout: 'large',
      summary:
        'Dummy placeholder for an Applift Labs government parastatal portal—swap with a real case study anytime.',
      scope: 'Internal workflow digitization, audit trails, low-bandwidth UI',
      outcome:
        'Sample slot ready for your client screenshots, metrics, and live URL.',
      placeholder: true,
    },
    {
      id: 'motion-capital',
      artId: 'motion',
      title: 'Motion Capital',
      category: 'Directional Fund',
      year: '2027',
      status: 'Forming quietly',
      layout: 'small',
      summary:
        'Early-stage directional fund held quietly in the background while operating proof compounds.',
      scope: 'Long-term thesis, regional founder backing',
      outcome: 'Quiet placeholder for future thesis notes and portfolio updates.',
    },
  ] satisfies ProjectItem[],

  // Interactive Experience, Community & Recognition rows (Light band — Reference 2 hover preview)
  experience: [
    {
      id: 'exp-applift',
      artId: 'applift',
      period: 'Present',
      organization: 'Applift Labs',
      role: 'Founder & Managing Director',
      kind: 'Venture Builder',
      detail:
        'Leading software services, market research, and product development out of Uyo for government parastatals, individuals, and big businesses.',
    },
    {
      id: 'exp-uniuyo',
      artId: 'modools',
      period: 'Graduating 2027',
      organization: 'University of Uyo',
      role: 'B.Eng Computer Engineering',
      kind: 'Education',
      detail:
        'Final-year Computer Engineering student running Applift Labs full-time alongside university coursework.',
    },
    {
      id: 'exp-iccomtech',
      artId: 'community',
      period: '2026',
      organization: 'ICCOMTECH',
      role: 'Contributor & Award of Recognition',
      kind: 'Recognition',
      detail:
        'Contributed to the 2026 program and received an Award of Recognition.',
    },
    {
      id: 'exp-scibiz',
      artId: 'writing',
      period: '2026',
      organization: 'SciBiz',
      role: '2nd Best Presenter',
      kind: 'Award',
      detail:
        'Awarded 2nd Best Presenter in 2026 for clarity, research depth, and commercial framing.',
    },
    {
      id: 'exp-tedx',
      artId: 'power',
      period: '2025',
      organization: 'TEDxIBB Avenue',
      role: 'Tech, Organizing Committee',
      kind: 'Community',
      detail:
        'Handled technical execution and infrastructure on the 2025 organizing committee.',
    },
    {
      id: 'exp-postman',
      artId: 'pouch',
      period: '2024–2025',
      organization: 'Postman',
      role: 'Student Contributor',
      kind: 'Community',
      detail:
        'Contributed as a student advocate helping peers strengthen API and software engineering fluency.',
    },
    {
      id: 'exp-fellowship',
      artId: 'uyo',
      period: 'Ongoing',
      organization: 'Youth Fellowship',
      role: 'Programs Director',
      kind: 'Leadership',
      detail:
        'Directing programming, community rhythm, and event execution alongside engineering and venture work.',
    },
    {
      id: 'exp-placeholder',
      artId: 'motion',
      period: 'Upcoming',
      organization: 'Advisory & Speaking',
      role: 'Open placeholder slot',
      kind: 'Extensible',
      detail:
        'Placeholder row ready to swap for upcoming advisory roles, speaking appearances, or publications.',
      placeholder: true,
    },
  ] satisfies ExperienceItem[],
} as const;
