import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

import composer from '../assets/projects/spellbooks-learn-composer.webp';
import residence from '../assets/projects/waylon-residence.png';
import eldritch from '../assets/projects/eldritch-ui-states.jpg';
import spellbooksGames from '../assets/projects/spellbooks-games.webp';

export type Project = CollectionEntry<'projects'>;

export const disciplines = {
  D: 'Design systems & interface',
  A: 'Applied AI engineering',
  P: 'Product development',
} as const;

export type Discipline = keyof typeof disciplines;

export const projectGroups = {
  professional: { label: 'Professional', context: 'employer work' },
  independent: { label: 'Independent', context: 'Spellbooks Lab' },
} as const;

export function projectUrl(project: Project) {
  return `/work/${project.id}/`;
}

export async function getProjects() {
  return (await getCollection('projects', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.code.localeCompare(b.data.code),
  );
}

export const specimens: Record<
  string,
  { image: ImageMetadata; label: string; alt: string }
> = {
  'spellbooks-learn': {
    image: composer,
    label: 'Activity composer',
    alt: 'The Spellbooks Learn composer with a plain-language prompt and adjustable activity settings.',
  },
  waylon: {
    image: residence,
    label: 'Residence prototype',
    alt: 'The Waylon Residence display, with weather and a short agenda.',
  },
  'eldritch-ui': {
    image: eldritch,
    label: 'Component specimen',
    alt: 'Eldritch UI Lookbook showing normal, pressed, and selected component states.',
  },
  'spellbooks-games': {
    image: spellbooksGames,
    label: 'Keep, Dungeon and Hearth on a phone',
    alt: 'Three phone screenshots. In Spellbooks Keep a wizard stands in a stone arena of crates and pillars. In Spellbooks Dungeon two heroes fight a swarm of moths. In Spellbooks Hearth a player waters a row of seedlings below a thatched cottage.',
  },
};

export const archivedProjects = [
  {
    code: 'H–01',
    title: 'Food52',
    context: 'Food52',
    summary: 'Design & development, web and iOS',
    path: '/work/food52',
  },
  {
    code: 'H–02',
    title: '(Not)Recipes',
    context: 'Food52',
    summary: 'First in-house iOS app',
    path: '/work/not-recipes',
  },
  {
    code: 'H–03',
    title: 'Cladwell',
    context: 'Cladwell',
    summary: 'UX and flow redesign',
    path: '/work/cladwell',
  },
  {
    code: 'H–04',
    title: 'MadTree Brewing',
    context: 'Freelance',
    summary: 'Website and online store',
    path: '/work/madtree',
  },
];
