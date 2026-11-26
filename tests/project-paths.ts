import { readFile, readdir } from 'node:fs/promises';

export async function draftProjectPaths() {
  const directory = new URL('../src/content/projects/', import.meta.url);
  const names = (await readdir(directory)).filter((name) =>
    name.endsWith('.md'),
  );
  const projects = await Promise.all(
    names.map(async (name) => ({
      slug: name.slice(0, -3),
      frontmatter:
        (await readFile(new URL(name, directory), 'utf8')).split('---', 3)[1] ??
        '',
    })),
  );
  return projects
    .filter(({ frontmatter }) => /^draft:\s*true\s*$/m.test(frontmatter))
    .map(({ slug }) => `/work/${slug}/`);
}
