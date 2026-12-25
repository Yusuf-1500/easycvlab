export interface ToolEntryTranslation {
  title: string;
  desc: string;
}

export interface ToolMessages {
  code: string;
  ui: {
    pageTitle: string;
    pageDescription: string;
    schemaName: string;
    schemaDescription: string;
    homeBreadcrumb: string;
    toolsBreadcrumb: string;
    heading: string;
    subtitle: string;
    pillFree: string;
    pillNoAccount: string;
    pillNoUploads: string;
    allFilter: string;
    openTool: string;
    enBadge: string;
    enToolNote: string;
  };
  categories: {
    'PDF, Photo & Files': string;
    'Resume & ATS': string;
    'Offers & Finance': string;
    'Safety & Workspace': string;
    'Global & Academic': string;
    'Letters & Scripts': string;
    Interviews: string;
  };
  badges: {
    Popular: string;
    New: string;
    Updated: string;
  };
  tools: Record<string, ToolEntryTranslation>;
}