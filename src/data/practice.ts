export const chapters = [
  {
    numeral: 'I',
    start: 1,
    place: 'Freelance',
    title: 'Interface design',
    summary:
      'I designed websites and online stores for local businesses, including MadTree Brewing here in Cincinnati.',
  },
  {
    numeral: 'II',
    start: 2,
    place: 'Food52 · Cladwell',
    title: 'Frontend engineering',
    summary:
      'I worked on the Food52 website and its (Not)Recipes iOS app. For Cladwell, a colleague and I built an interactive prototype to try out our redesign in the browser.',
  },
  {
    numeral: 'III',
    start: 3,
    place: '84.51° · Microsoft',
    title: 'Design systems',
    summary:
      'At 84.51° I led the design and development of a web component library. Suddenly the interface I was designing included the code other people had to write.',
  },
  {
    numeral: 'IV',
    start: 4,
    place: 'Microsoft',
    title: 'Engineering leadership',
    summary:
      'I led the Fabric Web Components team and helped launch Fluent Web Components. I still wrote accessible components for both libraries.',
  },
  {
    numeral: 'V',
    start: 5,
    place: '84.51°',
    title: 'AI engineering',
    summary:
      'Back at 84.51°, I’m the technical lead for the rebuild of Kroger’s AI Portal. I’m interested in how much of the infrastructure a developer needs to see when a request fails.',
  },
  {
    numeral: 'VI',
    start: 6,
    place: 'Spellbooks',
    title: 'Independent practice',
    summary:
      'I run Spellbooks alongside my day job. So far that’s meant a reading and math app, a household wizard, a handful of games, and the tools behind them.',
  },
] as const;

export const principles = [
  {
    numeral: 'I',
    title: 'Developers are users, too.',
    description:
      'I can learn a lot about a component library by reading the examples in the docs. If it takes a page of configuration to put a text field in a form, I’d revisit the defaults.',
  },
  {
    numeral: 'II',
    title: 'Accessibility belongs in the component.',
    description:
      'In Fabric, a filter pill tells a screen reader it’s checked. A dialog returns focus when I press Escape. We built that behavior into the components so every team could use it.',
  },
  {
    numeral: 'III',
    title: 'Infrastructure decisions show up in the interface.',
    description:
      'If an API returns the same error for a missing permission and a temporary outage, I can’t tell someone whether to request access or try again in a minute.',
  },
  {
    numeral: 'IV',
    title: 'I want the last word on what the AI changes.',
    description:
      'In Spellbooks Learn I can ask Waylon to work a few vocabulary words into a reading idea. If I liked my version better, one click brings it back.',
  },
  {
    numeral: 'V',
    title: 'Some questions need a working prototype.',
    description:
      'I can lay out the controls for Spellbooks Dungeon on my laptop. To find out whether my thumb covers the thing I’m trying to dodge, I have to play it on my phone.',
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
