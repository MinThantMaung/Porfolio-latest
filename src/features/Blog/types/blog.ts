export type BlogLanguage = "en" | "my";

export type BlogFilter = string;

export type BlogTranslation = {
  title: string;
  description: string;
  content: string;
};

export type BlogPost = {
  slug: string;
  date: string;
  tags: string[];

  translations: {
    en: BlogTranslation;
    my?: BlogTranslation;
  };
};