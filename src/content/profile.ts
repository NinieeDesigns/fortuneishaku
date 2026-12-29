export interface RecordEntry {
  year: string;
  organization: string;
  role: string;
  note: string;
}

export interface FutureSlot {
  title: string;
  description: string;
}

export const profileContent = {
  declaration:
    'I am a 22-year-old Computer Engineering student, builder, and Managing Director based in Uyo, Akwa Ibom State.',
  introParagraphs: [
    'I was born in Akwa Ibom State to a mother from Akwa Ibom and a father from Gombe. Ibibio is the one Nigerian language I speak, and Uyo is home base by deliberate choice.',
    'Right now I live two full-time tracks side by side. I am in my final year studying Computer Engineering at the University of Uyo, graduating in 2027 and tracking toward a First Class. At the same time, I lead Applift Labs as founder and Managing Director, delivering software services, research, and original products for government parastatals, individuals, and big businesses.',
    'What genuinely pulls me forward is building businesses that respect how markets actually behave. Lagos gets the noise and the panels. Uyo lets us reach institutions and customers that the Lagos hype has not touched yet, with clearer focus and closer feedback loops.',
    'I care deeply about faith, pay close attention to politics and African markets, and write when I think hard enough about something to put it on paper. I do not split those parts into separate personas. This site is simply the window into how I think across all of them.',
  ],
  records: [
    {
      year: '2026',
      organization: 'ICCOMTECH',
      role: 'Contributor and Award of Recognition',
      note: 'Community contribution and formal recognition for technical and organizing support.',
    },
    {
      year: '2026',
      organization: 'SciBiz',
      role: '2nd Best Presenter',
      note: 'Recognized for clarity, commercial thinking, and research presentation.',
    },
    {
      year: '2025',
      organization: 'TEDxIBB Avenue',
      role: 'Tech, Organizing Committee',
      note: 'Owned technical readiness and production coordination for the event team.',
    },
    {
      year: '2024–2025',
      organization: 'Postman',
      role: 'Student Contributor',
      note: 'Helped students build stronger API literacy and practical engineering habits.',
    },
    {
      year: 'Ongoing',
      organization: 'Youth Fellowship',
      role: 'Programs Director',
      note: 'Planning gatherings, structure, and formation alongside my work and studies.',
    },
  ] satisfies RecordEntry[],
  // Extensible slots documented in README.md so Fortune can add talks, press, or reading lists later.
  growingNote:
    'This site is intentionally unfinished. As essays, talks, research notes, and ventures take shape, they will land here without forcing a redesign.',
} as const;
