export type PageName = 'terms' | 'privacy' | 'copyrights';

export const PAGE_NAMES: PageName[] = ['terms', 'privacy', 'copyrights'];

export interface IPageContent {
  pageName: PageName;
  title: string;
  content: string;
}
