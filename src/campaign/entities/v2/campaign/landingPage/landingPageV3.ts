import { CampaignBackground, CampaignButton, CampaignMedia } from '../campaign';

// Campaign LandingPage Types
export type CampaignLandingPageType = LandingPageWidgetType[];

export type LandingPageWidgetType =
  | LandingPageHeroComponentType
  | LandingPageMediaComponentType
  | LandingPageCardsComponentType
  | LandingPageRichTextComponentType
  | LandingPageContactFormComponentType
  | LandingPageFAQComponentType;

export type LandingPageHeroComponentType = {
  category: LandingPageWidgetCategoryEnum.HERO;
  alignement: LandingPageComponentAlignementEnum;
  background: CampaignBackground;
  button1?: CampaignButton;
  button1Activated: boolean;
  button2?: CampaignButton;
  button2Activated: boolean;
  description?: string;
  media: CampaignMedia;
  subtitle?: string;
  subtitleActivated: boolean;
  textColor?: string;
  title?: string;
};

export type LandingPageMediaComponentType = {
  category: LandingPageWidgetCategoryEnum.MEDIA;
  button1?: CampaignButton;
  button1Activated: boolean;
  button2?: CampaignButton;
  button2Activated: boolean;
  description?: string;
  displayConfiguration: number;
  media: CampaignMedia;
  subtitle?: string;
  subtitleActivated: boolean;
  title?: string;
};

export type LandingPageCardsComponentType = {
  category: LandingPageWidgetCategoryEnum.CARDS;
  alignement: LandingPageComponentAlignementEnum;
  cards: LandingPageCardType[];
  description?: string;
  subtitle?: string;
  subtitleActivated: boolean;
  title?: string;
};

export type LandingPageCardType = {
  button1?: CampaignButton;
  button1Activated: boolean;
  button2?: CampaignButton;
  button2Activated: boolean;
  description: string;
  media: CampaignMedia;
  title: string;
};

export type LandingPageRichTextComponentType = {
  category: LandingPageWidgetCategoryEnum.RICH_TEXT;
  alignement: LandingPageComponentAlignementEnum;
  background: CampaignBackground;
  button1?: CampaignButton;
  button1Activated: boolean;
  button2?: CampaignButton;
  button2Activated: boolean;
  description: string;
  subtitle?: string;
  subtitleActivated: boolean;
  title: string;
};

export type LandingPageContactFormComponentType = {
  category: LandingPageWidgetCategoryEnum.CONTACT_FORM;
  alignement: LandingPageComponentAlignementEnum;
  button?: CampaignButton;
  description: string;
  email: string;
  openQuestionTitle: string;
  subtitle?: string;
  subtitleActivated: boolean;
  termsDescription: string;
  termsTitle: string;
  title: string;
};

export type LandingPageFAQComponentType = {
  category: LandingPageWidgetCategoryEnum.FAQ;
  alignement: LandingPageComponentAlignementEnum;
  description: string;
  questionColor?: string;
  questions: LandingPageFAQQuestionType[];
  subtitle?: string;
  subtitleActivated: boolean;
  title: string;
};

export type LandingPageFAQQuestionType = {
  answer: string;
  question: string;
};

export enum LandingPageComponentAlignementEnum {
  CENTER = 'center',
  LEFT = 'left',
}

export enum LandingPageWidgetCategoryEnum {
  HERO = 'hero',
  MEDIA = 'media',
  CARDS = 'cards',
  RICH_TEXT = 'richText',
  CONTACT_FORM = 'contactForm',
  FAQ = 'faq',
}
