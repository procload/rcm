import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    headline: z.string().optional(),
    summary: z.string(),
    decision: z
      .object({
        label: z.string().optional(),
        title: z.string().min(1),
        description: z.string().min(1),
      })
      .optional(),
    context: z.string(),
    group: z.enum(['professional', 'independent']),
    type: z.string(),
    disciplines: z.array(z.enum(['D', 'A', 'P'])).min(1),
    template: z.enum(['professional-paper', 'project-entry', 'brief']),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    period: z.string().optional(),
    role: z.string().optional(),
  }),
});

const archive = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/archive' }),
  schema: z.object({
    title: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    legacyPath: z.string().startsWith('/'),
    subject: z.string().optional(),
    order: z.number().int(),
    listed: z.boolean().default(true),
  }),
});

export const collections = { archive, projects };
