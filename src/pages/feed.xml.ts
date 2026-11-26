import type { APIRoute } from 'astro';
import { feedArticle } from '../data/archive-feed';
import { getArticles } from '../data/archive';
import { site } from '../data/site';

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Retain the frozen Atom feed's original timestamps and identifiers for subscribers.
const publishedAt = [
  '2021-02-23T02:50:19Z',
  '2020-07-10T13:37:12Z',
  '2020-07-10T13:35:41Z',
  '2020-07-08T18:36:24Z',
  '2020-03-03T14:13:32Z',
  '2020-02-05T01:54:58Z',
];
const archiveUpdated = '2021-02-23T02:52:03Z';

export const GET: APIRoute = async () => {
  const articles = (await getArticles()).slice(0, 6);
  const entries = articles.map((entry, index) => {
    const { title, url, content } = feedArticle(entry);
    const id = `http://ryanmerrill.net${entry.data.legacyPath}.html`;
    return `<entry>
    <title>${escapeXml(title)}</title>
    <link rel="alternate" href="${escapeXml(url)}" />
    <id>${escapeXml(id)}</id>
    <published>${publishedAt[index]}</published>
    <updated>${archiveUpdated}</updated>
    <content type="html">${escapeXml(content)}</content>
  </entry>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${site.name}</title>
  <subtitle>Writing archive</subtitle>
  <id>http://ryanmerrill.net/</id>
  <link rel="alternate" href="${site.url}/writing/" />
  <link rel="self" href="${site.url}/feed.xml" />
  <author><name>${site.name}</name></author>
  <updated>${archiveUpdated}</updated>
  ${entries.join('\n  ')}
</feed>`,
    { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } },
  );
};
