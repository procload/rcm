export const chapters = [
  {
    numeral: 'I',
    start: 1,
    place: 'Freelance',
    title: 'Interface design',
    summary:
      'Websites and stores for local businesses like MadTree Brewing. Learning how people experience software, one client at a time.',
  },
  {
    numeral: 'II',
    start: 2,
    place: 'Food52 · Cladwell',
    title: 'Frontend engineering',
    summary:
      'From wireframes to working code at startups, including web and iOS work at Food52 and a UX redesign for Cladwell.',
  },
  {
    numeral: 'III',
    start: 3,
    place: '84.51° · Microsoft',
    title: 'Design systems',
    summary:
      'Component systems and interface architecture at enterprise scale. Coherence became the problem worth solving.',
  },
  {
    numeral: 'IV',
    start: 4,
    place: 'Microsoft',
    title: 'Engineering leadership',
    summary:
      'Leading a team that built and maintained interface components, mentoring engineers, and working with designers and researchers.',
  },
  {
    numeral: 'V',
    start: 5,
    place: '84.51°',
    title: 'AI engineering',
    summary:
      'Enterprise AI raises familiar design questions about how people find and use new capabilities.',
  },
  {
    numeral: 'VI',
    start: 6,
    place: 'Spellbooks',
    title: 'Independent practice',
    summary:
      'Self-directed experiments and products that draw on every earlier chapter.',
  },
] as const;

export const principles = [
  {
    numeral: 'I',
    title: 'Make complexity intelligible.',
    description:
      'Sophisticated technology should become easier to understand and use through thoughtful design.',
  },
  {
    numeral: 'II',
    title: 'Build to understand.',
    description:
      'Working software and prototypes are often the most useful instruments for investigating an idea.',
  },
  {
    numeral: 'III',
    title: 'Think in systems.',
    description:
      'Individual decisions should add up to coherent, understandable, maintainable systems.',
  },
  {
    numeral: 'IV',
    title: 'Prefer usefulness over novelty.',
    description:
      'Reach for a new capability when it helps solve the problem at hand.',
  },
  {
    numeral: 'V',
    title: 'Preserve human agency.',
    description:
      'Technology should extend people’s ability to learn, create, explore, and take part in the world.',
  },
] as const;

export const references = [
  {
    title: 'Bell Telephone Laboratories and the Bell Laboratories Record',
    href: 'https://www.worldradiohistory.com/Bell_Laboratories_Record_Issue_Key.htm',
    description:
      'Research as an institution, patient, published, and aimed at use.',
  },
  {
    title: 'Xerox PARC — the Alto and Smalltalk',
    href: 'https://xeroxalto.computerhistory.org/',
    description: 'Personal computing invented and documented as it went.',
  },
  {
    title: 'Douglas Engelbart, Augmenting Human Intellect (1962)',
    href: 'https://www.dougengelbart.org/content/view/138/',
    description: 'Computing as an extension of what people can think and do.',
  },
  {
    title: 'Alan Kay and Adele Goldberg, Personal Dynamic Media (1977)',
    href: 'https://doi.org/10.1109/C-M.1977.217672',
    description:
      'The computer as a medium for learning, including for children.',
  },
  {
    title: 'Dieter Rams — Braun industrial design',
    href: 'https://www.vitsoe.com/gb/about/good-design',
    description: 'Functional, honest objects that last.',
  },
  {
    title: 'The early independent web',
    description:
      'Personal sites, weblogs, and view-source as ways to learn by reading other people’s work.',
  },
  {
    title: 'Workshops, makers, and craftspeople',
    description: 'Experimentation as part of craft.',
  },
] as const;
