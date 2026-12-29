export interface HighlightSegment {
  type: 'text' | 'highlight';
  content: string;
  id?: string;
  plateId?: string;
  meta?: string;
  note?: string;
  href?: string;
  linkLabel?: string;
}

export type EssayBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'highlight'; segments: HighlightSegment[]; defaultId?: string };

export type EssayTopic = 'Markets' | 'Infrastructure' | 'Faith' | 'Product';

export interface Essay {
  slug: string;
  title: string;
  date: string;
  displayDate: string;
  topic: EssayTopic;
  readingTime: string;
  summary: string;
  featured: boolean;
  blocks: EssayBlock[];
}

export const essayTopics: Array<'All' | EssayTopic> = [
  'All',
  'Markets',
  'Infrastructure',
  'Faith',
  'Product',
];

export const essays: Essay[] = [
  {
    slug: 'building-from-uyo',
    title: 'Why I’m building from Uyo instead of chasing Lagos',
    date: '2026-12-18',
    displayDate: '18 Dec 2026',
    topic: 'Markets',
    readingTime: '5 min read',
    summary:
      'Staying outside the Lagos noise floor is a deliberate distribution bet. Most real institutions still need reliable software partners close enough to listen.',
    featured: true,
    blocks: [
      {
        type: 'paragraph',
        text: 'Every ambitious student in Nigeria hears some version of the same script. Finish school, pack a bag, move to Lagos, sit near the right coffee shops, and wait to be noticed by people who mostly build for each other.',
      },
      {
        type: 'paragraph',
        text: 'I chose to stay in Uyo. Not because Lagos lacks energy, and not as a defensive excuse. Building here is a clear commercial decision. Away from the hype cycle, rent stays sane, attention stays intact, and actual demand is much easier to hear.',
      },
      {
        type: 'highlight',
        defaultId: 'uyo-thesis',
        segments: [
          { type: 'text', content: 'At ' },
          {
            type: 'highlight',
            id: 'uyo-thesis',
            content: 'Applift Labs',
            meta: 'Uyo, Akwa Ibom',
            note: 'Our technology consultancy and venture builder works directly with government parastatals, individuals, and major businesses that rarely get serious product attention from Lagos.',
            href: '/projects#applift-labs',
            linkLabel: 'Inspect Applift Labs',
          },
          {
            type: 'text',
            content:
              ', we work with government parastatals, individuals, and established businesses that the capital’s startup circuit routinely skips over. ',
          },
          {
            type: 'highlight',
            id: 'trust-advantage',
            content: 'Proximity compounds trust',
            meta: 'Distribution note',
            note: 'When a director or business owner can sit across a table from the team building their system, sales cycles shrink and feedback stops sounding abstract.',
          },
          { type: 'text', content: ' in ways cold pitch decks never will.' },
        ],
      },
      {
        type: 'heading',
        text: 'Overlooked markets still pay real bills',
      },
      {
        type: 'paragraph',
        text: 'A surprising number of software builders mistake visibility on X for product-market fit. You can earn hundreds of reposts for a sleek consumer demo while never solving a single operational bottleneck for a mid-sized company outside Victoria Island or Lekki.',
      },
      {
        type: 'paragraph',
        text: 'In Akwa Ibom and neighboring states, institutions still run core workflows on paper ledgers, scattered spreadsheets, and brittle vendor installations. They do not need clever pitch language. They need software that opens fast on ordinary phones, survives inconsistent connectivity, and keeps working a year after launch.',
      },
      {
        type: 'quote',
        text: 'Distance from the hype is an advantage only when you trade applause for output.',
      },
      {
        type: 'heading',
        text: 'One base, wider reach',
      },
      {
        type: 'paragraph',
        text: 'I grew up here, I speak Ibibio, and I am finishing my Computer Engineering degree at the University of Uyo in 2027. Knowing a place in your bones changes what you notice. You see why university students struggle with paper lab manuals, why merchants ration fuel budgets down to the hour, and why identity verification breaks at every counter.',
      },
      {
        type: 'paragraph',
        text: 'Uyo is where we operate, sharpen our engineering habits, and keep our feet on the ground. It is not a ceiling. Starting from a market nobody is fighting over lets you build durable economics before anyone asks where your office is located.',
      },
    ],
  },
  {
    slug: 'power-is-the-first-product',
    title: 'Before software scales here, power has to work',
    date: '2026-11-29',
    displayDate: '29 Nov 2026',
    topic: 'Infrastructure',
    readingTime: '4 min read',
    summary:
      'Digital products sit on top of physical reliability. Running businesses in Nigeria taught me that electricity is not background context; it is the first product layer.',
    featured: true,
    blocks: [
      {
        type: 'paragraph',
        text: 'You can design the cleanest checkout flow in West Africa and still lose a sale because the shop owner turned off the router to stretch diesel until evening.',
      },
      {
        type: 'paragraph',
        text: 'As engineers, we like problems that live strictly inside a browser or an API. Code feels controllable. Physical infrastructure is messy, capital-heavy, and full of operational friction. Yet if you spend real time watching Nigerian businesses run, energy keeps showing up at the root of almost every failure.',
      },
      {
        type: 'highlight',
        defaultId: 'power-renting',
        segments: [
          {
            type: 'text',
            content: 'That observation is why we started exploring ',
          },
          {
            type: 'highlight',
            id: 'power-renting',
            content: 'Power Renting',
            meta: 'Active build',
            note: 'Power-as-a-Service built around predictable operating costs for Nigerian businesses instead of heavy upfront hardware purchases.',
            href: '/projects#power-renting',
            linkLabel: 'See Power Renting status',
          },
          {
            type: 'text',
            content:
              ': treating reliable electricity as a service a business can budget for, rather than a permanent capital crisis every small founder has to solve alone.',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Capital traps kill momentum early',
      },
      {
        type: 'paragraph',
        text: 'When a pharmacy, studio, or neighborhood office opens its doors, a huge slice of startup cash vanishes immediately into inverters, batteries, wiring, and backup generators. Before serving a single customer, the business has already become its own tiny utility company.',
      },
      {
        type: 'paragraph',
        text: 'Turning uptime into an operating line item shifts that burden. The business buys predictable hours of power aligned with revenue, while specialists handle maintenance, replacement cycles, and load discipline.',
      },
      {
        type: 'quote',
        text: 'Software multiplies whatever works underneath it. Zero multiplied by great UX is still zero.',
      },
      {
        type: 'paragraph',
        text: 'Building around infrastructure takes more patience than shipping a pure SaaS app. That is fine. Hard problems filter out tourists quickly, and the companies that solve unglamorous constraints earn lasting trust.',
      },
    ],
  },
  {
    slug: 'faith-systems-and-ambition',
    title: 'Faith and engineering belong in the same room',
    date: '2026-10-14',
    displayDate: '14 Oct 2026',
    topic: 'Faith',
    readingTime: '4 min read',
    summary:
      'I do not keep Sunday conviction in one folder and weekday venture building in another. Both teach discipline, honesty about limits, and long-term stewardship.',
    featured: false,
    blocks: [
      {
        type: 'paragraph',
        text: 'People often treat faith and serious technical ambition like two rooms with a locked door between them. On one side sits careful systems thinking, market numbers, and execution. On the other sits belief, community service, and moral responsibility.',
      },
      {
        type: 'paragraph',
        text: 'I have never experienced them that way. Serving as Programs Director in my Youth Fellowship while running a software business and finishing an engineering degree does not pull me in opposite directions. It keeps me honest.',
      },
      {
        type: 'highlight',
        defaultId: 'stewardship',
        segments: [
          { type: 'text', content: 'Serious conviction asks the same question of a sermon and a spreadsheet: ' },
          {
            type: 'highlight',
            id: 'stewardship',
            content: 'does this actually serve people?',
            meta: 'Operating lens',
            note: 'Profit pays for durability, not cynicism. Good systems make people less anxious, less delayed, and better able to build their own lives.',
          },
          {
            type: 'text',
            content:
              ' If the answer is no, polished branding only hides the gap for a few months.',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Against both cynicism and laziness',
      },
      {
        type: 'paragraph',
        text: 'In young builder circles, cynicism sometimes masquerades as intelligence. You act like nothing in Nigeria works and nobody cares. Faith refuses that laziness. It insists people have dignity and deserve institutions built with real care.',
      },
      {
        type: 'paragraph',
        text: 'At the same time, faith is not an excuse for sloppy craft. Showing up late, shipping broken work, or failing to do the math dishonors the very responsibility you claim to carry. Respecting reality is part of integrity.',
      },
      {
        type: 'quote',
        text: 'Ambition without conscience turns brittle. Conviction without competence stays small.',
      },
    ],
  },
  {
    slug: 'portable-trust',
    title: 'Identity shouldn’t reset at every counter',
    date: '2026-09-22',
    displayDate: '22 Sep 2026',
    topic: 'Product',
    readingTime: '4 min read',
    summary:
      'Why Nigerian institutions repeatedly re-verify the same person from scratch, and what a portable trust layer changes for daily life.',
    featured: false,
    blocks: [
      {
        type: 'paragraph',
        text: 'If you live in Nigeria, you already know the ritual. Carry a folder of photocopies, fill out a form that asks for details already stored in three other offices, wait for manual confirmation, and repeat the entire sequence next week at a new counter.',
      },
      {
        type: 'paragraph',
        text: 'That friction looks administrative on the surface. Underneath, it is an economic tax. Every slow verification delays credit, stalls onboarding, and rewards whoever happens to know the right person inside the building.',
      },
      {
        type: 'highlight',
        defaultId: 'pouch-idea',
        segments: [
          { type: 'text', content: 'This is the problem driving ' },
          {
            type: 'highlight',
            id: 'pouch-idea',
            content: 'Pouch',
            meta: 'Active build',
            note: 'Portable verified identity for Nigeria, designed so a citizen verifies once and presents trusted proof wherever access requires it.',
            href: '/projects#pouch',
            linkLabel: 'View Pouch overview',
          },
          {
            type: 'text',
            content:
              ': once identity is verified properly, the citizen should carry that proof cleanly without surrendering control to every new gatekeeper.',
          },
        ],
      },
      {
        type: 'heading',
        text: 'Design for low trust first',
      },
      {
        type: 'paragraph',
        text: 'A portable identity product cannot copy assumptions made for high-trust European bureaucracies. People reasonably worry about how their data moves, who stores it, and what happens when a phone is lost or connectivity drops.',
      },
      {
        type: 'paragraph',
        text: 'Good trust software makes verification narrow, auditable, and legible to ordinary people. Show what is being shared, why it is asked for, and let the proof travel lightly.',
      },
    ],
  },
];

export function getEssayBySlug(slug: string): Essay | undefined {
  return essays.find((essay) => essay.slug === slug);
}

export function getAdjacentEssays(slug: string): {
  previous?: Essay;
  next?: Essay;
} {
  const index = essays.findIndex((essay) => essay.slug === slug);
  if (index === -1) return {};
  return {
    previous: index > 0 ? essays[index - 1] : undefined,
    next: index < essays.length - 1 ? essays[index + 1] : undefined,
  };
}
