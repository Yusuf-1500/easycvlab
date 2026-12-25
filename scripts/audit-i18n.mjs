import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const MSG_DIR = path.resolve('src/i18n/messages');
const TOOLS_DIR = path.resolve('src/i18n/tools');
const LEGAL_DIR = path.resolve('src/i18n/legal');
const HUBS_DIR = path.resolve('src/i18n/hubs');
const TOOL_PAGES_DIR = path.resolve('src/i18n/tool-pages');
const LEGAL_SLUGS = ['about', 'contact', 'editorial-policy', 'privacy-policy', 'terms'];
const HUB_SLUGS = ['countries', 'resume-examples', 'cover-letters', 'email-scripts', 'interview-questions', 'guides'];
const LOCALIZED_TOOL_SLUGS = [
  'cv-photo-cropper',
  'salary-to-hourly-converter',
  'global-gpa-converter',
  'ats-keyword-matcher',
  'pdf-ats-simulator',
  'notice-period-calculator',
  'job-offer-comparator',
  'cv-readability-checker',
  'pdf-dossier-merger',
  'freelance-rate-calculator',
  'resignation-letter-generator',
  'country-cv-checklist',
  'country-cv-comparator',
  'cover-letter-generator',
  'resume-summary-generator',
  'interview-cheat-sheet',
  'star-interview-builder',
  'cash-runway-planner',
  'remote-timezone-planner',
  'job-application-tracker',
  'job-scam-scanner',
  'action-verb-finder',
  'email-signature-vcard',
];
const ORIGIN = 'https://www.easycvlab.com';

const VARIABLE_STRING_ARRAY_PATHS = new Set([
  'root.workspace.stopWords',
  'root.workspace.metricUnits',
  'root.workspace.sectionKeywords.experience',
  'root.workspace.sectionKeywords.education',
  'root.workspace.sectionKeywords.skills',
  'root.workspace.sectionKeywords.summary',
  'root.workspace.weakOpeners',
  'root.workspace.buzzwords',
  'root.workspace.pronouns',
  'root.workspace.fillers',
]);

const errors = [];
const warnings = [];

const scriptRules = {
  tr: /[\u011f\u015f\u0131\u0130\u00f6\u00fc\u00e7\u011e\u015e\u00d6\u00dc\u00c7]/,
  es: /[\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1\u00bf\u00a1]/i,
  de: /[\u00e4\u00f6\u00fc\u00df]/i,
  fr: /[\u00e9\u00e8\u00ea\u00e0\u00e7\u00f4\u00ee]/i,
  pt: /[\u00e3\u00f5\u00e7\u00e9\u00ea\u00e1\u00ed\u00f3\u00fa]/i,
  it: /[\u00e0\u00e8\u00e9\u00ec\u00f2\u00f9]/i,
  pl: /[\u0105\u0107\u0119\u0142\u0144\u00f3\u015b\u017a\u017c]/i,
  ru: /[\u0400-\u04FF]/,
  ar: /[\u0600-\u06FF]/,
  ja: /[\u3040-\u30FF\u4E00-\u9FFF]/,
};

function compareShape(ref, target, p, label) {
  if (Array.isArray(ref)) {
    if (!Array.isArray(target)) {
      errors.push(`[SCHEMA] ${label} ${p} dizi olmali`);
      return;
    }
    if (VARIABLE_STRING_ARRAY_PATHS.has(p)) {
      if (target.length === 0 || !target.every((x) => typeof x === 'string' && x.trim())) {
        errors.push(`[BOS/TIP HATASI] ${label} ${p} bos olmayan string dizisi olmali`);
      }
      return;
    }
    if (ref.length !== target.length) {
      errors.push(`[SCHEMA] ${label} ${p} uzunluk farkli: ${target.length} vs ${ref.length}`);
      return;
    }
    ref.forEach((item, idx) => compareShape(item, target[idx], `${p}[${idx}]`, label));
    return;
  }
  if (ref && typeof ref === 'object') {
    if (!target || typeof target !== 'object' || Array.isArray(target)) {
      errors.push(`[SCHEMA] ${label} ${p} nesne olmali`);
      return;
    }
    for (const k of Object.keys(ref)) {
      if (!(k in target)) errors.push(`[EKSIK KEY] ${label} ${p}.${k}`);
      else compareShape(ref[k], target[k], `${p}.${k}`, label);
    }
    for (const k of Object.keys(target)) {
      if (!(k in ref)) warnings.push(`[FAZLA KEY] ${label} ${p}.${k}`);
    }
    return;
  }
  const allowEmpty = label.startsWith('tool-pages/job-application-tracker/') && /^root\.workspace\.demo\[\d+\]\.url$/.test(p);
  if (typeof target !== typeof ref || (typeof target === 'string' && !allowEmpty && !target.trim())) {
    errors.push(`[BOS/TIP HATASI] ${label} ${p}`);
  }
}

function validateJsonDir(dir, labelPrefix, extraCheck) {
  if (!fs.existsSync(dir)) return [];
  const en = JSON.parse(fs.readFileSync(path.join(dir, 'en.json'), 'utf8'));
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  const active = [];
  for (const f of files) {
    const code = f.replace(/\.json$/, '');
    const raw = fs.readFileSync(path.join(dir, f), 'utf8');
    if (raw.includes('\uFFFD')) errors.push(`[U+FFFD] ${labelPrefix}/${f}`);
    if (/\u00C3[\u0080-\u00BF]|\u00E2\u0080|\u00C2[\u00A0-\u00BF]/.test(raw)) {
      errors.push(`[MOJIBAKE] ${labelPrefix}/${f}`);
    }
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      errors.push(`[JSON BOZUK] ${labelPrefix}/${f}: ${e.message}`);
      continue;
    }
    if (code !== 'en') compareShape(en, parsed, 'root', `${labelPrefix}/${code}`);
    extraCheck(parsed, code, f);
    if (scriptRules[code] && !scriptRules[code].test(raw)) {
      errors.push(`[KARAKTER KONTROL] ${labelPrefix}/${f} beklenen dil karakterlerini icermiyor`);
    }
    active.push(code);
  }
  return active;
}

const activeLocales = validateJsonDir(MSG_DIR, 'messages', (parsed, code, f) => {
  if (parsed.meta?.code !== code) errors.push(`[META CODE] messages/${f} meta.code=${parsed.meta?.code}`);
  if (code === 'ar' && parsed.meta?.dir !== 'rtl') errors.push('[RTL] messages/ar.json meta.dir rtl olmali');
});

const activeToolLocales = validateJsonDir(TOOLS_DIR, 'tools', (parsed, code, f) => {
  if (parsed.code !== code) errors.push(`[TOOL CODE] tools/${f} code=${parsed.code}`);
  const count = Object.keys(parsed.tools ?? {}).length;
  if (count !== 23) errors.push(`[TOOL SAYI] tools/${f} icinde ${count} arac var (23 olmali)`);
});

const activeLegalLocales = validateJsonDir(LEGAL_DIR, 'legal', (parsed, code, f) => {
  if (parsed.code !== code) errors.push(`[LEGAL CODE] legal/${f} code=${parsed.code}`);
  if (!parsed['editorial-policy']?.sections?.[2]?.body?.includes('{contact}')) {
    errors.push(`[PLACEHOLDER] legal/${f} editorial-policy.sections[2].body icinde {contact} olmali`);
  }
  if (!parsed['privacy-policy']?.sections?.[3]?.body?.includes('{email}')) {
    errors.push(`[PLACEHOLDER] legal/${f} privacy-policy.sections[3].body icinde {email} olmali`);
  }
});

const activeHubLocales = validateJsonDir(HUBS_DIR, 'hubs', (parsed, code, f) => {
  if (parsed.code !== code) errors.push(`[HUB CODE] hubs/${f} code=${parsed.code}`);
  const co = parsed.countries;
  if (!co?.countTemplate?.includes('{shown}') || !co?.countTemplate?.includes('{total}')) {
    errors.push(`[PLACEHOLDER] hubs/${f} countries.countTemplate icinde {shown}/{total} olmali`);
  }
  const re = parsed['resume-examples'];
  const i1 = re?.subtitle?.indexOf('{tool1}') ?? -1;
  const i2 = re?.subtitle?.indexOf('{tool2}') ?? -1;
  if (i1 === -1 || i2 === -1 || i2 < i1) {
    errors.push(`[PLACEHOLDER] hubs/${f} resume-examples.subtitle icinde {tool1} sonra {tool2} olmali`);
  }
  if (!re?.countTemplate?.includes('{shown}') || !re?.countTemplate?.includes('{total}')) {
    errors.push(`[PLACEHOLDER] hubs/${f} resume-examples.countTemplate icinde {shown}/{total} olmali`);
  }
  if (!re?.metaTemplate?.includes('{keywords}') || !re?.metaTemplate?.includes('{rewrites}')) {
    errors.push(`[PLACEHOLDER] hubs/${f} resume-examples.metaTemplate icinde {keywords}/{rewrites} olmali`);
  }
  if (!parsed['cover-letters']?.subtitle?.includes('{tool}')) {
    errors.push(`[PLACEHOLDER] hubs/${f} cover-letters.subtitle icinde {tool} olmali`);
  }
  if (!parsed['interview-questions']?.subtitle?.includes('{tool}')) {
    errors.push(`[PLACEHOLDER] hubs/${f} interview-questions.subtitle icinde {tool} olmali`);
  }
  if (!parsed.guides?.editorialNote?.includes('{policy}')) {
    errors.push(`[PLACEHOLDER] hubs/${f} guides.editorialNote icinde {policy} olmali`);
  }
  if (!parsed.guides?.description?.includes('{countries}') || !parsed.guides?.description?.includes('{resumes}')) {
    errors.push(`[PLACEHOLDER] hubs/${f} guides.description icinde {countries}/{resumes} olmali`);
  }
});

const activeToolPageLocales = {};
for (const slug of LOCALIZED_TOOL_SLUGS) {
  const dir = path.join(TOOL_PAGES_DIR, slug);
  activeToolPageLocales[slug] = validateJsonDir(dir, `tool-pages/${slug}`, (parsed, code, f) => {
    if (parsed.code !== code) errors.push(`[TOOL PAGE CODE] tool-pages/${slug}/${f} code=${parsed.code}`);
    if (parsed.slug !== slug) errors.push(`[TOOL PAGE SLUG] tool-pages/${slug}/${f} slug=${parsed.slug}`);
    if (slug === 'cv-photo-cropper') {
      if (!parsed.workspace?.overlayNote?.includes('{never}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.overlayNote icinde {never} olmali`);
      }
      if (!parsed.workspace?.dlStatusTemplate?.includes('{file}') || !parsed.workspace?.dlStatusTemplate?.includes('{size}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.dlStatusTemplate icinde {file}/{size} olmali`);
      }
    }
    if (slug === 'salary-to-hourly-converter') {
      const rl = parsed.workspace?.rowLabels;
      if (!rl?.weekly?.includes('{weeks}') || !rl?.daily?.includes('{days}') || !rl?.hourly?.includes('{hours}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} rowLabels icinde {weeks}/{days}/{hours} olmali`);
      }
      if (!parsed.workspace?.takeHomeLabel?.includes('{amount}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} takeHomeLabel icinde {amount} olmali`);
      }
      const bt = parsed.workspace?.basisTemplate ?? '';
      for (const tok of ['{hoursPerWeek}', '{weeksPerYear}', '{hoursPerYear}', '{daysPerYear}']) {
        if (!bt.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} basisTemplate icinde ${tok} olmali`);
        }
      }
    }
    if (slug === 'global-gpa-converter') {
      if (!parsed.workspace?.usBandTemplate?.includes('{letter}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} usBandTemplate icinde {letter} olmali`);
      }
      if (!parsed.workspace?.directDeTemplate?.includes('{val}') || !parsed.workspace?.directDeTemplate?.includes('{band}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} directDeTemplate icinde {val}/{band} olmali`);
      }
      if (!parsed.workspace?.cards?.inTitleTemplate?.includes('{mult}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} cards.inTitleTemplate icinde {mult} olmali`);
      }
      if (!parsed.guide?.formulaBody?.includes('{formula}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} guide.formulaBody icinde {formula} olmali`);
      }
    }
    if (slug === 'ats-keyword-matcher') {
      if (!parsed.workspace?.wordCountDetail?.includes('{words}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} wordCountDetail icinde {words} olmali`);
      }
      if (!parsed.workspace?.metricsDetail?.includes('{count}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} metricsDetail icinde {count} olmali`);
      }
      if (!parsed.workspace?.sectionsDetail?.includes('{found}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} sectionsDetail icinde {found} olmali`);
      }
      if (!parsed.guide?.tips?.[3]?.body?.includes('{tool}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} guide.tips[3].body icinde {tool} olmali`);
      }
    }
    if (slug === 'pdf-ats-simulator') {
      const w = parsed.workspace ?? {};
      const singleChecks = [
        ['kpiCharsTemplate', '{chars}'],
        ['layoutMultiColNoteTemplate', '{count}'],
        ['pageHeaderTemplate', '{page}'],
        ['checkScanFail', '{chars}'],
        ['checkScanPass', '{chars}'],
        ['checkColWarn', '{count}'],
        ['checkGlyphsWarn', '{count}'],
        ['errReadTemplate', '{msg}'],
      ];
      for (const [key, tok] of singleChecks) {
        if (!w[key]?.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.${key} icinde ${tok} olmali`);
        }
      }
      if (!w.checkSectionsDetail?.includes('{found}') || !w.checkSectionsDetail?.includes('{summaryNote}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} checkSectionsDetail icinde {found}/{summaryNote} olmali`);
      }
      if (!parsed.guide?.fixItems?.[3]?.includes('{tool}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} guide.fixItems[3] icinde {tool} olmali`);
      }
    }
    if (slug === 'notice-period-calculator') {
      const w = parsed.workspace ?? {};
      if (!w.endNoteShiftedTemplate?.includes('{rawDate}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.endNoteShiftedTemplate icinde {rawDate} olmali`);
      }
      if (!w.disclaimerTemplate?.includes('{tool}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.disclaimerTemplate icinde {tool} olmali`);
      }
    }
    if (slug === 'job-offer-comparator') {
      const w = parsed.workspace ?? {};
      if (!w.fallbackOfferTemplate?.includes('{letter}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.fallbackOfferTemplate icinde {letter} olmali`);
      }
      for (const tok of ['{winner}', '{netDiff}', '{hrDiff}']) {
        if (!w.clearWinnerHeadline?.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.clearWinnerHeadline icinde ${tok} olmali`);
        }
      }
      for (const tok of ['{netWinner}', '{netDiff}', '{hrWinner}', '{hrDiff}']) {
        if (!w.tradeoffHeadline?.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.tradeoffHeadline icinde ${tok} olmali`);
        }
      }
      if (!w.tradeoffSub?.includes('{hrWinner}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.tradeoffSub icinde {hrWinner} olmali`);
      }
      if (!w.summaryHeaderTemplate?.includes('{currency}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.summaryHeaderTemplate icinde {currency} olmali`);
      }
      for (const tok of ['{label}', '{net}', '{hr}', '{comHrs}']) {
        if (!w.summaryLineTemplate?.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.summaryLineTemplate icinde ${tok} olmali`);
        }
      }
    }
    if (slug === 'cv-readability-checker') {
      const w = parsed.workspace ?? {};
      const checks = [
        ['pagesValueTemplate', '{pages}'],
        ['readTimeTemplate', '{min}'],
        ['pronounsFoundTemplate', '{count}'],
        ['weakFoundTemplate', '{count}'],
        ['denseFoundTemplate', '{count}'],
      ];
      for (const [key, tok] of checks) {
        if (!w[key]?.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.${key} icinde ${tok} olmali`);
        }
      }
      if (!parsed.guide?.whyBody?.includes('{tool}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} guide.whyBody icinde {tool} olmali`);
      }
    }
    if (slug === 'pdf-dossier-merger') {
      const w = parsed.workspace ?? {};
      const checks = [
        ['limitUnderTemplate', '{mb}'],
        ['limitOverTemplate', '{mb}'],
        ['errUnsupportedTemplate', '{name}'],
        ['errLoadTemplate', '{name}'],
        ['errMergeTemplate', '{msg}'],
        ['resultOverCapTemplate', '{mb}'],
      ];
      for (const [key, tok] of checks) {
        if (!w[key]?.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.${key} icinde ${tok} olmali`);
        }
      }
      for (const tok of ['{kind}', '{pages}', '{pageWord}', '{size}']) {
        if (!w.itemMetaTemplate?.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.itemMetaTemplate icinde ${tok} olmali`);
        }
      }
      for (const tok of ['{file}', '{pages}', '{size}']) {
        if (!w.resultTemplate?.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.resultTemplate icinde ${tok} olmali`);
        }
      }
    }
    if (slug === 'freelance-rate-calculator') {
      const w = parsed.workspace ?? {};
      if (!w.outRevNoteTemplate?.includes('{tax}') || !w.outRevNoteTemplate?.includes('{overhead}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.outRevNoteTemplate icinde {tax}/{overhead} olmali`);
      }
      if (!w.outBhrsTemplate?.includes('{hours}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.outBhrsTemplate icinde {hours} olmali`);
      }
      if (!w.outBhrsNoteTemplate?.includes('{weeks}') || !w.outBhrsNoteTemplate?.includes('{mult}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.outBhrsNoteTemplate icinde {weeks}/{mult} olmali`);
      }
      if (!w.hourlyTemplate?.includes('{rate}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.hourlyTemplate icinde {rate} olmali`);
      }
      const fb = parsed.guide?.formulaBody ?? '';
      const i1 = fb.indexOf('{eq1}');
      const i2 = fb.indexOf('{eq2}');
      if (i1 === -1 || i2 === -1 || i2 < i1) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} guide.formulaBody icinde {eq1} sonra {eq2} olmali`);
      }
    }
    if (slug === 'resignation-letter-generator') {
      const w = parsed.workspace ?? {};
      if (!w.greetingTemplate?.includes('{manager}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.greetingTemplate icinde {manager} olmali`);
      }
      if (!w.handoffTemplate?.includes('{lastDay}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.handoffTemplate icinde {lastDay} olmali`);
      }
      for (const tok of ['{date}', '{greeting}', '{body}', '{closing}', '{name}']) {
        if (!w.letterTemplate?.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.letterTemplate icinde ${tok} olmali`);
        }
      }
      for (const k of ['standard', 'grateful', 'short', 'growth']) {
        const b = w.bodies?.[k] ?? '';
        for (const tok of ['{title}', '{company}', '{lastDay}']) {
          if (!b.includes(tok)) {
            errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.bodies.${k} icinde ${tok} olmali`);
          }
        }
      }
      const imm = w.bodies?.immediate ?? '';
      for (const tok of ['{title}', '{company}', '{today}']) {
        if (!imm.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} workspace.bodies.immediate icinde ${tok} olmali`);
        }
      }
    }
    if (slug === 'country-cv-checklist') {
      for (const k of ['title', 'description', 'summary', 'privacyNote', 'schemaDescription']) {
        if (!parsed.meta?.[k]?.includes('{count}')) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} meta.${k} icinde {count} olmali`);
        }
      }
      if (!parsed.nextSteps?.[0]?.desc?.includes('{count}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} nextSteps[0].desc icinde {count} olmali`);
      }
      const w = parsed.workspace ?? {};
      if (!w.selectLabel?.includes('{count}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} selectLabel icinde {count} olmali`);
      if (!w.countTemplate?.includes('{done}') || !w.countTemplate?.includes('{total}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} countTemplate icinde {done}/{total} olmali`);
      }
      if (!w.headingTemplate?.includes('{country}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} headingTemplate icinde {country} olmali`);
      if (!w.basePaperLabel?.includes('{paper}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} basePaperLabel icinde {paper} olmali`);
      if (!w.baseDateLabel?.includes('{date}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} baseDateLabel icinde {date} olmali`);
      if (!w.baseLengthLabel?.includes('{length}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} baseLengthLabel icinde {length} olmali`);
      if (Object.keys(w.countryNames ?? {}).length !== 30) {
        errors.push(`[ULKE SAYI] tool-pages/${slug}/${f} countryNames icinde 30 ulke olmali`);
      }
      if (!parsed.guide?.rules?.[2]?.body?.includes('{tool}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} guide.rules[2].body icinde {tool} olmali`);
      }
      if (!parsed.guide?.faqs?.[1]?.a?.includes('{tool}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} guide.faqs[1].a icinde {tool} olmali`);
      }
    }
    if (slug === 'country-cv-comparator') {
      for (const k of ['title', 'description', 'summary', 'privacyNote', 'schemaDescription']) {
        if (!parsed.meta?.[k]?.includes('{count}')) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} meta.${k} icinde {count} olmali`);
        }
      }
      if (!parsed.nextSteps?.[0]?.desc?.includes('{count}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} nextSteps[0].desc icinde {count} olmali`);
      }
      const w = parsed.workspace ?? {};
      if (!w.cardHeadingTemplate?.includes('{country}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} cardHeadingTemplate icinde {country} olmali`);
      if (!w.portalsTemplate?.includes('{list}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} portalsTemplate icinde {list} olmali`);
      if (!w.guideBtnTemplate?.includes('{country}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} guideBtnTemplate icinde {country} olmali`);
      if (Object.keys(w.countryNames ?? {}).length !== 30) {
        errors.push(`[ULKE SAYI] tool-pages/${slug}/${f} countryNames icinde 30 ulke olmali`);
      }
    }
    if (slug === 'cover-letter-generator') {
      const w = parsed.workspace ?? {};
      if (!w.wcTemplate?.includes('{count}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} wcTemplate icinde {count} olmali`);
      if (!w.greetingTemplate?.includes('{manager}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} greetingTemplate icinde {manager} olmali`);
      for (const tok of ['{date}', '{greeting}', '{body}', '{thanks}', '{closing}', '{name}', '{contact}']) {
        if (!w.letterTemplate?.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} letterTemplate icinde ${tok} olmali`);
        }
      }
      for (const k of ['standard', 'entry', 'pivot', 'internal', 'cold']) {
        const b = w.bodies?.[k] ?? '';
        for (const tok of ['{role}', '{company}', '{skills}', '{win}', '{why}']) {
          if (!b.includes(tok)) {
            errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} bodies.${k} icinde ${tok} olmali`);
          }
        }
      }
      if (!parsed.guide?.practices?.[3]?.body?.includes('{tool}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} guide.practices[3].body icinde {tool} olmali`);
      }
    }
    if (slug === 'resume-summary-generator') {
      const w = parsed.workspace ?? {};
      if (!w.wcTemplate?.includes('{count}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} wcTemplate icinde {count} olmali`);
      if (!w.listJoin2Template?.includes('{a}') || !w.listJoin2Template?.includes('{b}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} listJoin2Template icinde {a}/{b} olmali`);
      }
      if (!w.listJoinManyTemplate?.includes('{head}') || !w.listJoinManyTemplate?.includes('{last}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} listJoinManyTemplate icinde {head}/{last} olmali`);
      }
      for (const key of ['expPivotWithYearsTemplate', 'expYearsTemplate', 'yearsOptWithTemplate']) {
        if (!w[key]?.includes('{years}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} ${key} icinde {years} olmali`);
      }
      for (const key of ['win1WithImpactTemplate', 'win2WithImpactTemplate', 'win3WithImpactTemplate']) {
        if (!w[key]?.includes('{impact}')) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} ${key} icinde {impact} olmali`);
      }
      for (const tok of ['{intro}', '{role}', '{exp}', '{skills}', '{win}']) {
        if (!w.cards?.[0]?.template?.includes(tok)) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} cards[0].template icinde ${tok} olmali`);
      }
      for (const tok of ['{role}', '{focused}', '{skills}', '{yearsOpt}', '{optimise}', '{win}']) {
        if (!w.cards?.[1]?.template?.includes(tok)) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} cards[1].template icinde ${tok} olmali`);
      }
      for (const tok of ['{organised}', '{role}', '{skills}', '{win}']) {
        if (!w.cards?.[2]?.template?.includes(tok)) errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} cards[2].template icinde ${tok} olmali`);
      }
      const b2 = parsed.guide?.compareItems?.[2]?.body ?? '';
      const i1 = b2.indexOf('{tool1}');
      const i2 = b2.indexOf('{tool2}');
      if (i1 === -1 || i2 === -1 || i2 < i1) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} guide.compareItems[2].body icinde {tool1} sonra {tool2} olmali`);
      }
    }
    if (slug === 'interview-cheat-sheet') {
      const w = parsed.workspace ?? {};
      if (!w.txtTitleTemplate?.includes('{company}') || !w.txtTitleTemplate?.includes('{role}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} txtTitleTemplate icinde {company}/{role} olmali`);
      }
      if (!w.txtWhenWhoTemplate?.includes('{when}') || !w.txtWhenWhoTemplate?.includes('{who}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} txtWhenWhoTemplate icinde {when}/{who} olmali`);
      }
      if (!w.txtCompNoticeTemplate?.includes('{comp}') || !w.txtCompNoticeTemplate?.includes('{notice}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} txtCompNoticeTemplate icinde {comp}/{notice} olmali`);
      }
    }
    if (slug === 'star-interview-builder') {
      const w = parsed.workspace ?? {};
      if (!w.timingTemplate?.includes('{words}') || !w.timingTemplate?.includes('{sec}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} timingTemplate icinde {words}/{sec} olmali`);
      }
      if (!w.wpmTemplate?.includes('{wpm}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} wpmTemplate icinde {wpm} olmali`);
      }
      if (!w.dlQuestionPrefix?.includes('{question}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} dlQuestionPrefix icinde {question} olmali`);
      }
      if (!parsed.guide?.bankBody?.includes('{tool}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} guide.bankBody icinde {tool} olmali`);
      }
    }
    if (slug === 'cash-runway-planner') {
      const w = parsed.workspace ?? {};
      if (!w.surplusStdTemplate?.includes('{amount}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} surplusStdTemplate icinde {amount} olmali`);
      }
      for (const tok of ['{burn}', '{weeks}', '{date}']) {
        if (!w.burnStdTemplate?.includes(tok)) {
          errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} burnStdTemplate icinde ${tok} olmali`);
        }
      }
      if (!w.surplusLeanTemplate?.includes('{amount}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} surplusLeanTemplate icinde {amount} olmali`);
      }
      if (!w.burnLeanTemplate?.includes('{burn}') || !w.burnLeanTemplate?.includes('{bonus}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} burnLeanTemplate icinde {burn}/{bonus} olmali`);
      }
      if (!w.bonusTemplate?.includes('{months}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} bonusTemplate icinde {months} olmali`);
      }
      if (!w.monthsValueTemplate?.includes('{months}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} monthsValueTemplate icinde {months} olmali`);
      }
      if (!w.rowLabelTemplate?.includes('{m}') || !w.rowLabelTemplate?.includes('{month}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} rowLabelTemplate icinde {m}/{month} olmali`);
      }
    }
    if (slug === 'remote-timezone-planner') {
      const w = parsed.workspace ?? {};
      if (!w.localSuffixTemplate?.includes('{tz}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} localSuffixTemplate icinde {tz} olmali`);
      }
      if (!w.durationOptionTemplate?.includes('{min}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} durationOptionTemplate icinde {min} olmali`);
      }
      if (!w.thMeTemplate?.includes('{city}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} thMeTemplate icinde {city} olmali`);
      }
      if (!w.replyIntroTemplate?.includes('{dur}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} replyIntroTemplate icinde {dur} olmali`);
      }
      if (Object.keys(w.zones ?? {}).length !== 17) {
        errors.push(`[ZONE SAYI] tool-pages/${slug}/${f} zones icinde 17 saat dilimi olmali`);
      }
    }
    if (slug === 'job-application-tracker') {
      const w = parsed.workspace ?? {};
      if (!w.followUpDueTemplate?.includes('{date}') || !w.followUpNextTemplate?.includes('{date}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} followUp template icinde {date} olmali`);
      }
      if (!w.toastRestoredTemplate?.includes('{count}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} toastRestoredTemplate icinde {count} olmali`);
      }
      if (!Array.isArray(w.csvHeader) || w.csvHeader.length !== 9) {
        errors.push(`[CSV] tool-pages/${slug}/${f} csvHeader 9 sutun olmali`);
      }
      if (!Array.isArray(w.demo) || w.demo.length !== 4) {
        errors.push(`[DEMO] tool-pages/${slug}/${f} demo 4 kart icermeli`);
      }
    }
    if (slug === 'job-scam-scanner') {
      const w = parsed.workspace ?? {};
      if (!w.reportTitleTemplate?.includes('{score}') || !w.reportTitleTemplate?.includes('{band}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} reportTitleTemplate icinde {score}/{band} olmali`);
      }
      if (!w.reportStatsTemplate?.includes('{crit}') || !w.reportStatsTemplate?.includes('{warn}') || !w.reportStatsTemplate?.includes('{pos}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} reportStatsTemplate icinde {crit}/{warn}/{pos} olmali`);
      }
      if (!w.cuePrefixTemplate?.includes('{match}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} cuePrefixTemplate icinde {match} olmali`);
      }
      if (!Array.isArray(w.rules) || w.rules.length !== 17) {
        errors.push(`[RULES] tool-pages/${slug}/${f} rules icinde 17 kural olmali`);
      }
    }
    if (slug === 'action-verb-finder') {
      const w = parsed.workspace ?? {};
      const validCats = new Set(['leadership','achievement','technical','analysis','communication','operations','creative','customer_sales']);
      if (!w.countTemplate?.includes('{count}') || !w.countSingleTemplate?.includes('{count}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} countTemplate icinde {count} olmali`);
      }
      if (!w.replacesTemplate?.includes('{text}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} replacesTemplate icinde {text} olmali`);
      }
      if (!parsed.guide?.nextBody?.includes('{tool}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} guide.nextBody icinde {tool} olmali`);
      }
      if (!Array.isArray(w.verbs) || w.verbs.length !== 80) {
        errors.push(`[VERBS] tool-pages/${slug}/${f} verbs icinde 80 fiil olmali`);
      } else {
        w.verbs.forEach((it, idx) => {
          if (!validCats.has(it.c)) {
            errors.push(`[CAT] tool-pages/${slug}/${f} verbs[${idx}].c gecersiz: ${it.c}`);
          }
        });
      }
    }
    if (slug === 'email-signature-vcard') {
      const w = parsed.workspace ?? {};
      if (!w.bytesTemplate?.includes('{bytes}')) {
        errors.push(`[PLACEHOLDER] tool-pages/${slug}/${f} bytesTemplate icinde {bytes} olmali`);
      }
      if (!Array.isArray(parsed.guide?.whereItems) || parsed.guide.whereItems.length !== 2) {
        errors.push(`[GUIDE] tool-pages/${slug}/${f} guide.whereItems 2 madde icermeli`);
      }
    }
  });
}

if (!fs.existsSync(DIST)) {
  errors.push('[DIST YOK] Once npm run build calistirin.');
} else {
  const walk = (d) =>
    fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
      const p = path.join(d, e.name);
      return e.isDirectory() ? walk(p) : [p];
    });

  const htmlFiles = walk(DIST).filter(
    (f) => f.endsWith('.html') && !/404\.html$|yandex_.*\.html$/i.test(path.basename(f))
  );

  const pageInfo = new Map();
  const getAttr = (tag, name) => {
    const m = tag.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
    return m ? (m[1] ?? m[2]) : null;
  };

  for (const f of htmlFiles) {
    const rel = path.relative(DIST, f).split(path.sep).join('/');
    const route = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');
    const url = `${ORIGIN}${route}`;
    const html = fs.readFileSync(f, 'utf8');
    const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? '';
    const lang = getAttr(htmlTag, 'lang');
    const dir = getAttr(htmlTag, 'dir');
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
    const links = head.match(/<link\b[^>]*>/gi) ?? [];
    let canonical = null;
    const alternates = [];
    const seenCodes = new Set();

    for (const tag of links) {
      const relAttr = (getAttr(tag, 'rel') ?? '').toLowerCase();
      if (relAttr === 'canonical') canonical = getAttr(tag, 'href');
      if (relAttr === 'alternate' && getAttr(tag, 'hreflang')) {
        const hl = getAttr(tag, 'hreflang');
        const href = getAttr(tag, 'href');
        if (seenCodes.has(hl)) errors.push(`[DUPLICATE HREFLANG] ${route}: ${hl}`);
        seenCodes.add(hl);
        alternates.push({ hreflang: hl, href });
      }
    }

    if (html.includes('\uFFFD')) errors.push(`[HTML U+FFFD] ${route}`);
    if (route.startsWith('/ar/') && dir !== 'rtl') errors.push(`[HTML RTL EKSIK] ${route}`);
    if (!route.startsWith('/ar/') && lang === 'ar') errors.push(`[YANLIS AR LANG] ${route}`);
    if (/\/(contact|privacy-policy)\/$/.test(route) && !html.includes('hello@easycvlab.com')) {
      errors.push(`[EMAIL EKSIK] ${route}`);
    }

    const ldRx = /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = ldRx.exec(html)) !== null) {
      try {
        JSON.parse(m[1]);
      } catch (e) {
        errors.push(`[JSON-LD] ${route}: ${e.message}`);
      }
    }

    pageInfo.set(url, { route, lang, dir, canonical, alternates });
  }

  let hreflangPageCount = 0;
  for (const [url, info] of pageInfo.entries()) {
    if (info.alternates.length === 0) continue;
    hreflangPageCount++;

    const selfAlt = info.alternates.find((a) => a.hreflang === info.lang);
    if (!selfAlt || selfAlt.href !== info.canonical) {
      errors.push(`[SELF HREFLANG HATASI] ${info.route} canonical=${info.canonical}`);
    }

    const xDef = info.alternates.find((a) => a.hreflang === 'x-default');
    if (!xDef || !pageInfo.has(xDef.href)) {
      errors.push(`[X-DEFAULT HATASI] ${info.route}`);
    }

    for (const alt of info.alternates) {
      if (alt.hreflang === 'x-default') continue;
      const target = pageInfo.get(alt.href);
      if (!target) {
        errors.push(`[HREFLANG 404] ${info.route} -> ${alt.hreflang}: ${alt.href}`);
        continue;
      }
      if (target.lang !== alt.hreflang) {
        errors.push(`[HREFLANG LANG UYUSMAZLIK] ${info.route} -> ${alt.href} (html lang=${target.lang})`);
      }
      const back = target.alternates.find((b) => b.hreflang === info.lang && b.href === url);
      if (!back) {
        errors.push(`[NO RETURN TAG] ${info.route} -> ${alt.hreflang} (${alt.href})`);
      }
    }
  }

  for (const loc of activeLocales) {
    const u = `${ORIGIN}${loc === 'en' ? '/' : `/${loc}/`}`;
    const info = pageInfo.get(u);
    if (!info || info.alternates.length !== activeLocales.length + 1) {
      errors.push(`[HOME HREFLANG SAYI] ${u} -> ${info?.alternates.length ?? 'YOK'} (beklenen ${activeLocales.length + 1})`);
    }
  }
  for (const loc of activeToolLocales) {
    const u = `${ORIGIN}${loc === 'en' ? '/tools/' : `/${loc}/tools/`}`;
    const info = pageInfo.get(u);
    if (!info || info.alternates.length !== activeToolLocales.length + 1) {
      errors.push(`[TOOLS HREFLANG SAYI] ${u} -> ${info?.alternates.length ?? 'YOK'} (beklenen ${activeToolLocales.length + 1})`);
    }
  }
  for (const slug of LEGAL_SLUGS) {
    for (const loc of activeLegalLocales) {
      const u = `${ORIGIN}${loc === 'en' ? `/${slug}/` : `/${loc}/${slug}/`}`;
      const info = pageInfo.get(u);
      if (!info || info.alternates.length !== activeLegalLocales.length + 1) {
        errors.push(`[LEGAL HREFLANG SAYI] ${u} -> ${info?.alternates.length ?? 'YOK'} (beklenen ${activeLegalLocales.length + 1})`);
      }
    }
  }
  for (const slug of HUB_SLUGS) {
    for (const loc of activeHubLocales) {
      const u = `${ORIGIN}${loc === 'en' ? `/${slug}/` : `/${loc}/${slug}/`}`;
      const info = pageInfo.get(u);
      if (!info || info.alternates.length !== activeHubLocales.length + 1) {
        errors.push(`[HUB HREFLANG SAYI] ${u} -> ${info?.alternates.length ?? 'YOK'} (beklenen ${activeHubLocales.length + 1})`);
      }
    }
  }
  for (const slug of LOCALIZED_TOOL_SLUGS) {
    const locs = activeToolPageLocales[slug] ?? [];
    for (const loc of locs) {
      const u = `${ORIGIN}${loc === 'en' ? `/tools/${slug}/` : `/${loc}/tools/${slug}/`}`;
      const info = pageInfo.get(u);
      if (!info || info.alternates.length !== locs.length + 1) {
        errors.push(`[TOOL PAGE HREFLANG SAYI] ${u} -> ${info?.alternates.length ?? 'YOK'} (beklenen ${locs.length + 1})`);
      }
    }
  }

  const smPath = path.join(DIST, 'sitemap-0.xml');
  const smCount = fs.existsSync(smPath)
    ? (fs.readFileSync(smPath, 'utf8').match(/<loc>/g) ?? []).length
    : 0;

  console.log('=== EASYCVLAB I18N & HREFLANG AUDIT ===');
  console.log(`Ana sayfa dilleri      : ${activeLocales.length} (${activeLocales.join(', ')})`);
  console.log(`Tools hub dilleri      : ${activeToolLocales.length} (${activeToolLocales.join(', ')})`);
  console.log(`Legal/Trust dilleri    : ${activeLegalLocales.length} (${activeLegalLocales.join(', ')})`);
  console.log(`Kategori hub dilleri   : ${activeHubLocales.length} (${activeHubLocales.join(', ')})`);
  for (const slug of LOCALIZED_TOOL_SLUGS) {
    const locs = activeToolPageLocales[slug] ?? [];
    console.log(`Arac (${slug}): ${locs.length} (${locs.join(', ')})`);
  }
  console.log(`Taranan HTML sayfa     : ${pageInfo.size}`);
  console.log(`Sitemap URL sayisi     : ${smCount}`);
  console.log(`Hreflang iceren sayfa  : ${hreflangPageCount}`);
  console.log(`HATA                   : ${errors.length}`);
  console.log(`UYARI                  : ${warnings.length}`);
}

if (warnings.length) {
  console.log('\n--- UYARILAR ---');
  warnings.forEach((w) => console.log('  ' + w));
}
if (errors.length) {
  console.log('\n--- HATALAR ---');
  errors.forEach((e) => console.log('  ' + e));
  process.exitCode = 1;
} else {
  console.log('\nMUKEMMEL: Tum diller, karakterler ve hreflang eslesmeleri %100 hatasiz!');
}