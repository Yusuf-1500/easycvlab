export interface LocaleMessages {
  meta: {
    code: string;
    nativeName: string;
    ogLocale: string;
    dir: 'ltr' | 'rtl';
    siteTitle: string;
    siteDescription: string;
  };
  nav: {
    tools: string;
    countries: string;
    examples: string;
    guides: string;
    about: string;
    search: string;
    menu: string;
    viewAllTools: string;
    localNote: string;
    languageLabel: string;
  };
  footer: {
    tagline: string;
    knowledgeBase: string;
    popularTools: string;
    trustLegal: string;
    links: {
      countries: string;
      examples: string;
      coverLetters: string;
      emailScripts: string;
      interviewQa: string;
      guides: string;
      allTools: string;
      about: string;
      editorialPolicy: string;
      contact: string;
      privacy: string;
      terms: string;
    };
    rights: string;
  };
  home: {
    badge: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    toolLanguageNotice: string;
    enBadge: string;
    trustPoints: string[];
    featuredTitle: string;
    featuredSubtitle: string;
    openTool: string;
    featuredTools: {
      key:
        | 'pdf-ats-simulator'
        | 'ats-keyword-matcher'
        | 'cv-photo-cropper'
        | 'job-offer-comparator'
        | 'job-scam-scanner'
        | 'job-application-tracker';
      title: string;
      desc: string;
    }[];
    librariesTitle: string;
    librariesSubtitle: string;
    openLibrary: string;
    libraries: {
      key:
        | 'countries'
        | 'resume-examples'
        | 'cover-letters'
        | 'email-scripts'
        | 'interview-questions';
      countLabel: string;
      title: string;
      desc: string;
    }[];
    stepsTitle: string;
    steps: {
      title: string;
      desc: string;
    }[];
    faqTitle: string;
    faqs: {
      q: string;
      a: string;
    }[];
  };
}