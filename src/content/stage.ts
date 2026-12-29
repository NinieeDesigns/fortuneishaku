export type PlateArtId =
  | 'uyo'
  | 'applift'
  | 'writing'
  | 'pouch'
  | 'power'
  | 'modools'
  | 'community'
  | 'motion';

export interface StagePlate {
  id: string;
  artId: PlateArtId;
  title: string;
  tag: string;
  status: string;
  line: string;
  fact: string;
  href: string;
  ctaLabel: string;
}

// Add entries here to extend the Home spatial stage, top tick ruler, and odometer automatically.
export const stagePlates: StagePlate[] = [
  {
    id: 'uyo',
    artId: 'uyo',
    title: 'Uyo',
    tag: 'Origin',
    status: 'Akwa Ibom & Gombe',
    line: '22. Born in Akwa Ibom to an Akwa Ibom mother and Gombe father. Based in Uyo, speaking Ibibio, reaching markets Lagos hype has not touched.',
    fact: '5.0377° N, 7.9128° E',
    href: '/about',
    ctaLabel: 'Open About',
  },
  {
    id: 'applift-labs',
    artId: 'applift',
    title: 'Applift Labs',
    tag: 'Operating',
    status: 'Founder & MD',
    line: 'Technology consultancy and venture builder in Uyo: software services, research, and products for government parastatals, individuals, and big businesses.',
    fact: 'Active consultancy',
    href: '/projects#applift-labs',
    ctaLabel: 'Open Applift Labs',
  },
  {
    id: 'writing',
    artId: 'writing',
    title: 'Writing',
    tag: 'Essays',
    status: 'RSS live',
    line: 'Direct notes on Uyo economics, Nigerian power infrastructure, faith, and portable identity.',
    fact: '4 published essays',
    href: '/writing',
    ctaLabel: 'Open Writing',
  },
  {
    id: 'pouch',
    artId: 'pouch',
    title: 'Pouch',
    tag: 'Active build',
    status: 'Identity',
    line: 'Portable verified identity for Nigeria.',
    fact: 'Verify once',
    href: '/projects#pouch',
    ctaLabel: 'Open Pouch',
  },
  {
    id: 'power-renting',
    artId: 'power',
    title: 'Power Renting',
    tag: 'Active build',
    status: 'Energy',
    line: 'Power-as-a-Service for Nigerian businesses.',
    fact: 'Uptime as opex',
    href: '/projects#power-renting',
    ctaLabel: 'Open Power Renting',
  },
  {
    id: 'modools',
    artId: 'modools',
    title: 'Modools',
    tag: 'Active build',
    status: 'Universities',
    line: 'Digitized lab manuals for Nigerian universities.',
    fact: 'Built from UNIUYO',
    href: '/projects#modools',
    ctaLabel: 'Open Modools',
  },
  {
    id: 'community',
    artId: 'community',
    title: 'Community',
    tag: '2024–2026',
    status: 'UNIUYO ’27',
    line: 'Postman (2024–2025), TEDxIBB Avenue tech team (2025), SciBiz 2nd Best Presenter (2026), ICCOMTECH Award of Recognition (2026), Youth Fellowship Programs Director.',
    fact: 'Computer Engineering',
    href: '/about#records',
    ctaLabel: 'View record',
  },
];
