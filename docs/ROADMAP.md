# EasyCVLab.com Master Roadmap ($0 Stack + AdSense & SEO Compliant)

## Core Rules
- Hosting & CDN: Cloudflare Pages ($0, static HTML output, unlimited static bandwidth)
- Framework: Astro 5 + Tailwind CSS v4 + client-side JS/WASM only (zero backend DB, zero AI API bills)
- Privacy Guarantee: User files, resumes, letters, and tracker data never leave the browser
- AdSense / SEO Safety: Every tool page includes 400-700 words of original guide, transparent formulas, and FAQs; zero scraped job listings; zero thin or duplicate pages; clear "informational estimate / not legal or financial advice" disclaimers on calculators.

## 10 Independent Growth Tracks
1. File & PDF Application Lab (pdfjs-dist, pdf-lib): Real PDF ATS Parser Simulator, Application Dossier Merger & Reorderer, PDF text extractor.
2. Visual & Photo Lab (HTML5 Canvas): Country CV Photo Cropper (Germany, Japan 3x4, Schengen, US/CA ratios), QR vCard (.vcf) & HTML Email Signature Generator.
3. Global Compensation & Offer Decision Engine: Offer A vs Offer B Comparator, Freelance Minimum Rate Calculator, Job Search Cash Runway Planner, Salary-to-Hourly Converter.
4. International Education & Academic Converters: Global GPA Converter (US 4.0, UK Honours, German Bavarian 1.0-4.0, France /20, India CGPA/%, ECTS).
5. Safety & Job Posting Intelligence: Job Posting Red-Flag & Scam Scanner, Bias/Inclusive Language Check, Resume PII Redactor.
6. Local-First Mini Apps (localStorage + CSV/JSON): Kanban Job Application Tracker, Printable 1-Page Interview Prep Sheet.
7. Interview & Remote Communication Lab: STAR Answer Builder, Voice Pace & Filler Word Timer (Web Speech/MediaRecorder with fallback), Remote Interview Timezone Overlap Planner.
8. Country CV Standards Hub: 30-40+ Country Guides, Interactive Country Compliance Checklist, Side-by-Side Country Comparator.
9. Profession Silos: 30-100+ Role Resume Examples, ATS Keyword Dictionaries, Weak-vs-Strong Bullet Rewrites, Interview Q&A.
10. Career Email & Scenario Script Library: Raise request, offer negotiation, thank-you, gap explanation, reference request, resignation scripts.

## Execution Phases

### Phase 1-2 (COMPLETED)
- [x] Astro 5 + Tailwind v4 + Sitemap + Cloudflare _headers + robots.txt
- [x] 5 E-E-A-T / Legal pages (About, Editorial Policy, Contact, Privacy, Terms)
- [x] Content Collections schema (countries, resumes)
- [x] 6 foundational tools (ATS Keyword Matcher, Action Verb Finder, Summary Generator, CV Readability Checker, Salary Converter, Resignation Generator)
- [x] Initial 5 Country CV Guides + 5 Profession Resume Examples (25 pages total)

### Phase 3: UX & Design System Backbone (COMPLETED)
- [x] Install Pagefind static instant search (Ctrl+K modal + hero search bar)
- [x] Upgrade header to clean 5-item navigation + categorized Tools menu
- [x] Redesign Homepage as an actionable Launchpad (Hero Search + Quick Chips + Tabbed Tool Grid + Country Grid + Trust Strip)
- [x] Create shared ToolLayout.astro (standard 5-layer zero-friction tool template + Next-Step workflow bar)
- [x] Create CLS-safe AdSlot.astro placeholder component (activated only after AdSense approval)
- [x] Add sticky desktop Table of Contents (TOC) to Country and Resume guide templates

### Phase 4: File, PDF & Photo Lab (Tracks 1-2) (COMPLETED)
- [x] Real PDF "What ATS Sees" Simulator (pdfjs-dist client-side extraction + layout warning check)
- [x] Application Dossier PDF/JPG Merger & Page Reorderer (pdf-lib, max-size indicator for DE/CH/EU)
- [x] Country CV Photo Cropper & Size Guide (Canvas, mm/px presets for DE, JP, EU, US/CA)
- [x] HTML Email Signature + QR vCard (.vcf) Generator

### Phase 5: Decision, Finance & Academic Calculators (Tracks 3-4, High CPC) (COMPLETED) (COMPLETED)
- [x] Job Offer Comparator (Offer A vs Offer B: base, bonus, commute, remote savings, PTO, real hourly value)
- [x] Freelance Minimum Hourly/Day Rate Calculator (unpaid leave, tax estimate, non-billable hours)
- [x] Job Search Cash Runway Planner (savings, severance, monthly essentials)
- [x] Global GPA Converter (US 4.0, UK, German Modified Bavarian Formula, France /20, India CGPA/%, ECTS)

### Phase 6: Safety, Local-First Mini Apps & Interview Lab (Tracks 5-7) (COMPLETED) (6A DONE)
- [x] Job Posting Red-Flag & Scam Scanner (pattern rules: upfront fee scams, Telegram/WhatsApp red flags, unrealistic experience traps)
- [x] Kanban Job Application Tracker (localStorage columns + search + CSV/JSON import & export)
- [x] STAR Interview Answer Builder + Speaking Pace Timer
- [x] Remote Interview Timezone Overlap Planner + copyable meeting proposal text
- [x] Printable 1-Page Interview Cheat Sheet (@media print)

### Phase 7: High-Volume SEO Content Silos (Tracks 8-10) (COMPLETED)
- [x] Expand Countries from 5 to 30+ (batch 1: +10 markets; batch 2: +15 markets)
- [x] Interactive Country CV Compliance Checklist + Side-by-Side Country Comparator
- [x] Expand Resume Examples from 5 to 30+ professions (30 live now)
- [x] Launch /cover-letters, /email-scripts, and /interview-questions Content Collections silos (24 guides live)
- [x] Target milestone: 120+ unique, cross-linked static pages (120 live!)

### Phase 8: Production Launch, Cloudflare & AdSense (COMPLETED)
- [ ] Push repository to GitHub and connect Cloudflare Pages to easycvlab.com
- [ ] Configure Cloudflare Email Routing (hello@easycvlab.com -> personal inbox)
- [ ] Submit sitemap-index.xml to Google Search Console & Bing Webmaster Tools
- [ ] Verify Core Web Vitals (95-100 mobile/desktop, CLS = 0)
- [ ] Apply for Google AdSense + enable Google CMP (GDPR/EEA consent)

### Phase 9: International Multi-Language Expansion (Post-AdSense)
- [ ] Identify top-performing pages/tools from Search Console data
- [ ] Add localized subdirectories (/es/, /de/, /tr/, /pt/) with proper hreflang tags
- [ ] Scale toward 300+ pages

### Phase 8B: Launch Polish (DONE)
- [x] Custom 404.astro recovery page + Cloudflare not_found_handling
- [x] SVG favicon added to public/favicon.svg and BaseLayout.astro
- [x] Yandex Webmaster verification file active in public/

### Phase 9: Multi-Language Expansion (11 Languages) (9A DONE)
- [x] Configure Astro i18n routing for 11 languages (en, tr, es, de, fr, pt, it, pl, ru, ar RTL, ja) with reciprocal hreflang & x-default
- [x] Localize core UI shell (BaseLayout, header/footer, LanguageSwitcher, RTL support, scripts/audit-i18n.mjs)
- [x] Phase 9B: Localize /tools/ hub, 7 categories, 23 tool cards & mega-menu across 11 languages (141 pages, 22 reciprocal hreflang pages)
- [x] Phase 9C: Localize legal/trust pages (about, contact, editorial-policy, privacy-policy, terms) across 11 languages (191 pages, 77 reciprocal hreflang pages)
- [x] Phase 9D: Localize remaining 6 category hub pages (countries, resume-examples, cover-letters, email-scripts, interview-questions, guides) across 11 languages (251 pages, 143 reciprocal hreflang pages)
- [x] Phase 9E: Localize cv-photo-cropper interactive tool (Canvas UI, presets, guide, FAQs) across 11 languages (261 pages, 154 reciprocal hreflang pages)
- [x] Phase 9F: Localize salary-to-hourly-converter interactive tool (8 currencies, tax estimate, ToolLayout, RTL-safe numbers) across 11 languages (271 pages, 165 reciprocal hreflang pages)
- [x] Phase 9G: Localize global-gpa-converter interactive tool (6 grading scales, live Modified Bavarian Formula, RTL-safe table/cards) across 11 languages (281 pages, 176 reciprocal hreflang pages)
- [x] Phase 9H: Localize ats-keyword-matcher interactive tool (Unicode tokenizer, ja Intl.Segmenter, localized stopWords/sections/metrics, ToolLayout) across 11 languages (291 pages, 187 reciprocal hreflang pages)
- [x] Phase 9I: Localize pdf-ats-simulator interactive tool (pdf.js worker, dual-language sections, ja Intl.Segmenter, dir="auto" extraction box, WinAnsi-safe sample PDF, ToolLayout) across 11 languages (301 pages, 198 reciprocal hreflang pages)
- [x] Phase 9J: Localize notice-period-calculator & job-offer-comparator interactive tools (ToolLayout, RTL-safe dates/currencies, visual comparison bars) across 11 languages (321 pages, 220 reciprocal hreflang pages)
- [x] Phase 9K: Localize cv-readability-checker & pdf-dossier-merger interactive tools (ToolLayout, Unicode/ja Segmenter audit, case-sensitive pronouns, pdf-lib safe filename) across 11 languages (341 pages, 242 reciprocal hreflang pages)
- [x] Phase 9L: Localize freelance-rate-calculator & resignation-letter-generator interactive tools (ToolLayout, RTL-safe currency/dates, dir="auto" letter preview, UTF-8 .txt export) across 11 languages (361 pages, 264 reciprocal hreflang pages)
- [x] Phase 9M: Localize country-cv-checklist & country-cv-comparator interactive tools (ToolLayout, 30 localized country names, localeCompare sorting, localized status badges, RTL-safe data isolation, English data notice) across 11 languages (381 pages, 286 reciprocal hreflang pages)
- [x] Phase 9N: Localize cover-letter-generator & resume-summary-generator interactive tools (ToolLayout, 5 cover letter templates, 3 summary options, ja Intl.Segmenter, RTL-safe dir="auto" previews, UTF-8 .txt export) across 11 languages (401 pages, 308 reciprocal hreflang pages)
- [x] Phase 9O-1: Localize interview-cheat-sheet interactive tool (localStorage preserved, @media print layout, RTL-safe dir="auto", .txt export) across 11 languages (411 pages, 319 reciprocal hreflang pages)
- [x] Phase 9O-2: Localize star-interview-builder interactive tool (Web Speech API, Unicode/CJK filler words, pace timer, ja Segmenter, RTL-safe timer/transcript) across 11 languages (421 pages, 330 reciprocal hreflang pages)
- [x] Phase 9P-1: Localize cash-runway-planner interactive tool (Intl currency/month formatting, Standard vs. Lean comparison, RTL-safe bars & values) across 11 languages (431 pages, 341 reciprocal hreflang pages)
- [x] Phase 9P-2: Localize remote-timezone-planner interactive tool (IANA DST-accurate overlap finder, 17 localized timezones, 3-timezone reply, RTL-safe time cells) across 11 languages (441 pages, 352 reciprocal hreflang pages)
- [x] Phase 9Q-1: Localize job-application-tracker interactive tool (localStorage preserved, Kanban drag-and-drop, UTF-8 BOM CSV export, JSON backup/restore, RTL-safe card moves) across 11 languages (451 pages, 363 reciprocal hreflang pages)
- [x] Phase 9Q-2: Localize job-scam-scanner interactive tool (17 Unicode/CJK rules, EN fallback, multi-currency transparency, RTL-safe score & cues) across 11 languages (461 pages, 374 reciprocal hreflang pages)
- [x] Phase 9Q-3: Localize action-verb-finder interactive tool (80 searchable verbs across 8 categories, ToolLayout, RTL-safe dir="auto") across 11 languages (471 pages, 385 reciprocal hreflang pages)
- [x] Phase 9Q-4: Localize email-signature-vcard interactive tool (Gmail/Outlook RTL-safe HTML table signature, QR vCard 3.0 PNG/.vcf export) across 11 languages ? ALL 23/23 tools complete (481 pages, 396 reciprocal hreflang pages)
- [ ] Phase 10: Localize remaining 84 English content detail pages (30 countries, 30 resume examples, 24 guides/templates) or focus on Search Console indexing & growth
