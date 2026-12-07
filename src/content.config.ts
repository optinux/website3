import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const post = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/post' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string().optional(),
      tags: z.array(z.string()).optional(),
      draft: z.boolean().optional(),
      pubDate: z.coerce.date().optional(),
    })
    .refine((data) => data.draft === true || data.pubDate !== undefined, {
      message: 'When draft is false, pubDate is required',
      path: ['pubDate'],
    }),
});

const about = defineCollection({
  loader: glob({ pattern: 'about.{md,mdx}', base: './src/content' }),
  schema: z.object({
    title: z.string().default('About'),
    description: z.string().optional(),
  }),
});

export const collections = { post, about };
