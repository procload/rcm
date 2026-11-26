export const site = {
  name: 'Ryan Merrill',
  descriptor: 'Design & Engineering Practice',
  description:
    'Ryan Merrill is a designer and engineer working across design systems, software, artificial intelligence, and independent product development.',
  location: 'Cincinnati, Ohio',
  email: 'me@ryan.cm',
  url: 'https://ryanmerrill.net',
  socialImage: '/icons/social.png',
  links: {
    github: 'https://github.com/procload',
    linkedin: 'https://www.linkedin.com/in/rcmerrill',
    lab: 'https://spellbooks.ai/',
    grimoire: 'https://blog.spellbooks.ai/',
    learn: 'https://spellbooks.ai/',
    fluent: 'https://fluent2.microsoft.design/',
    waylon: 'https://waylon.spellbooks.ai/',
  },
} as const;

export const navigation = [
  { key: 'home', label: 'Home', number: '00', href: '/' },
  { key: 'practice', label: 'Practice', number: '01', href: '/practice/' },
  { key: 'work', label: 'Work', number: '02', href: '/work/' },
  { key: 'writing', label: 'Writing', number: '03', href: '/writing/' },
  {
    key: 'collaborate',
    label: 'Collaborate',
    number: '04',
    href: '/collaborate/',
  },
] as const;

export type Section = (typeof navigation)[number]['key'];
