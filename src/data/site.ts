export const SITE = {
  name: 'EasyCVLab',
  url: 'https://www.easycvlab.com',
  email: 'hello@easycvlab.com',
  adsEnabled: false,
  adsenseClient: '',
};

export interface ToolCatalogItem {
  href: string;
  cat:
    | 'PDF, Photo & Files'
    | 'Resume & ATS'
    | 'Offers & Finance'
    | 'Safety & Workspace'
    | 'Global & Academic'
    | 'Letters & Scripts'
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
  },
  {
    href: '/tools/email-signature-vcard',
    cat: 'PDF, Photo & Files',
    title: 'Email Signature & QR vCard',
    shortDesc: 'Create Gmail/Outlook signatures and scannable QR digital contact cards (.vcf).',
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
    href: '/tools/job-offer-comparator',
    cat: 'Offers & Finance',
    title: 'Job Offer Comparator',
    shortDesc: 'Compare Offer A vs. B including bonus, PTO, remote savings, and commute hours.',
    badge: 'Popular',
  },
  {
    href: '/tools/freelance-rate-calculator',
    cat: 'Offers & Finance',
    title: 'Freelance Rate Calculator',
    shortDesc: 'Calculate minimum hourly and day rates from target take-home and billable hours.',
  },
  {
    href: '/tools/cash-runway-planner',
    cat: 'Offers & Finance',
    title: 'Job Search Runway Planner',
    shortDesc: 'See how many months savings and severance last across Standard vs. Lean budgets.',
  },
  {
    href: '/tools/salary-to-hourly-converter',
    cat: 'Offers & Finance',
    title: 'Salary to Hourly Converter',
    shortDesc: 'Convert annual, monthly, bi-weekly, daily, and hourly pay across 8 currencies.',
  },
  {
    href: '/tools/notice-period-calculator',
    cat: 'Offers & Finance',
    title: 'Notice Period Calculator',
    shortDesc: 'Find your exact last working day, remaining weekdays, and next start date.',
  },
  {
    href: '/tools/job-scam-scanner',
    cat: 'Safety & Workspace',
    title: 'Job Scam & Red-Flag Scanner',
    shortDesc: 'Scan job postings for upfront-fee scams, Telegram traps, and culture red flags.',
    badge: 'Popular',
  },
  {
    href: '/tools/job-application-tracker',
    cat: 'Safety & Workspace',
    title: 'Kanban Application Tracker',
    shortDesc: 'Track saved, applied, interview, and offer stages privately with CSV/JSON backup.',
    badge: 'Popular',
  },
  {
    href: '/tools/country-cv-checklist',
    cat: 'Global & Academic',
    title: 'Country CV Checklist',
    shortDesc: 'Interactive pre-send checker across 30 global markets (photo, length, paper, IDs).',
  },
  {
    href: '/tools/country-cv-comparator',
    cat: 'Global & Academic',
    title: 'Country CV Comparator',
    shortDesc: 'Compare any 2 of 30 countries side by side on photo, length, paper, and privacy.',
    badge: 'New',
  },
  {
    href: '/tools/global-gpa-converter',
    cat: 'Global & Academic',
    title: 'Global GPA Converter',
    shortDesc: 'Convert US 4.0, German Bavarian, UK Honours, French /20, India CGPA & custom scales.',
  },
  {
    href: '/tools/cover-letter-generator',
    cat: 'Letters & Scripts',
    title: 'Cover Letter Generator',
    shortDesc: 'Build a clean cover letter in 5 tones with instant copy and .txt export.',
  },
  {
    href: '/tools/resignation-letter-generator',
    cat: 'Letters & Scripts',
    title: 'Resignation Letter Generator',
    shortDesc: 'Create a polite resignation letter in 5 scenarios and download as .txt.',
  },
  {
    href: '/tools/star-interview-builder',
    cat: 'Interviews',
    title: 'STAR Builder & Pace Timer',
    shortDesc: 'Structure stories with live stopwatch and optional voice filler-word counter.',
    badge: 'Updated',
  },
  {
    href: '/tools/remote-timezone-planner',
    cat: 'Interviews',
    title: 'Remote Timezone Planner',
    shortDesc: 'Find DST-accurate interview overlap across 3 timezones and copy proposal text.',
    badge: 'New',
  },
  {
    href: '/tools/interview-cheat-sheet',
    cat: 'Interviews',
    title: 'Interview Cheat Sheet (Print)',
    shortDesc: 'Build and print a clean 1-page interview prep sheet saved locally in your browser.',
    badge: 'New',
  },
];

export const TOOL_CATEGORIES = [
  'PDF, Photo & Files',
  'Resume & ATS',
  'Offers & Finance',
  'Safety & Workspace',
  'Global & Academic',
  'Letters & Scripts',
  'Interviews',
] as const;