import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const common = z.object({
  title: z.string(),
  summary: z.string(),
  tags: z.array(z.string()),
});
const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '**/*.md' }),
  schema: common.extend({ order: z.number() }),
});
const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.md' }),
  schema: common.extend({ published: z.coerce.date().optional(), draft: z.boolean().optional() }),
});
export const collections = { work, writing };
