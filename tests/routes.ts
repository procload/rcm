export const article = '/2012/06/21/one-direction-margins';
export const missing = '/not-in-the-index/';

export const visualRoutes = [
  ['home', '/'],
  ['practice', '/practice/'],
  ['work', '/work/'],
  ['project', '/work/spellbooks-learn/'],
  ['paper', '/work/enterprise-ai-platform/'],
  ['collaborate', '/collaborate/'],
  ['about', '/about/'],
  ['writing', '/writing/'],
  ['article', article],
  ['404', missing],
] as const;
