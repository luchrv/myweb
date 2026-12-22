import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const projectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  problem: z.string(),
  solution: z.string(),
  technologies: z.array(z.string()),
  url: z.string().url().optional(),
  order: z.number().default(0),
});

export const collections = {
  projects: defineCollection({
    loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
    schema: projectSchema,
  }),
};
