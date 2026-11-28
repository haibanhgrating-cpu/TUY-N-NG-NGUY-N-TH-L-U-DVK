export type PageTemplateId = 'card' | 'menu' | 'event' | 'service';

export type PageThemeId = 'paper' | 'cobalt' | 'emerald' | 'obsidian';

export type ActionLinkKind = 'phone' | 'zalo' | 'email' | 'facebook' | 'map' | 'web';

export interface PageActionLink {
  id: string;
  label: string;
  kind: ActionLinkKind;
  value: string;
}

export interface PageHighlightItem {
  id: string;
  title: string;
  detail: string;
  note?: string;
}

export interface MicroPageData {
  template: PageTemplateId;
  theme: PageThemeId;
  title: string;
  subtitle: string;
  description: string;
  location: string;
  phone: string;
  email: string;
  coverImage?: string;
  links: PageActionLink[];
  items: PageHighlightItem[];
}

export interface PageValidationErrors {
  title?: string;
  email?: string;
  links?: Record<string, string>;
}
