export type LegalSlug =
  | 'about'
  | 'contact'
  | 'editorial-policy'
  | 'privacy-policy'
  | 'terms';

export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalArticlePage {
  title: string;
  description: string;
  heading: string;
  intro: string;
  introMuted?: boolean;
  contactLinkText?: string;
  sections: LegalSection[];
}

export interface LegalContactPage {
  title: string;
  description: string;
  heading: string;
  intro: string;
  cardTitle: string;
  cardDesc: string;
  note: string;
}

export interface LegalMessages {
  code: string;
  about: LegalArticlePage;
  contact: LegalContactPage;
  'editorial-policy': LegalArticlePage;
  'privacy-policy': LegalArticlePage;
  terms: LegalArticlePage;
}