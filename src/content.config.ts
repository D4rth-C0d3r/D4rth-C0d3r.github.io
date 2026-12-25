import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    repo: z.url().optional(),
    featured: z.boolean().default(false),
    // Two ends of a system and the link between them, drawn as a small diagram.
    system: z
      .object({
        from: z.object({ name: z.string(), detail: z.string() }),
        link: z.object({ name: z.string(), detail: z.string() }),
        to: z.object({ name: z.string(), detail: z.string() }),
      })
      .optional(),
    facts: z.array(z.object({ label: z.string(), text: z.string() })).default([]),
    example: z.string().optional(),
  }),
});

export const collections = { projects };
