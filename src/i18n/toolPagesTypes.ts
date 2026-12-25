export type LocalizedToolSlug = 'cv-photo-cropper';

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