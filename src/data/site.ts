export const SITE = {
  name: 'EasyCVLab',
  url: 'https://easycvlab.com',
  email: 'hello@easycvlab.com',
  adsEnabled: false,
  adsenseClient: '',
};

export interface ToolCatalogItem {
  href: string;
  cat:
    | 'PDF, Photo & Files'
    | 'Resume & ATS'
    | 'Global Standards'
    | 'Letters & Scripts'
    | 'Offers & Transitions'
    | 'Interviews';
  title: string;
  shortDesc: string;
  badge?: string;
}

export const TOOL_CATALOG: ToolCatalogItem[] = [
  {
    href: '/tools/pdf-ats-simulator',
    cat: 'PDF, Photo & Files',
    title: 'PDF ATS Parser Simulator',
    shortDesc: 'Drop a real PDF resume to compare visual layout vs. raw text ATS bots read.',
    badge: 'Popular',
  },
  {
    href: '/tools/pdf-dossier-merger',
    cat: 'PDF, Photo & Files',
    title: 'Application Dossier Merger',
    shortDesc: 'Combine PDF/JPG/PNG CV, cover letter, and diplomas into one portal-ready PDF.',
  },
  {
    href: '/tools/cv-photo-cropper',
    cat: 'PDF, Photo & Files',
    title: 'Country CV Photo Cropper',
    shortDesc: 'Crop portraits to DE, JP 3x4 cm, EU 35x45 mm, LinkedIn, or 4:5 headshot sizes.',
    badge: 'New',
  },
  {
    href: '/tools/email-signature-vcard',
    cat: 'PDF, Photo & Files',
    title: 'Email Signature & QR vCard',
    shortDesc: 'Create Gmail/Outlook signatures and scannable QR digital contact cards (.vcf).',
    badge: 'New',
  },
  {
    href: '/tools/ats-keyword-matcher',
    cat: 'Resume & ATS',
    title: 'ATS Keyword Matcher',
    shortDesc: 'Compare your resume against a job posting for match score and missing skills.',
    badge: 'Popular',
  },
  {
    href: '/tools/cv-readability-checker',
    cat: 'Resume & ATS',
    title: 'CV Readability Checker',
    shortDesc: 'Audit word count, page estimate, passive openers, metrics, and buzzwords.',
  },
  {
    href: '/tools/action-verb-finder',
    cat: 'Resume & ATS',
    title: 'Action Verb Finder',
    shortDesc: 'Search 80 recruiter-approved verbs with weak-phrase replacements and bullets.',
  },
  {
    href: '/tools/resume-summary-generator',
    cat: 'Resume & ATS',
    title: 'Resume Summary Generator',
    shortDesc: 'Generate 3 opening summaries in US Summary or UK/EU Personal Profile style.',
  },
  {
    href: '/tools/country-cv-checklist',
    cat: 'Global Standards',
    title: 'Country CV Checklist',
    shortDesc: 'Interactive pre-send checker across 15 global markets (photo, length, paper, IDs).',
    badge: 'Popular',
  },
  {
    href: '/tools/cover-letter-generator',
    cat: 'Letters & Scripts',
    title: 'Cover Letter Generator',
    shortDesc: 'Build a clean cover letter in 5 tones with instant copy and .txt export.',
    badge: 'Popular',
  },
  {
    href: '/tools/resignation-letter-generator',
    cat: 'Letters & Scripts',
    title: 'Resignation Letter Generator',
    shortDesc: 'Create a polite resignation letter in 5 scenarios and download as .txt.',
  },
  {
    href: '/tools/salary-to-hourly-converter',
    cat: 'Offers & Transitions',
    title: 'Salary to Hourly Converter',
    shortDesc: 'Convert annual, monthly, bi-weekly, daily, and hourly pay across 8 currencies.',
    badge: 'Popular',
  },
  {
    href: '/tools/notice-period-calculator',
    cat: 'Offers & Transitions',
    title: 'Notice Period Calculator',
    shortDesc: 'Find your exact last working day, remaining weekdays, and next start date.',
  },
  {
    href: '/tools/star-interview-builder',
    cat: 'Interviews',
    title: 'STAR Interview Builder',
    shortDesc: 'Structure behavioral stories with live 60-to-120-second speaking-time cues.',
    badge: 'Popular',
  },
];

export const TOOL_CATEGORIES = [
  'PDF, Photo & Files',
  'Resume & ATS',
  'Global Standards',
  'Offers & Transitions',
  'Letters & Scripts',
  'Interviews',
] as const;