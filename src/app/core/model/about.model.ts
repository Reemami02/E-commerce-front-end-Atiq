export interface IAboutFeature {
  icon: string;
  title: string;
  description: string;
}

export interface IAbout {
  hTitle: string;
  hDescription: string;
  storyTitle: string;
  storyImage: string;
  // stored as one string; paragraphs are separated by a blank line
  storyParagraphs: string | string[];
  mTitle: string;
  mDescription: string;
  vTitle: string;
  vDescription: string;
  features: IAboutFeature[];
  closingTitle: string;
  closingDescription: string;
}
