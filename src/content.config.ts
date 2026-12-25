import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const countries = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/countries' }),
  schema: z.object({
    country: z.string(),
    region: z.string(),
    title: z.string(),
    description: z.string(),
    preferredTerm: z.string(),
    standardLength: z.string(),
    photoRule: z.string(),
    personalDetails: z.string(),
    paperSize: z.string(),
    dateFormat: z.string(),
    lastUpdated: z.string(),
    overview: z.string(),
    quickRules: z.array(z.object({
      label: z.string(),
      status: z.enum(['Required', 'Optional', 'Avoid']),
      note: z.string(),
    })),
    sectionOrder: z.array(z.object({
      step: z.string(),
      detail: z.string(),
    })),
    culturalTips: z.array(z.string()),
    commonMistakes: z.array(z.string()),
    jobBoards: z.array(z.object({
      name: z.string(),
      focus: z.string(),
    })),
    faqs: z.array(z.object({
      q: z.string(),
      a: z.string(),
    })),
  }),
});

const resumes = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/resumes' }),
  schema: z.object({
    role: z.string(),
    industry: z.string(),
    experienceLevel: z.string(),
    title: z.string(),
    description: z.string(),
    lastUpdated: z.string(),
    overview: z.string(),
    recommendedFormat: z.string(),
    idealLength: z.string(),
    topKeywords: z.array(z.string()),
    certifications: z.array(z.string()),
    bulletComparisons: z.array(z.object({
      weak: z.string(),
      strong: z.string(),
      why: z.string(),
    })),
    sampleResume: z.string(),
    sectionTips: z.array(z.object({
      heading: z.string(),
      tip: z.string(),
    })),
    relatedCountries: z.array(z.object({
      label: z.string(),
      slug: z.string(),
    })),
    faqs: z.array(z.object({
      q: z.string(),
      a: z.string(),
    })),
  }),
});

export const collections = { countries, resumes };