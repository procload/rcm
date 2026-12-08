export const chapters = [
  {
    numeral: 'I',
    start: 1,
    place: 'Freelance',
    title: 'Interface design',
    summary:
      'Websites and online stores for local businesses, including MadTree Brewing here in Cincinnati.',
  },
  {
    numeral: 'II',
    start: 2,
    place: 'Food52 · Cladwell',
    title: 'Frontend engineering',
    summary:
      'Design and code at Food52, including its content management system and its (Not)Recipes iOS app, and a UX redesign for Cladwell.',
  },
  {
    numeral: 'III',
    start: 3,
    place: '84.51° · Microsoft',
    title: 'Design systems',
    summary:
      'Led the design and build of a web component system at 84.51°, then worked on component systems at Microsoft.',
  },
  {
    numeral: 'IV',
    start: 4,
    place: 'Microsoft',
    title: 'Engineering leadership',
    summary:
      'Led the team behind the Fabric UX component system. I still reviewed code and built components.',
  },
  {
    numeral: 'V',
    start: 5,
    place: '84.51°',
    title: 'AI engineering',
    summary:
      'Back at 84.51°, working on enterprise AI. The design questions are familiar: can people find it, understand it, and recover when it fails?',
  },
  {
    numeral: 'VI',
    start: 6,
    place: 'Spellbooks',
    title: 'Independent practice',
    summary:
      'A reading and math app, a household wizard, and the tools behind them.',
  },
] as const;

export const principles = [
  {
    numeral: 'I',
    title: 'Make complexity intelligible.',
    description:
      'If people need a manual to get started, the design isn’t finished.',
  },
  {
    numeral: 'II',
    title: 'Build to understand.',
    description:
      'A rough working version answers questions that a document can’t.',
  },
  {
    numeral: 'III',
    title: 'Think in systems.',
    description: 'Make each decision so the next person can guess it.',
  },
  {
    numeral: 'IV',
    title: 'Prefer usefulness over novelty.',
    description:
      'New technology has to earn its place by solving the problem at hand.',
  },
  {
    numeral: 'V',
    title: 'Preserve human agency.',
    description:
      'Software should help people do the thing themselves. In a reading quest, that means a hint and never the answer.',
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
