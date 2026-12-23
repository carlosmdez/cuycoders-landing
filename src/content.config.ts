import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    locale: z.enum(['es', 'en']),
    translationKey: z.string(),
    published: z.coerce.date(),
    category: z.string(),
    readTime: z.number(),
    /** Key points shown before the article. */
    takeaways: z.array(z.string()).min(2).max(4),
  }),
});

export const collections = { blog };
