export interface NowGroup {
  heading: string;
  items: string[];
}

export const nowContent = {
  updated: 'December 2026',
  location: 'Uyo, Akwa Ibom State',
  intro:
    'A short, honest snapshot of what has my attention right now. Updated whenever the priorities actually shift.',
  groups: [
    {
      heading: 'Building',
      items: [
        'Running day-to-day delivery, research, and product work at Applift Labs across government parastatals, private businesses, and individual commissions.',
        'Advancing active product threads across Pouch (portable verified identity), Power Renting (Power-as-a-Service), and Modools (digitized university lab manuals).',
        'Quietly shaping the thesis behind Motion Capital without letting fund talk outrun operating proof.',
      ],
    },
    {
      heading: 'Studying',
      items: [
        'Completing my final year in Computer Engineering at the University of Uyo, graduating in 2027 and tracking toward a First Class.',
        'Turning campus technical realities into durable product observations instead of separating school from business.',
      ],
    },
    {
      heading: 'Community',
      items: [
        'Serving as Programs Director for my Youth Fellowship.',
        'Reflecting on a full stretch of ecosystem work across Postman, TEDxIBB Avenue, SciBiz, and ICCOMTECH.',
      ],
    },
    {
      heading: 'Open questions',
      items: [
        'How do small Nigerian businesses shift from owning fragile power hardware to buying predictable uptime?',
        'What does trustworthy digital identity look like when citizens have every reason to be skeptical of weak institutions?',
        'How far can a serious venture builder compound from Uyo before geography stops entering the conversation altogether?',
      ],
    },
  ] satisfies NowGroup[],
} as const;
