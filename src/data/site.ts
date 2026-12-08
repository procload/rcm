export const site = {
  name: 'Ryan Merrill',
  descriptor: 'Design & Engineering Practice',
  description:
    'Ryan Merrill is a designer and engineer in Cincinnati, Ohio. Enterprise AI at 84.51°, design systems before that, and independent products at Spellbooks.',
  location: 'Cincinnati, Ohio',
  email: 'me@ryan.cm',
  url: 'https://ryanmerrill.net',
  socialImage: '/icons/social.png',
  links: {
    github: 'https://github.com/procload',
    linkedin: 'https://www.linkedin.com/in/rcmerrill',
    lab: 'https://spellbooks.ai/',
    grimoire: 'https://grimoire.spellbooks.ai/',
    learn: 'https://spellbooks.ai/',
    fluent: 'https://fluent2.microsoft.design/',
    fabricUx: 'https://fabricux-c6c9fchnggh3d5dn.b02.azurefd.net/',
    waylon: 'https://waylon.spellbooks.ai/',
  },
} as const;

export const navigation = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'practice', label: 'Practice', href: '/practice/' },
  { key: 'work', label: 'Work', href: '/work/' },
  { key: 'writing', label: 'Writing', href: '/writing/' },
  {
    key: 'collaborate',
    label: 'Collaborate',
    href: '/collaborate/',
  },
] as const;

export type Section = (typeof navigation)[number]['key'];
