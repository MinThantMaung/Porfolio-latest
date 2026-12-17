import javascriptEn from "../contents/en/understanding-javascript.md?raw"
import javascriptMy from "../contents/my/understanding-javascript.md?raw"
import teamProjectEn from "../contents/en/fewer-mistakes-team-project.md?raw"
import teamProjectMy from "../contents/my/fewer-mistakes-team-project.md?raw"
import leaderEn from "../contents/en/learning-to-be-a-leader-who-can-be-wrong.md?raw"
import leaderMy from "../contents/my/learning-to-be-a-leader-who-can-be-wrong.md?raw"
import dateFieldEn from "../contents/en/a-simple-date-field-a-leadership-lesson.md?raw"
import dateFieldMy from "../contents/my/a-simple-date-field-a-leadership-lesson.md?raw"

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

const withoutFrontMatter = (markdown: string) =>
  markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "").trimStart();

export const posts: BlogPost[] = [
  {
    slug: "learning-to-be-a-leader-who-can-be-wrong",
    date: "2026-12-17",
    tags: ["Leadership", "Software Engineering", "Code Review"],
    translations: {
      en: {
        title: "Learning to Be a Leader Who Can Be Wrong",
        description: "What disagreements, incorrect code reviews, and saying 'I don't know' have taught me during my first experience as a tech lead.",
        content: withoutFrontMatter(leaderEn),
      },
      my: {
        title: "ကိုယ်တိုင်လည်း မှားနိုင်တဲ့ Leader တစ်ယောက် ဖြစ်လာဖို့ သင်ယူနေခြင်း",
        description: "Tech Lead တစ်ယောက်အနေနဲ့ အမြင်မတူတာတွေ၊ မှားယွင်းတဲ့ Code Review တွေနဲ့ မသိသေးဘူးလို့ ဝန်ခံရတာတွေကနေ ကျွန်တော် သင်ယူနေရတဲ့ အကြောင်းအရာများ။",
        content: withoutFrontMatter(leaderMy),
      },
    },
  },
  {
    slug: "a-simple-date-field-a-leadership-lesson",
    date: "2026-12-17",
    tags: ["Leadership", "Software Engineering"],
    translations: {
      en: {
        title: "A Simple Date Field, a Leadership Lesson",
        description: "A teammate’s question about assignment dates helped me see an edge case I’d missed as a tech lead.",
        content: dateFieldEn,
      },
      my: {
        title: "ရိုးရှင်းတဲ့ Date Field တစ်ခုကနေ ရခဲ့တဲ့ Leadership သင်ခန်းစာ",
        description: "Assignment ရက်စွဲတွေနဲ့ ပတ်သက်ပြီး အဖွဲ့ဝင်တစ်ယောက် မေးလိုက်တဲ့ မေးခွန်းကြောင့် Tech Lead တစ်ယောက်အနေနဲ့ ကျွန်တော် သတိမထားမိခဲ့တဲ့ အခြေအနေတစ်ခုကို မြင်လာခဲ့တယ်။",
        content: dateFieldMy,
      },
    },
  },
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
