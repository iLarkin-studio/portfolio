const sourceUrl = "https://www.linkedin.com/in/izhavoronkin/details/recommendations/";

export type Recommendation = {
  id: string;
  name: string;
  attribution: string;
  date: string;
  excerpt: string;
  paragraphs: string[];
  excerptOnly?: boolean;
  projectSlugs: string[];
  sourceUrl: string;
};

export const recommendations: Recommendation[] = [
  {
    id: "rune-alblas",
    name: "Rune Alblas",
    attribution: "CEO & Co-Founder, Include Agency · Direct manager",
    date: "3 December 2026",
    excerpt: "What I valued most about Igor was that I could trust him with both the technical decisions and the client conversations.",
    paragraphs: [
      "At Include Agency, Igor was the developer I trusted to lead the frontend on two of our biggest hospitality projects.",
      "For Kerzner, he worked directly with their product and marketing teams and led frontend development on the Sitecore JSS and Next.js sites for Atlantis The Palm, Atlantis The Royal and One&Only. For Adeera, he designed the frontend architecture for an Optimizely platform shared across several hotel brands and stayed hands on through the launch of the Atheel KAFD Hotel website.",
      "What I valued most about Igor was that I could trust him with both the technical decisions and the client conversations. I recommend him to anyone looking for a frontend lead for a headless Sitecore or Optimizely project.",
    ],
    projectSlugs: ["adeera", "kerzner"],
    sourceUrl,
  },
  {
    id: "yevhenii-slavin",
    name: "Yevhenii Slavin",
    attribution: "Software engineer at Provectus · Direct report",
    date: "16 October 2026",
    excerpt: "He made sure each of us understood our responsibilities, priorities, and goals, which helped the team work effectively together.",
    paragraphs: [
      "I had the pleasure of working with Igor at Provectus, where he was my team lead.",
      "Igor managed a front-end team of up to 12 developers and did a great job keeping everyone organized and aligned. He made sure each of us understood our responsibilities, priorities, and goals, which helped the team work effectively together.",
      "Under his leadership, our team delivered significant performance optimizations and frontend modernization for a large SaaS project, improving both application performance and the overall user experience.",
      "Igor was also excellent at collaborating with product owners. He understood business needs, asked the right questions to clarify requirements, and turned them into clear tasks the team could work on.",
      "At the same time, Igor remained a strong hands-on engineer with deep front-end expertise. He balanced technical knowledge with effective team leadership, which I believe made him particularly effective in his role.",
      "I really enjoyed working with Igor and highly recommend him!",
    ],
    projectSlugs: ["provectus"],
    sourceUrl,
  },
  {
    id: "oliver-stutz",
    name: "Oliver Stutz, PMP®, CSP®-PO",
    attribution: "Director of Digital Products, Kerzner International · Client",
    date: "22 July 2026",
    excerpt: "The code was clean, and he picked up on design and UX details others might have missed.",
    paragraphs: [
      "Igor was a strong engineer on our website programme, working across Next.js and a fairly intricate component/CMS setup across multiple sites. The code was clean, and he picked up on design and UX details others might have missed. Igor was reliable, dedicated, detail-oriented, and a pleasure to have on the team.",
    ],
    projectSlugs: ["kerzner"],
    sourceUrl,
  },
  {
    id: "kamil-kleszczewski",
    name: "Kamil Kleszczewski",
    attribution: "Software engineer & technical lead · Include Agency teammate",
    date: "30 November 2026",
    excerpt: "Igor combines solid technical depth with genuine project ownership…",
    paragraphs: [
      "I had the pleasure of working with Igor on several Sitecore headless CMS projects for Kerzner's hospitality portfolio, including Atlantis The Palm or One&Only, as well as on an Optimizely CMS project.",
      "Igor combines solid technical depth with genuine project ownership — he took part in architectural decisions, grasped requirements from the initial phase, and carried that understanding through to clean, low-bug deployments. He's also quick to pick up AI tools and weave them into his workflow in a smart, practical way, which only speeds things up.",
      "He's easy and efficient to communicate with, and consistently invests extra effort outside normal hours to get things right. I'd work with him again without hesitation, and I recommend him to anyone running a serious CMS project.",
    ],
    projectSlugs: ["adeera", "kerzner"],
    sourceUrl,
  },
  {
    id: "dmytro-ivanov",
    name: "Dmytro Ivanov",
    attribution: "Software engineer at Provectus · Direct report",
    date: "19 July 2026",
    excerpt: "Approachable, patient, and a genuinely good communicator, Igor is a lead both clients and engineers trust.",
    paragraphs: [
      "Approachable, patient, and a genuinely good communicator, Igor is a lead both clients and engineers trust. If you need someone to run a frontend team, hire him - I'd gladly work under his lead again.",
    ],
    excerptOnly: true,
    projectSlugs: ["provectus"],
    sourceUrl,
  },
  {
    id: "max-gerashenko",
    name: "Max Gerashenko",
    attribution: "Software engineer · Direct report at Luxoft",
    date: "17 July 2014",
    excerpt: "He has excellent communication skills, so he can easily work directly with customer and manage development team.",
    paragraphs: [
      "I had a great pleasure to work with Igor. He has excellent communication skills, so he can easily work directly with customer and manage development team. Igor is a dedicated team member with amazing front-end development skills.",
    ],
    projectSlugs: ["automotive-infotainment"],
    sourceUrl,
  },
];
