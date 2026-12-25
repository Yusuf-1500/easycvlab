export type HubSlug =
  | 'countries'
  | 'resume-examples'
  | 'cover-letters'
  | 'email-scripts'
  | 'interview-questions'
  | 'guides';

export interface HubLibraryItem {
  key:
    | 'countries'
    | 'resume-examples'
    | 'cover-letters'
    | 'email-scripts'
    | 'interview-questions';
  label: string;
  countTemplate: string;
  desc: string;
}

export interface HubWorkflowItem {
  step: string;
  title: string;
  links: string[];
}

export interface HubMessages {
  code: string;
  common: {
    homeBreadcrumb: string;
    all: string;
    enBadge: string;
    enEntriesNote: string;
  };
  countries: {
    title: string;
    description: string;
    schemaName: string;
    schemaDescription: string;
    breadcrumb: string;
    heading: string;
    subtitle: string;
    ctaCompare: string;
    ctaChecklist: string;
    searchPlaceholder: string;
    countTemplate: string;
    thCountry: string;
    thRegion: string;
    thTerm: string;
    thLength: string;
    thPhoto: string;
    thGuide: string;
    readLink: string;
  };
  'resume-examples': {
    title: string;
    description: string;
    schemaName: string;
    schemaDescription: string;
    breadcrumb: string;
    heading: string;
    subtitle: string;
    tool1Text: string;
    tool2Text: string;
    searchPlaceholder: string;
    countTemplate: string;
    metaTemplate: string;
    viewLink: string;
  };
  'cover-letters': {
    title: string;
    description: string;
    schemaName: string;
    schemaDescription: string;
    breadcrumb: string;
    heading: string;
    subtitle: string;
    toolText: string;
    readLink: string;
  };
  'email-scripts': {
    title: string;
    description: string;
    schemaName: string;
    schemaDescription: string;
    breadcrumb: string;
    heading: string;
    subtitle: string;
    openLink: string;
  };
  'interview-questions': {
    title: string;
    description: string;
    schemaName: string;
    schemaDescription: string;
    breadcrumb: string;
    heading: string;
    subtitle: string;
    toolText: string;
    openLink: string;
  };
  guides: {
    title: string;
    description: string;
    breadcrumb: string;
    heading: string;
    subtitle: string;
    openHub: string;
    libraries: HubLibraryItem[];
    workflows: HubWorkflowItem[];
    editorialNote: string;
    editorialLinkText: string;
  };
}