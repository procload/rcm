import type { CollectionEntry } from 'astro:content';
import { site } from './site';

export function feedArticle(entry: CollectionEntry<'archive'>) {
  const { title, date, legacyPath } = entry.data;
  const url = new URL(legacyPath, site.url).href;
  const content = (entry.rendered?.html ?? '').replace(
    /(src|href)="(\/[^/"][^"]*)"/g,
    (_, key: string, path: string) =>
      `${key}="${new URL(path, site.url).href}"`,
  );
  return { title, date: `${date}T00:00:00Z`, url, content };
}
