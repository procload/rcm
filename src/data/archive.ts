import { getCollection } from 'astro:content';

const fullDate = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});
const shortDate = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: '2-digit',
  timeZone: 'UTC',
});

export async function getArticles(includeUnlisted = false) {
  const articles = await getCollection(
    'archive',
    ({ data }) => includeUnlisted || data.listed,
  );
  return articles.sort(
    (a, b) =>
      b.data.date.localeCompare(a.data.date) || a.data.order - b.data.order,
  );
}

export function formatArticleDate(date: string, abbreviated = false) {
  return (abbreviated ? shortDate : fullDate).format(new Date(date));
}
