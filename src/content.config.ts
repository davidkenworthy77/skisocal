import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('SkiSoCal Editorial Team'),
    heroImage: z.string().optional(),
    category: z.enum([
      'guides',
      'tips',
      'gear',
      'travel',
      'resort-reviews',
      'lifestyle',
    ]),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    readingTime: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const news = defineCollection({
  loader: glob({ base: './src/content/news', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    source: z.string().optional(),
    heroImage: z.string().optional(),
    category: z.enum([
      'resort-updates',
      'industry',
      'events',
      'weather',
      'community',
    ]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const awards = defineCollection({
  loader: glob({ base: './src/content/awards', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    awardName: z.string(),
    awardingBody: z.string(),
    year: z.number(),
    category: z.string(),
    rank: z.number().optional(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const resorts = defineCollection({
  loader: glob({ base: './src/content/resorts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    region: z.enum([
      'southern-california',
      'central-california',
      'northern-california',
      'lake-tahoe',
    ]),
    city: z.string(),
    county: z.string(),
    state: z.string().default('CA'),
    lat: z.number().optional(),
    lng: z.number().optional(),
    baseElevation: z.number(),
    summitElevation: z.number(),
    verticalDrop: z.number(),
    skiableAcres: z.number(),
    runs: z.number(),
    lifts: z.number(),
    longestRun: z.string().optional(),
    averageSnowfall: z.string().optional(),
    snowmaking: z.boolean().default(false),
    terrainBeginner: z.number(),
    terrainIntermediate: z.number(),
    terrainAdvanced: z.number(),
    terrainExpert: z.number().default(0),
    adultWeekday: z.number().optional(),
    adultWeekend: z.number().optional(),
    seasonPass: z.number().optional(),
    features: z.array(z.string()).default([]),
    website: z.string().optional(),
    phone: z.string().optional(),
    heroImage: z.string().optional(),
    isMirage: z.boolean().default(false),
    overallRating: z.number().min(1).max(5),
    draft: z.boolean().default(false),
  }),
});

const guides = defineCollection({
  loader: glob({ base: './src/content/guides', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('SkiSoCal Editorial Team'),
    heroImage: z.string().optional(),
    category: z.enum([
      'beginners',
      'gear',
      'travel',
      'technique',
      'family',
      'budget',
      'seasonal',
      'safety',
    ]),
    tags: z.array(z.string()).default([]),
    readingTime: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const faqs = defineCollection({
  loader: glob({ base: './src/content/faqs', pattern: '**/*.yaml' }),
  schema: z.object({
    topic: z.string(),
    description: z.string(),
    questions: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
  }),
});

const glossary = defineCollection({
  loader: glob({ base: './src/content/glossary', pattern: '**/*.yaml' }),
  schema: z.object({
    letter: z.string(),
    terms: z.array(
      z.object({
        term: z.string(),
        definition: z.string(),
        relatedTerms: z.array(z.string()).default([]),
      })
    ),
  }),
});

export const collections = {
  blog,
  news,
  awards,
  resorts,
  guides,
  faqs,
  glossary,
};
