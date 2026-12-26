import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    filiere: z.enum(['2STM', '2STE', '2SMB', '1STM', '1STE', 'TCT']),
    code: z.string(),
    title_fr: z.string(),
    title_ar: z.string(),
    title_en: z.string().optional().default(''),
    desc_fr: z.string(),
    desc_ar: z.string(),
    desc_en: z.string().optional().default(''),
    tags: z.array(z.string()).default([]),
    pdf_url: z.string().optional().default(''),
    video_url: z.string().optional().default(''),
    order: z.number().optional().default(10),
  }),
});

const bacs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/bacs' }),
  schema: z.object({
    filiere: z.enum(['2STM', '2STE', '2SMB', '1STM', '1STE', 'TCT']),
    year: z.number(),
    session: z.enum(['Normale', 'Rattrapage']),
    title_fr: z.string(),
    title_ar: z.string(),
    system: z.string(),
    tags: z.array(z.string()).default([]),
    sujet_url: z.string().optional().default(''),
    dt_url: z.string().optional().default(''),
    dr_url: z.string().optional().default(''),
    corrige_url: z.string().optional().default(''),
  }),
});

export const collections = { lessons, bacs };
