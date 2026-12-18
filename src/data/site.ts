export const site = {
  name: 'Ryan Merrill',
  descriptor: 'Design & Engineering Practice',
  description:
    'I’m Ryan Merrill, a product engineer in Cincinnati. I design and build developer tools, from web components to AI infrastructure, and run Spellbooks.',
  location: 'Cincinnati, Ohio',
  email: 'me@ryan.cm',
  url: 'https://ryanmerrill.net',
  socialImage: '/icons/social.png',
  links: {
    github: 'https://github.com/procload',
    linkedin: 'https://www.linkedin.com/in/rcmerrill',
    lab: 'https://spellbooks.ai/',
    grimoire: 'https://grimoire.spellbooks.ai/',
    whySpellbooks:
      'https://grimoire.spellbooks.ai/posts/why-i-started-spellbooks',
    learn: 'https://spellbooks.ai/learn',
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
