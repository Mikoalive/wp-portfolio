import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Satu koleksi per bahasa supaya slug tetap sama di kedua bahasa:
 *   /karya/web-studio/  ↔  /en/work/web-studio/
 * Dengan begitu pasangan hreflang bisa dihitung dari id entri.
 */
const projectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  role: z.string(),
  year: z.string(),
  stack: z.array(z.string()).default([]),
  order: z.number().default(0),
  featured: z.boolean().default(false),
  links: z
    .array(
      z.object({
        label: z.string(),
        href: z.string(),
      }),
    )
    .default([]),
  draft: z.boolean().default(false),
});

const projectsId = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects/id' }),
  schema: projectSchema,
});

const projectsEn = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects/en' }),
  schema: projectSchema,
});

export const collections = { projectsId, projectsEn };
