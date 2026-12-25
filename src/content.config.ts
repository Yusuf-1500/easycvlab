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

const coverLetters = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/cover-letters' }),
  schema: z.object({
    scenario: z.string(),
    category: z.string(),
    targetAudience: z.string(),
    title: z.string(),
    description: z.string(),
    lastUpdated: z.string(),
    idealLength: z.string(),
    overview: z.string(),
    subjectLine: z.string(),
    structure: z.array(z.object({
      part: z.string(),
      purpose: z.string(),
    })),
    sampleLetter: z.string(),
    dos: z.array(z.string()),
    donts: z.array(z.string()),
    relatedTools: z.array(z.object({
      label: z.string(),
      href: z.string(),
    })),
    faqs: z.array(z.object({
      q: z.string(),
      a: z.string(),
    })),
  }),
});

const emailScripts = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/email-scripts' }),
  schema: z.object({
    scenario: z.string(),
    stage: z.string(),
    timing: z.string(),
    title: z.string(),
    description: z.string(),
    lastUpdated: z.string(),
    overview: z.string(),
    subjectOptions: z.array(z.string()),
    sampleEmail: z.string(),
    customizationTips: z.array(z.string()),
    avoidPhrases: z.array(z.string()),
    faqs: z.array(z.object({
      q: z.string(),
      a: z.string(),
    })),
  }),
});

const interviewQuestions = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/interview-questions' }),
  schema: z.object({
    topic: z.string(),
    category: z.string(),
    difficulty: z.string(),
    title: z.string(),
    description: z.string(),
    lastUpdated: z.string(),
    overview: z.string(),
    whatTheyTest: z.array(z.string()),
    answerFramework: z.array(z.object({
      step: z.string(),
      tip: z.string(),
    })),
    sampleAnswers: z.array(z.object({
      label: z.string(),
      answer: z.string(),
    })),
    redFlags: z.array(z.string()),
    questionsToAskBack: z.array(z.string()),
    faqs: z.array(z.object({
      q: z.string(),
      a: z.string(),
    })),
  }),
});

export const collections = {
  countries,
  resumes,
  coverLetters,
  emailScripts,
  interviewQuestions,
};