export type LocalizedToolSlug =
  | 'cv-photo-cropper'
  | 'salary-to-hourly-converter'
  | 'global-gpa-converter'
  | 'ats-keyword-matcher';

export interface PhotoCropperPresetText {
  optionLabel: string;
  mmLabel: string;
  note: string;
}

export interface PhotoCropperMessages {
  code: string;
  slug: 'cv-photo-cropper';
  meta: {
    title: string;
    description: string;
    heading: string;
    summary: string;
    breadcrumbLabel: string;
    privacyNote: string;
    nextStepHeading: string;
    schemaName: string;
    schemaDescription: string;
  };
  nextSteps: {
    key: 'pdf-dossier-merger' | 'country-cv-checklist' | 'email-signature-vcard';
    title: string;
    desc: string;
  }[];
  workspace: {
    presetLabel: string;
    presets: Record<'de' | 'jp' | 'eu' | 'li' | 'us', PhotoCropperPresetText>;
    uploadBtn: string;
    sampleBtn: string;
    zoomLabel: string;
    panXLabel: string;
    panYLabel: string;
    brightLabel: string;
    contrastLabel: string;
    guideToggleLabel: string;
    bwLabel: string;
    formatLabel: string;
    formatJpg: string;
    formatPng: string;
    downloadBtn: string;
    resetBtn: string;
    previewHeading: string;
    overlayNote: string;
    overlayNever: string;
    sampleCanvasLabel: string;
    errDecode: string;
    errNoImage: string;
    dlStatusTemplate: string;
  };
  guide: {
    tableHeading: string;
    thMarket: string;
    thNorm: string;
    thSize: string;
    markets: {
      us: string;
      ca: string;
      uk: string;
      ie: string;
      au: string;
      de: string;
      jp: string;
      ch: string;
      ae: string;
      euRegional: string;
    };
    row1Norm: string;
    row1Size: string;
    row2Norm: string;
    row2Size: string;
    row3Norm: string;
    row3Size: string;
    row4Norm: string;
    row4Size: string;
    tipsHeading: string;
    tips: { lead: string; body: string }[];
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
}

export interface SalaryConverterMessages {
  code: string;
  slug: 'salary-to-hourly-converter';
  meta: {
    title: string;
    description: string;
    heading: string;
    summary: string;
    breadcrumbLabel: string;
    privacyNote: string;
    nextStepHeading: string;
    schemaName: string;
    schemaDescription: string;
  };
  nextSteps: {
    key: 'job-offer-comparator' | 'freelance-rate-calculator' | 'notice-period-calculator';
    title: string;
    desc: string;
  }[];
  workspace: {
    currencyLabel: string;
    periodLabel: string;
    periods: {
      annual: string;
      monthly: string;
      biweekly: string;
      semimonthly: string;
      weekly: string;
      daily: string;
      hourly: string;
    };
    amountLabel: string;
    hoursLabel: string;
    daysLabel: string;
    weeksLabel: string;
    taxLabel: string;
    taxNote: string;
    rowLabels: {
      annual: string;
      monthly: string;
      semimonthly: string;
      biweekly: string;
      weekly: string;
      daily: string;
      hourly: string;
    };
    takeHomeLabel: string;
    basisTemplate: string;
  };
  guide: {
    sections: { heading: string; body: string }[];
  };
}

export interface GpaConverterMessages {
  code: string;
  slug: 'global-gpa-converter';
  meta: {
    title: string;
    description: string;
    heading: string;
    summary: string;
    breadcrumbLabel: string;
    privacyNote: string;
    nextStepHeading: string;
    schemaName: string;
    schemaDescription: string;
  };
  nextSteps: {
    key: 'germany-cv-format' | 'pdf-dossier-merger' | 'country-cv-checklist';
    title: string;
    desc: string;
  }[];
  workspace: {
    systemLabel: string;
    systems: {
      us4: string;
      pct: string;
      de: string;
      fr: string;
      in: string;
      custom: string;
    };
    scoreLabel: string;
    hints: {
      us4: string;
      pct: string;
      de: string;
      fr: string;
      in: string;
      custom: string;
    };
    indiaMultLabel: string;
    indiaMult95: string;
    indiaMult10: string;
    customMaxLabel: string;
    customMinPassLabel: string;
    formulaBoxTitle: string;
    disclaimerLead: string;
    disclaimerBody: string;
    table: {
      thUs: string;
      thPct: string;
      thDe: string;
      thUk: string;
      thFr: string;
      thIn: string;
    };
    germanBands: {
      sehrGut: string;
      gut: string;
      befriedigend: string;
      ausreichend: string;
      below: string;
    };
    ukBands: {
      firstMain: string;
      firstSub: string;
      upperMain: string;
      upperSub: string;
      lowerMain: string;
      lowerSub: string;
      thirdMain: string;
      thirdSub: string;
      belowMain: string;
      belowSub: string;
    };
    frBands: {
      tresBien: string;
      bien: string;
      assezBien: string;
      passable: string;
      below: string;
    };
    usBandTemplate: string;
    directDeTemplate: string;
    cards: {
      deTitle: string;
      usTitle: string;
      pctTitle: string;
      pctSub: string;
      ukTitle: string;
      frTitle: string;
      inTitleTemplate: string;
      inSub: string;
    };
  };
  guide: {
    formulaHeading: string;
    formulaBody: string;
    formulaExpr: string;
    cvHeading: string;
    cvBody: string;
  };
}

export interface AtsMatcherMessages {
  code: string;
  slug: 'ats-keyword-matcher';
  meta: {
    title: string;
    description: string;
    heading: string;
    summary: string;
    breadcrumbLabel: string;
    privacyNote: string;
    nextStepHeading: string;
    schemaName: string;
    schemaDescription: string;
  };
  nextSteps: {
    key: 'pdf-ats-simulator' | 'action-verb-finder' | 'cv-readability-checker';
    title: string;
    desc: string;
  }[];
  workspace: {
    jdLabel: string;
    jdPlaceholder: string;
    cvLabel: string;
    cvPlaceholder: string;
    analyzeBtn: string;
    sampleBtn: string;
    clearBtn: string;
    errShort: string;
    scoreHeading: string;
    scoreStrong: string;
    scoreModerate: string;
    scoreLow: string;
    checksHeading: string;
    passTag: string;
    checkTag: string;
    missingHeading: string;
    copyAllBtn: string;
    copiedAllBtn: string;
    copiedChip: string;
    chipTitle: string;
    missingHint: string;
    missingEmpty: string;
    matchedHeading: string;
    matchedHint: string;
    matchedEmpty: string;
    checkWordCount: string;
    wordCountDetail: string;
    checkEmail: string;
    emailPass: string;
    emailFail: string;
    checkMetrics: string;
    metricsDetail: string;
    checkSections: string;
    sectionsDetail: string;
    stopWords: string[];
    metricUnits: string[];
    sectionKeywords: {
      experience: string[];
      education: string[];
      skills: string[];
    };
    sampleJd: string;
    sampleCv: string;
  };
  guide: {
    howHeading: string;
    howBody: string;
    tipsHeading: string;
    tips: { lead: string; body: string }[];
    verbToolText: string;
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
}