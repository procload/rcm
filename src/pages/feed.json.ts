import type { APIRoute } from 'astro';
import { feedArticle } from '../data/archive-feed';
import { getArticles } from '../data/archive';
import { site } from '../data/site';

export const GET: APIRoute = async () => {
  const items = (await getArticles()).map((entry) => {
    const { title, date, url, content } = feedArticle(entry);
    return { id: url, title, date_published: date, url, content_html: content };
  });
  return new Response(
    JSON.stringify({
      version: 'https://jsonfeed.org/version/1.1',
      title: `${site.name} — Writing archive`,
      home_page_url: `${site.url}/writing/`,
      feed_url: `${site.url}/feed.json`,
      expired: true,
      items,
    }),
    { headers: { 'Content-Type': 'application/feed+json; charset=utf-8' } },
  );
};
