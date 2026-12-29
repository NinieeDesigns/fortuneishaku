export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export interface ExternalLink {
  label: string;
  href: string;
  handle: string;
}

export const siteConfig = {
  fullName: 'Fortune Yusuf Ishaku',
  shortName: 'Fortune Ishaku',
  domain: 'https://fortuneishaku.com',
  host: 'fortuneishaku.com',
  email: 'hello@fortuneishaku.com',
  location: 'Uyo, Akwa Ibom, Nigeria',
  coordinates: '5.0377° N, 7.9128° E',
  timeZone: 'Africa/Lagos',
  tagline:
    'Writing, active ventures, and clear-eyed notes on building technology from Uyo.',
  description:
    'The personal site of Fortune Yusuf Ishaku: essays on markets, infrastructure, faith, and product building, alongside active ventures including Applift Labs, Pouch, Power Renting, and Modools.',
  rssPath: '/rss.xml',
  nav: [
    {
      label: 'Writing',
      href: '/writing',
      description: 'Essays on markets, infrastructure, faith, and product',
    },
    {
      label: 'Projects',
      href: '/projects',
      description: 'Active ventures and what stands behind them right now',
    },
    {
      label: 'About',
      href: '/about',
      description: 'Background, conviction, community work, and recognition',
    },
    {
      label: 'Now',
      href: '/now',
      description: 'Current focus, studies, reading, and open questions',
    },
  ] satisfies NavItem[],
  // Update these placeholder handles whenever Fortune confirms final social URLs.
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/fortuneishaku',
      handle: '@fortuneishaku',
    },
    {
      label: 'X',
      href: 'https://x.com/fortuneishaku',
      handle: '@fortuneishaku',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/fortuneishaku',
      handle: 'in/fortuneishaku',
    },
    {
      label: 'Email',
      href: 'mailto:hello@fortuneishaku.com',
      handle: 'hello@fortuneishaku.com',
    },
  ] satisfies ExternalLink[],
} as const;
