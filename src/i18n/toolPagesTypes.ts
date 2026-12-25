export type LocalizedToolSlug =
  | 'cv-photo-cropper'
  | 'salary-to-hourly-converter'
  | 'global-gpa-converter'
  | 'ats-keyword-matcher'
  | 'pdf-ats-simulator'
  | 'notice-period-calculator'
  | 'job-offer-comparator'
  | 'cv-readability-checker'
  | 'pdf-dossier-merger'
  | 'freelance-rate-calculator'
  | 'resignation-letter-generator'
  | 'country-cv-checklist'
  | 'country-cv-comparator'
  | 'cover-letter-generator'
  | 'resume-summary-generator'
  | 'interview-cheat-sheet'
  | 'star-interview-builder'
  | 'job-scam-scanner'
  | 'action-verb-finder'
  | 'email-signature-vcard';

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

export interface PdfAtsSimulatorMessages {
  code: string;
  slug: 'pdf-ats-simulator';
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
    key: 'ats-keyword-matcher' | 'cv-readability-checker' | 'pdf-dossier-merger';
    title: string;
    desc: string;
  }[];
  workspace: {
    dropHeading: string;
    dropHint: string;
    chooseBtn: string;
    sampleBtn: string;
    resetBtn: string;
    parsingStatus: string;
    kpiScoreLabel: string;
    kpiPagesLabel: string;
    kpiWordsLabel: string;
    kpiCharsTemplate: string;
    kpiLayoutLabel: string;
    kpiLayoutNoteDefault: string;
    layoutScannedTitle: string;
    layoutScannedNote: string;
    layoutMultiColTitle: string;
    layoutMultiColNoteTemplate: string;
    layoutCleanTitle: string;
    layoutCleanNote: string;
    checksHeading: string;
    tagPass: string;
    tagWarn: string;
    tagFail: string;
    humanHeading: string;
    humanSubDefault: string;
    prevBtn: string;
    nextBtn: string;
    botHeading: string;
    botSub: string;
    copyBtn: string;
    copiedBtn: string;
    dlBtn: string;
    pageHeaderTemplate: string;
    noTextFallback: string;
    checkScanTitle: string;
    checkScanFail: string;
    checkScanPass: string;
    checkColTitle: string;
    checkColWarn: string;
    checkColPass: string;
    checkEmailTitle: string;
    checkEmailPass: string;
    checkEmailFail: string;
    checkPhoneTitle: string;
    checkPhonePass: string;
    checkPhoneWarn: string;
    checkSectionsTitle: string;
    checkSectionsDetail: string;
    summaryBonusNote: string;
    checkGlyphsTitle: string;
    checkGlyphsPass: string;
    checkGlyphsWarn: string;
    errNotPdf: string;
    errPassword: string;
    errReadTemplate: string;
    sectionKeywords: {
      experience: string[];
      education: string[];
      skills: string[];
      summary: string[];
    };
  };
  guide: {
    whyHeading: string;
    whyP1: string;
    whyP2: string;
    checksHeading: string;
    checkItems: { lead: string; body: string }[];
    fixHeading: string;
    fixItems: string[];
    matcherToolText: string;
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
}

export interface NoticePeriodMessages {
  code: string;
  slug: 'notice-period-calculator';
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
    key: 'resignation-letter-generator' | 'salary-to-hourly-converter' | 'job-offer-comparator';
    title: string;
    desc: string;
  }[];
  workspace: {
    startDateLabel: string;
    presetLabel: string;
    presets: {
      d14: string;
      d30: string;
      m1: string;
      d42: string;
      m2: string;
      m3: string;
      custom: string;
    };
    customDaysLabel: string;
    adjustWeekendLabel: string;
    finalDayHeading: string;
    endNoteShiftedTemplate: string;
    endNoteDefault: string;
    calDaysLabel: string;
    workDaysLabel: string;
    nextStartLabel: string;
    disclaimerTemplate: string;
    resignationToolText: string;
  };
  guide: {
    sections: { heading: string; body: string }[];
  };
}

export interface JobOfferComparatorMessages {
  code: string;
  slug: 'job-offer-comparator';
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
    key: 'salary-to-hourly-converter' | 'notice-period-calculator' | 'freelance-rate-calculator';
    title: string;
    desc: string;
  }[];
  workspace: {
    currencyLabel: string;
    sampleBtn: string;
    copyBtn: string;
    copiedBtn: string;
    winnerHeading: string;
    kpiNetLabel: string;
    kpiHourlyLabel: string;
    kpiCommuteHrsLabel: string;
    kpiCommuteCostLabel: string;
    hourlyUnit: string;
    hoursUnit: string;
    shortHourUnit: string;
    defaultAName: string;
    defaultBName: string;
    sampleAName: string;
    sampleBName: string;
    fallbackOfferTemplate: string;
    ariaALabel: string;
    ariaBLabel: string;
    fields: {
      base: string;
      bonus: string;
      equity: string;
      match: string;
      benefits: string;
      pto: string;
      hours: string;
      office: string;
      commuteMin: string;
      commuteCost: string;
    };
    barsHeading: string;
    barGross: string;
    barNet: string;
    barHourly: string;
    barHours: string;
    disclaimer: string;
    tiedHeadline: string;
    tiedSub: string;
    clearWinnerHeadline: string;
    clearWinnerSub: string;
    tradeoffHeadline: string;
    tradeoffSub: string;
    summaryHeaderTemplate: string;
    summaryLineTemplate: string;
  };
  guide: {
    howHeading: string;
    howBody: string;
    factorsHeading: string;
    factors: { lead: string; body: string }[];
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
}

export interface CvReadabilityMessages {
  code: string;
  slug: 'cv-readability-checker';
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
    key: 'ats-keyword-matcher' | 'action-verb-finder' | 'pdf-ats-simulator';
    title: string;
    desc: string;
  }[];
  workspace: {
    inputLabel: string;
    inputPlaceholder: string;
    analyzeBtn: string;
    sampleBtn: string;
    clearBtn: string;
    errShort: string;
    passTag: string;
    improveTag: string;
    wordCountLabel: string;
    wordCountGood: string;
    wordCountShort: string;
    wordCountLong: string;
    pagesLabel: string;
    pagesValueTemplate: string;
    pagesNote: string;
    readTimeLabel: string;
    readTimeTemplate: string;
    readTimeNote: string;
    metricsLabel: string;
    metricsGood: string;
    metricsLow: string;
    pronounsTitle: string;
    pronounsPass: string;
    pronounsFoundTemplate: string;
    weakTitle: string;
    weakPass: string;
    weakFoundTemplate: string;
    denseTitle: string;
    densePass: string;
    denseFoundTemplate: string;
    buzzTitle: string;
    buzzPass: string;
    buzzFound: string;
    weakOpeners: string[];
    buzzwords: string[];
    pronouns: string[];
    metricUnits: string[];
    sampleCv: string;
  };
  guide: {
    stageHeading: string;
    stages: { lead: string; body: string }[];
    whyHeading: string;
    whyBody: string;
    verbToolText: string;
  };
}

export interface PdfDossierMergerMessages {
  code: string;
  slug: 'pdf-dossier-merger';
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
    key: 'pdf-ats-simulator' | 'country-cv-checklist' | 'cover-letter-generator';
    title: string;
    desc: string;
  }[];
  workspace: {
    dropHeading: string;
    dropHint: string;
    selectBtn: string;
    queueHeading: string;
    clearAllBtn: string;
    emptyText: string;
    settingsHeading: string;
    filenameLabel: string;
    limitLabel: string;
    limits: {
      m2: string;
      m5: string;
      m10: string;
      m0: string;
    };
    pageSizeLabel: string;
    pageSizes: {
      a4: string;
      letter: string;
      fit: string;
    };
    imgQualityLabel: string;
    imgQualities: {
      balanced: string;
      compact: string;
      original: string;
    };
    imgQualityHint: string;
    totalSizeLabel: string;
    totalPagesLabel: string;
    limitEmpty: string;
    limitNone: string;
    limitUnderTemplate: string;
    limitOverTemplate: string;
    mergeBtn: string;
    mergingBtn: string;
    itemMetaTemplate: string;
    pageSingular: string;
    pagePlural: string;
    upBtn: string;
    downBtn: string;
    removeBtn: string;
    errUnsupportedTemplate: string;
    errLoadTemplate: string;
    errMergeTemplate: string;
    resultTemplate: string;
    resultOverCapTemplate: string;
  };
  guide: {
    whyHeading: string;
    whyBody: string;
    orderHeading: string;
    orderItems: { lead: string; body: string }[];
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
}

export interface FreelanceRateMessages {
  code: string;
  slug: 'freelance-rate-calculator';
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
    key: 'job-offer-comparator' | 'cash-runway-planner' | 'salary-to-hourly-converter';
    title: string;
    desc: string;
  }[];
  workspace: {
    currencyLabel: string;
    takeHomeLabel: string;
    overheadLabel: string;
    overheadHint: string;
    taxLabel: string;
    unpaidLabel: string;
    hoursLabel: string;
    billableLabel: string;
    billableHint: string;
    minHourHeading: string;
    minHourSub: string;
    dayRateHeading: string;
    dayRateSub: string;
    monthlyHeading: string;
    monthlySub: string;
    breakdownHeading: string;
    revLabel: string;
    outRevNoteTemplate: string;
    bhrsLabel: string;
    outBhrsTemplate: string;
    outBhrsNoteTemplate: string;
    hourlyTemplate: string;
    ladderHeading: string;
    ladderTiers: {
      label: string;
      note: string;
    }[];
    disclaimer: string;
  };
  guide: {
    formulaHeading: string;
    formulaBody: string;
    eq1: string;
    eq2: string;
    utilHeading: string;
    utilBody: string;
  };
}

export interface ResignationLetterMessages {
  code: string;
  slug: 'resignation-letter-generator';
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
    key: 'notice-period-calculator' | 'job-offer-comparator' | 'salary-to-hourly-converter';
    title: string;
    desc: string;
  }[];
  workspace: {
    toneLabel: string;
    tones: {
      standard: string;
      grateful: string;
      short: string;
      growth: string;
      immediate: string;
    };
    nameLabel: string;
    namePlaceholder: string;
    titleLabel: string;
    titlePlaceholder: string;
    managerLabel: string;
    managerPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    lastDayLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    handoffLabel: string;
    previewHeading: string;
    copyBtn: string;
    copiedBtn: string;
    dlBtn: string;
    placeholderName: string;
    placeholderTitle: string;
    placeholderManager: string;
    placeholderCompany: string;
    placeholderLastDay: string;
    greetingTemplate: string;
    closing: string;
    handoffTemplate: string;
    letterTemplate: string;
    bodies: {
      standard: string;
      grateful: string;
      short: string;
      growth: string;
      immediate: string;
    };
  };
  guide: {
    noticesHeading: string;
    notices: { lead: string; body: string }[];
    leaveOutHeading: string;
    leaveOutBody: string;
  };
}

export interface CountryChecklistMessages {
  code: string;
  slug: 'country-cv-checklist';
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
    key: 'country-cv-comparator' | 'pdf-ats-simulator' | 'cv-photo-cropper';
    title: string;
    desc: string;
  }[];
  workspace: {
    selectLabel: string;
    readinessLabel: string;
    countTemplate: string;
    headingTemplate: string;
    headingDefault: string;
    resetBtn: string;
    guideLinkText: string;
    dataNotice: string;
    statDocName: string;
    statLength: string;
    statPhoto: string;
    statPaperDates: string;
    basePaperLabel: string;
    basePaperNote: string;
    baseDateLabel: string;
    baseDateNote: string;
    baseLengthLabel: string;
    baseLengthNote: string;
    statusLabels: {
      Required: string;
      Avoid: string;
      Optional: string;
      Recommended: string;
      Conditional: string;
      Varies: string;
    };
    countryNames: Record<string, string>;
  };
  guide: {
    whyHeading: string;
    whyBody: string;
    rulesHeading: string;
    rules: { lead: string; body: string }[];
    atsToolText: string;
    faqHeading: string;
    faqs: { q: string; a: string }[];
    comparatorToolText: string;
  };
}

export interface CountryComparatorMessages {
  code: string;
  slug: 'country-cv-comparator';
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
    key: 'country-cv-checklist' | 'cv-photo-cropper' | 'pdf-dossier-merger';
    title: string;
    desc: string;
  }[];
  workspace: {
    countryALabel: string;
    countryBLabel: string;
    swapBtn: string;
    quickPairsLabel: string;
    quickPairs: {
      usDe: string;
      ukJp: string;
      caAu: string;
      aeSa: string;
      inPl: string;
      brPt: string;
    };
    statTotalLabel: string;
    statDiffLabel: string;
    statSameLabel: string;
    thStandard: string;
    thCountryA: string;
    thCountryB: string;
    thStatus: string;
    fields: {
      region: string;
      docName: string;
      length: string;
      photo: string;
      paper: string;
      date: string;
      personal: string;
    };
    badgeMatch: string;
    badgeAdjust: string;
    tagA: string;
    tagB: string;
    cardHeadingTemplate: string;
    notesHeading: string;
    portalsTemplate: string;
    guideBtnTemplate: string;
    dataNotice: string;
    statusLabels: {
      Required: string;
      Avoid: string;
      Optional: string;
      Recommended: string;
      Conditional: string;
      Varies: string;
    };
    countryNames: Record<string, string>;
  };
  guide: {
    trapsHeading: string;
    traps: { lead: string; body: string }[];
  };
}

export interface CoverLetterMessages {
  code: string;
  slug: 'cover-letter-generator';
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
    key: 'country-cv-checklist' | 'ats-keyword-matcher' | 'pdf-dossier-merger';
    title: string;
    desc: string;
  }[];
  workspace: {
    templateLabel: string;
    templates: {
      standard: string;
      entry: string;
      pivot: string;
      internal: string;
      cold: string;
    };
    nameLabel: string;
    namePlaceholder: string;
    managerLabel: string;
    managerPlaceholder: string;
    roleLabel: string;
    rolePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    skillsLabel: string;
    skillsPlaceholder: string;
    winLabel: string;
    winPlaceholder: string;
    whyLabel: string;
    whyPlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    previewHeading: string;
    wcDefault: string;
    wcTemplate: string;
    copyBtn: string;
    copiedBtn: string;
    dlBtn: string;
    placeholderName: string;
    placeholderManager: string;
    placeholderRole: string;
    placeholderCompany: string;
    placeholderSkills: string;
    placeholderWin: string;
    placeholderWhy: string;
    placeholderContact: string;
    greetingTemplate: string;
    thanks: string;
    closing: string;
    letterTemplate: string;
    bodies: {
      standard: string;
      entry: string;
      pivot: string;
      internal: string;
      cold: string;
    };
  };
  guide: {
    practicesHeading: string;
    practices: { lead: string; body: string }[];
    checklistToolText: string;
  };
}

export interface ResumeSummaryMessages {
  code: string;
  slug: 'resume-summary-generator';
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
    key: 'cv-readability-checker' | 'ats-keyword-matcher' | 'action-verb-finder';
    title: string;
    desc: string;
  }[];
  workspace: {
    roleLabel: string;
    rolePlaceholder: string;
    levelLabel: string;
    levels: {
      entry: string;
      early: string;
      mid: string;
      senior: string;
      pivot: string;
    };
    yearsLabel: string;
    yearsPlaceholder: string;
    skillsLabel: string;
    skillsPlaceholder: string;
    impactLabel: string;
    impactPlaceholder: string;
    styleLabel: string;
    styles: {
      us: string;
      uk: string;
    };
    generateBtn: string;
    sampleBtn: string;
    copyBtn: string;
    copiedBtn: string;
    wcTemplate: string;
    placeholderRole: string;
    defaultSkills: string;
    commaSep: string;
    listJoin2Template: string;
    listJoinManyTemplate: string;
    headingUs: string;
    headingUk: string;
    focusedUs: string;
    focusedUk: string;
    optimiseUs: string;
    optimiseUk: string;
    organisedUs: string;
    organisedUk: string;
    introEntry: string;
    introPivot: string;
    introSenior: string;
    introDefault: string;
    expEntry: string;
    expPivotWithYearsTemplate: string;
    expPivotNoYears: string;
    expYearsTemplate: string;
    defaultYearsSenior: string;
    defaultYearsEarly: string;
    defaultYearsMid: string;
    yearsOptWithTemplate: string;
    yearsOptEmpty: string;
    win1WithImpactTemplate: string;
    win1Default: string;
    win2WithImpactTemplate: string;
    win2Default: string;
    win3WithImpactTemplate: string;
    win3Default: string;
    cards: {
      label: string;
      badge: string;
      template: string;
    }[];
    sampleRole: string;
    sampleYears: string;
    sampleSkills: string;
    sampleImpact: string;
  };
  guide: {
    strongHeading: string;
    strongBody: string;
    compareHeading: string;
    compareItems: { lead: string; body: string }[];
    readabilityToolText: string;
    matcherToolText: string;
  };
}

export interface InterviewCheatSheetMessages {
  code: string;
  slug: 'interview-cheat-sheet';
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
    key: 'star-interview-builder' | 'job-offer-comparator' | 'job-application-tracker';
    title: string;
    desc: string;
  }[];
  workspace: {
    editHeading: string;
    sampleBtn: string;
    clearBtn: string;
    companyLabel: string;
    roleLabel: string;
    whenLabel: string;
    whenPlaceholder: string;
    whoLabel: string;
    whoPlaceholder: string;
    pitchLabel: string;
    researchLabel: string;
    storiesHeading: string;
    s1Placeholder: string;
    s2Placeholder: string;
    s3Placeholder: string;
    compLabel: string;
    compPlaceholder: string;
    noticeLabel: string;
    noticePlaceholder: string;
    questionsLabel: string;
    qChips: {
      chip: string;
      text: string;
    }[];
    toolbarNote: string;
    copyBtn: string;
    copiedBtn: string;
    dlBtn: string;
    printBtn: string;
    sheetEyebrow: string;
    previewTitleDefault: string;
    previewCompanyFallback: string;
    previewRoleFallback: string;
    previewWhenFallback: string;
    previewWhoFallback: string;
    previewPitchHeading: string;
    previewPitchFallback: string;
    previewResearchHeading: string;
    previewResearchFallback: string;
    previewStoriesHeading: string;
    previewStoryFallback: string;
    previewCompHeading: string;
    previewCompFallback: string;
    previewNoticeHeading: string;
    previewNoticeFallback: string;
    previewQuestionsHeading: string;
    previewQuestionsFallback: string;
    txtTitleTemplate: string;
    txtWhenWhoTemplate: string;
    txtPitchHeading: string;
    txtResearchHeading: string;
    txtStoriesHeading: string;
    txtCompNoticeTemplate: string;
    txtQuestionsHeading: string;
    sample: {
      company: string;
      role: string;
      when: string;
      who: string;
      pitch: string;
      research: string;
      s1: string;
      s2: string;
      s3: string;
      comp: string;
      notice: string;
      questions: string;
    };
  };
  guide: {
    sections: {
      heading: string;
      body: string;
    }[];
  };
}

export interface StarInterviewMessages {
  code: string;
  slug: 'star-interview-builder';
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
    key: 'interview-cheat-sheet' | 'remote-timezone-planner' | 'job-application-tracker';
    title: string;
    desc: string;
  }[];
  workspace: {
    speechLang: string;
    promptLabel: string;
    prompts: {
      conflict: string;
      deadline: string;
      mistake: string;
      lead: string;
      improve: string;
    };
    sLabel: string;
    sPlaceholder: string;
    tLabel: string;
    tPlaceholder: string;
    aLabel: string;
    aPlaceholder: string;
    rLabel: string;
    rPlaceholder: string;
    sampleBtn: string;
    clearBtn: string;
    scriptHeading: string;
    timingDefault: string;
    timingTemplate: string;
    copyBtn: string;
    copiedBtn: string;
    dlBtn: string;
    dlQuestionPrefix: string;
    dlQuestionFallback: string;
    fallbackS: string;
    fallbackT: string;
    fallbackA: string;
    fallbackR: string;
    timerHeading: string;
    timerSub: string;
    zoneReady: string;
    zoneBuilding: string;
    zoneSweet: string;
    zoneWrap: string;
    startBtn: string;
    pauseBtn: string;
    resumeBtn: string;
    resetBtn: string;
    scale0: string;
    scale60: string;
    scale120: string;
    scale150: string;
    voiceHeading: string;
    voiceSupportDefault: string;
    voiceUnavailable: string;
    voicePermissionErr: string;
    voiceStartErr: string;
    voiceStartBtn: string;
    voiceStopBtn: string;
    wpmHeading: string;
    wpmTemplate: string;
    wpmTarget: string;
    fillersHeading: string;
    fillersPlaceholder: string;
    fillersNone: string;
    listeningText: string;
    fillers: string[];
    sample: {
      s: string;
      t: string;
      a: string;
      r: string;
    };
  };
  guide: {
    ruleHeading: string;
    ruleBody: string;
    bankHeading: string;
    bankBody: string;
    cheatSheetToolText: string;
    faqHeading: string;
    faqs: {
      q: string;
      a: string;
    }[];
  };
}

export interface CashRunwayMessages {
  code: string;
  slug: 'cash-runway-planner';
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
    key: 'freelance-rate-calculator' | 'notice-period-calculator' | 'ats-keyword-matcher';
    title: string;
    desc: string;
  }[];
  workspace: {
    currencyLabel: string;
    savingsLabel: string;
    severanceLabel: string;
    essentialsLabel: string;
    essentialsHint: string;
    optionalLabel: string;
    optionalHint: string;
    incomeLabel: string;
    leanCutLabel: string;
    stdHeading: string;
    leanHeading: string;
    chartHeading: string;
    legendStd: string;
    legendLean: string;
    disclaimer: string;
    sustainableLabel: string;
    surplusStdTemplate: string;
    burnStdTemplate: string;
    surplusLeanTemplate: string;
    burnLeanTemplate: string;
    bonusTemplate: string;
    monthsValueTemplate: string;
    rowLabelTemplate: string;
  };
  guide: {
    whyHeading: string;
    whyBody: string;
    milestonesHeading: string;
    milestones: {
      lead: string;
      body: string;
    }[];
  };
}

export interface RemoteTimezoneMessages {
  code: string;
  slug: 'remote-timezone-planner';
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
    key: 'star-interview-builder' | 'interview-cheat-sheet' | 'email-signature-vcard';
    title: string;
    desc: string;
  }[];
  workspace: {
    meLabel: string;
    themLabel: string;
    thirdLabel: string;
    noneOption: string;
    localSuffixTemplate: string;
    dateLabel: string;
    durLabel: string;
    durationOptionTemplate: string;
    startLabel: string;
    endLabel: string;
    statFullLabel: string;
    statFullSub: string;
    statStretchLabel: string;
    statStretchSub: string;
    statPickedLabel: string;
    statPickedSub: string;
    thSelect: string;
    thMeDefault: string;
    thMeTemplate: string;
    thThemDefault: string;
    thThirdDefault: string;
    thFit: string;
    fitFull: string;
    fitStretch: string;
    fitOff: string;
    nextDayTag: string;
    prevDayTag: string;
    replyHeading: string;
    clearBtn: string;
    copyBtn: string;
    copiedBtn: string;
    replyEmpty: string;
    replyIntroTemplate: string;
    replyFooter: string;
    replyTip: string;
    zones: Record<string, string>;
  };
  guide: {
    dstHeading: string;
    dstBody: string;
    etiquetteHeading: string;
    etiquette: {
      lead: string;
      body: string;
    }[];
  };
}

export interface JobApplicationTrackerMessages {
  code: string;
  slug: 'job-application-tracker';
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
    key: 'job-scam-scanner' | 'star-interview-builder' | 'job-offer-comparator';
    title: string;
    desc: string;
  }[];
  workspace: {
    storageWarn: string;
    statTotalLabel: string;
    statActiveLabel: string;
    statWinsLabel: string;
    statDueLabel: string;
    addBtn: string;
    searchPlaceholder: string;
    viewBoard: string;
    viewTable: string;
    exportCsvBtn: string;
    exportJsonBtn: string;
    importJsonBtn: string;
    demoBtn: string;
    thCompanyRole: string;
    thStage: string;
    thLocationPay: string;
    thApplied: string;
    thFollowUp: string;
    thActions: string;
    modalAddTitle: string;
    modalEditTitle: string;
    closeBtn: string;
    companyLabel: string;
    companyPlaceholder: string;
    roleLabel: string;
    rolePlaceholder: string;
    stageLabel: string;
    locationLabel: string;
    locationPlaceholder: string;
    salaryLabel: string;
    salaryPlaceholder: string;
    appliedLabel: string;
    followUpLabel: string;
    urlLabel: string;
    urlPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    deleteBtn: string;
    confirmDeleteBtn: string;
    cancelBtn: string;
    saveBtn: string;
    dropHere: string;
    followUpDueTemplate: string;
    followUpNextTemplate: string;
    movePrevTitle: string;
    moveNextTitle: string;
    linkLabel: string;
    editLabel: string;
    emptyTable: string;
    toastAdded: string;
    toastUpdated: string;
    toastRemoved: string;
    toastDemoLoaded: string;
    toastCsvExported: string;
    toastJsonExported: string;
    toastRestoredTemplate: string;
    toastRestoreError: string;
    csvHeader: string[];
    stages: {
      saved: string;
      applied: string;
      screening: string;
      interview: string;
      offer: string;
      rejected: string;
    };
    demo: {
      id: string;
      company: string;
      role: string;
      status: 'saved' | 'applied' | 'screening' | 'interview' | 'offer' | 'rejected';
      location: string;
      salary: string;
      appliedOffset: number | null;
      followUpOffset: number | null;
      url: string;
      notes: string;
    }[];
  };
  guide: {
    whyHeading: string;
    whyBody: string;
    cadenceHeading: string;
    cadence: {
      lead: string;
      body: string;
    }[];
  };
}

export interface JobScamScannerRule {
  id:
    | 'upfront_fee'
    | 'equipment_check'
    | 'crypto_wire'
    | 'messaging_app'
    | 'sensitive_id'
    | 'no_interview'
    | 'reshipping'
    | 'free_email'
    | 'unrealistic_pay'
    | 'urgency'
    | 'vague_tasks'
    | 'family_cue'
    | 'buzzwords'
    | 'overtime_cue'
    | 'junior_senior_mismatch'
    | 'salary_transparent'
    | 'structured_interview';
  title: string;
  severity: 'critical' | 'caution' | 'culture' | 'positive';
  weight: number;
  matchTerms: string;
  advice: string;
}

export interface JobScamScannerMessages {
  code: string;
  slug: 'job-scam-scanner';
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
    key: 'job-application-tracker' | 'ats-keyword-matcher' | 'job-offer-comparator';
    title: string;
    desc: string;
  }[];
  workspace: {
    inputLabel: string;
    inputPlaceholder: string;
    scanBtn: string;
    sampleScamBtn: string;
    sampleCultureBtn: string;
    sampleCleanBtn: string;
    clearBtn: string;
    minLenError: string;
    scoreHeading: string;
    critHeading: string;
    critSub: string;
    warnHeading: string;
    posCountTemplate: string;
    posCountSingleTemplate: string;
    findingsHeading: string;
    copyBtn: string;
    copiedBtn: string;
    verifyReminderLead: string;
    verifyReminderBody: string;
    bandLow: string;
    verdictLow: string;
    bandHigh: string;
    verdictHigh: string;
    bandElevated: string;
    verdictElevated: string;
    bandMixed: string;
    verdictMixed: string;
    tagCritical: string;
    tagCaution: string;
    tagCulture: string;
    tagPositive: string;
    cuePrefixTemplate: string;
    noFindingsText: string;
    exclamTitle: string;
    exclamMatchTemplate: string;
    exclamAdvice: string;
    missingPayTitle: string;
    missingPayMatch: string;
    missingPayAdvice: string;
    reportTitleTemplate: string;
    reportStatsTemplate: string;
    samples: {
      scam: string;
      culture: string;
      clean: string;
    };
    rules: JobScamScannerRule[];
  };
  guide: {
    patternsHeading: string;
    patterns: {
      lead: string;
      body: string;
    }[];
    vsHeading: string;
    vsBody: string;
    faqHeading: string;
    faqs: {
      q: string;
      a: string;
    }[];
  };
}

export type ActionVerbCategoryKey =
  | 'leadership'
  | 'achievement'
  | 'technical'
  | 'analysis'
  | 'communication'
  | 'operations'
  | 'creative'
  | 'customer_sales';

export interface ActionVerbItem {
  v: string;
  c: ActionVerbCategoryKey;
  r: string;
  e: string;
}

export interface ActionVerbFinderMessages {
  code: string;
  slug: 'action-verb-finder';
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
    key: 'ats-keyword-matcher' | 'resume-summary-generator' | 'cv-readability-checker';
    title: string;
    desc: string;
  }[];
  workspace: {
    searchPlaceholder: string;
    countTemplate: string;
    countSingleTemplate: string;
    replacesTemplate: string;
    copyBtn: string;
    copiedBtn: string;
    emptyState: string;
    categories: Record<'all' | ActionVerbCategoryKey, string>;
    verbs: ActionVerbItem[];
  };
  guide: {
    formulaHeading: string;
    formulaBody: string;
    formulaStrong: string;
    formulaAfter: string;
    tenseHeading: string;
    tenseRules: {
      lead: string;
      body: string;
    }[];
    nextBody: string;
    nextToolText: string;
  };
}

export interface EmailSignatureVcardMessages {
  code: string;
  slug: 'email-signature-vcard';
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
    key: 'cv-photo-cropper' | 'cover-letter-generator' | 'pdf-dossier-merger';
    title: string;
    desc: string;
  }[];
  workspace: {
    detailsHeading: string;
    resetSampleBtn: string;
    nameLabel: string;
    titleLabel: string;
    orgLabel: string;
    locLabel: string;
    emailLabel: string;
    phoneLabel: string;
    linkedinLabel: string;
    linkedinPlaceholder: string;
    websiteLabel: string;
    websitePlaceholder: string;
    layoutLabel: string;
    layouts: {
      bar: string;
      minimal: string;
      compact: string;
    };
    colorLabel: string;
    colors: {
      blue: string;
      slate: string;
      emerald: string;
      indigo: string;
      teal: string;
      crimson: string;
    };
    sigHeading: string;
    copyRichBtn: string;
    copiedRichBtn: string;
    copiedHtmlFallbackBtn: string;
    copyHtmlBtn: string;
    dlHtmlBtn: string;
    sigTip: string;
    qrHeading: string;
    qrSub: string;
    dlQrBtn: string;
    dlVcfBtn: string;
    payloadHeading: string;
    copyVcfBtn: string;
    copiedBtn: string;
    bytesTemplate: string;
    qrWarnLong: string;
    qrWarnTooLong: string;
    portfolioLabel: string;
    docTitle: string;
    defaultName: string;
    sample: {
      name: string;
      title: string;
      org: string;
      loc: string;
      email: string;
      phone: string;
      linkedin: string;
      website: string;
    };
  };
  guide: {
    staticHeading: string;
    staticBody: string;
    whereHeading: string;
    whereItems: {
      lead: string;
      body: string;
    }[];
  };
}
