import javascriptEn from "../contents/en/understanding-javascript.md?raw"
import javascriptMy from "../contents/my/understanding-javascript.md?raw"
import teamProjectEn from "../contents/en/fewer-mistakes-team-project.md?raw"
import teamProjectMy from "../contents/my/fewer-mistakes-team-project.md?raw"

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
    slug: "fewer-mistakes-team-project",
    date: "2026-12-07",
    tags: ["TypeScript", "Learning Journey"],

    translations: {
      en: {
        title: "Today I Learned How to Catch Small Mistakes Before They Reach My Team",
        description: "How shared formatting, linting, and Git hooks made me rethink TypeScript project setup.",
        content: teamProjectEn,
      },
      my: {
        title: "ဒီနေ့ သိလာတာ — Team Project မှာ အမှားသေးသေးလေးတွေကို စောစောဖမ်းမိအောင် လုပ်နည်း",
        description: "TypeScript project မှာ formatting တစ်ပုံစံတည်းဖြစ်အောင် ထားပြီး Git hooks နဲ့ စောစောစစ်ဖို့ လေ့လာခဲ့တဲ့ မှတ်စု။",
        content: teamProjectMy,
      },
    },
  },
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
