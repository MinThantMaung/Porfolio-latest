import javascriptEn from "../contents/en/understanding-javascript.md?raw"
import javascriptMy from "../contents/my/understanding-javascript.md?raw"

export type BlogLanguage = "en" | "my";

export type BlogPost = {
  slug: string;
  date: string;
  tags: string[];

  translations: {
    en: {
      title: string;
      description: string;
      content: string;
    };
    my?: {
      title: string;
      description: string;
      content: string;
    };
  };
};

export const posts: BlogPost[] = [
  {
    slug: "javascript-learning-journey",
    date: "2026-12-01",
    tags: ["JavaScript", "Learning Journey"],

    translations: {
      en: {
        title:
          "JavaScript Beyond the Basics: My Learning Journey",
        description:
          "Revisiting JavaScript fundamentals.",
        content: javascriptEn,
      },

      my: {
        title:
          "JavaScript အခြေခံများကို ပြန်လည်လေ့လာခြင်း",
        description:
          "JavaScript ရဲ့ အခြေခံသဘောတရားတွေကို ပြန်လည်လေ့လာနေတဲ့ ကျွန်တော့်ရဲ့ မှတ်တမ်း။",
        content: javascriptMy,
      },
    },
  },
];