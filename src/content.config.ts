import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Local Tree Care Guides collection (GeoStack astro_github autopilot commits .md files here).
// Exact required frontmatter: title, date, slug, description.
// URLs: /local/<slug>/
const local = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/local' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    slug: z.string(),
    description: z.string(),
  }),
});

export const collections = { local };
