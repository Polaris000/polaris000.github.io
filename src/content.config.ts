import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,markdown}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.coerce.date(),
    category: z.enum(['ML & Statistics', 'Engineering', 'GSoC \'19']).default('Engineering'),
    tags: z.array(z.string()).default([]),
    series: z.string().optional(),
    legacyPermalink: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { writing };
