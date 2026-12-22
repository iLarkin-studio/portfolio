export const identity = {
  name: "Igor Zhavoronkin",
};

export const sections = {
  approach: { id: "approach", label: "Approach", title: "My approach" },
  work: {
    id: "work",
    label: "Work",
    title: "Selected work",
    lead: "Selected projects from my frontend engineering work.",
  },
  experience: { id: "experience", label: "Experience", title: "Career journey" },
  recommendations: { id: "recommendations", label: "Recommendations", title: "Recommendations" },
  exploring: { id: "exploring", label: "Currently exploring", title: "Currently exploring" },
  contact: {
    id: "contact",
    label: "Contact",
    title: "Let’s talk about your frontend team.",
    lead: "I’m open to hands-on Senior or Staff Frontend Engineer opportunities, frontend platform engineering and technical leadership roles.",
  },
} as const;

export const email = "zhavoronkin.i@gmail.com";
export const linkedIn = "https://www.linkedin.com/in/izhavoronkin/";
const recommendationSource = "https://ro.linkedin.com/in/izhavoronkin";
export const availability =
  "Based in Bucharest and available for remote work across Europe. Open to B2B contracts and permanent roles.";

export const intro = {
  role: "Lead Frontend Engineer",
  headline: "I lead frontend engineering from architecture to production.",
  summary:
    "I build scalable frontend platforms, bring product, design and engineering teams together, and help developers grow.",
  emailLabel: "Get in touch",
  workLabel: "Explore my work",
};

export type Metric = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
};

export type ProjectInfo = {
  id: string;
  title: string;
  context: string;
  role: string;
  summary: string;
  stack: string[];
  website?: { label: string; href: string };
};

export const projects = {
  atheel: {
    id: "atheel",
    title: "Atheel KAFD Hotel, Riyadh",
    context: "Adeera Hospitality, a PIF company · delivered through Include Agency",
    role: "Lead frontend developer",
    website: { label: "Visit the live hotel site", href: "https://www.atheelkafd.com/" },
    summary:
      "Led frontend delivery through the launch of Atheel KAFD in English and Arabic, including direct booking.",
    architecture: {
      title: "Multi-brand frontend architecture",
      subtitle: "Build-time brand selection",
      shared: {
        label: "Shared platform",
        title: "1 Next.js codebase",
        description: "Common component base",
        metrics: [
          { value: 28, label: "Optimizely CMS block types" },
          { value: 70, prefix: "~", label: "Shared components" },
        ],
      },
      branches: [
        {
          id: "live",
          pipeline: {
            label: "Dedicated pipeline",
            title: "Azure DevOps",
            description: ["Brand variants + Tailwind token overrides"],
          },
          output: {
            label: "Production launch",
            title: "Atheel KAFD",
            description: ["English · Arabic RTL", "Direct booking"],
          },
        },
        {
          id: "repeat",
          pipeline: {
            label: "Repeat per brand",
            title: "Azure DevOps",
            description: ["Dedicated pipeline + own overrides"],
          },
          output: {
            label: "Illustrative build",
            title: "Brand-specific site",
            description: ["Independent deployment"],
          },
        },
      ],
      caption:
        "Each brand ships a separate build, selecting its own overrides and falling back to the shared base.",
    },
    delivery: {
      label: "Delivered scope",
      title: "Layouts mirrored for Arabic",
      layouts: [
        {
          language: "English",
          direction: "LTR",
          src: "/work/atheel-english.webp",
          alt: "Atheel's English homepage with the hotel logo and text on the left and a Riyadh city photograph on the right.",
        },
        {
          language: "Arabic",
          direction: "RTL",
          src: "/work/atheel-arabic.webp",
          alt: "The same Atheel homepage in Arabic, with the logo and text on the right and the city photograph on the left.",
        },
      ],
      caption: "Matching sections of the live Atheel homepage, captured in English and Arabic.",
      bookingTitle: "Direct booking",
      bookingDescription: "Integrated the third-party booking engine end to end.",
    },
    contributions: [
      {
        title: "Architecture & estimation",
        description: "Led frontend architecture, implementation and estimation for the multi-brand platform.",
      },
      {
        title: "Content modeling",
        description: "Designed the Optimizely content model and shared component variants with per-brand Tailwind token overrides.",
      },
      {
        title: "Production delivery",
        description: "Implemented fully mirrored Arabic layouts and integrated a third-party booking engine end to end, working with the client’s design studio and brand agency.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Optimizely CMS (PaaS)", "Tailwind"],
  },
  kerzner: {
    id: "kerzner",
    title: "Kerzner International portfolio",
    context: "2025–2026 · Delivered through Include Agency",
    role: "Lead frontend developer",
    summary:
      "Led frontend support for 15+ Kerzner sites across Sitecore JSS and Contentstack.",
    metrics: [
      { value: 15, suffix: "+", label: "Sites supported" },
      { value: 92, label: "Shared Sitecore rendering components" },
    ],
    image: {
      src: "/work/kerzner-brand-sites.webp",
      width: 1161,
      height: 601,
      alt: "One&Only The Palm's desktop website and Atlantis The Royal's mobile website shown together.",
      caption: "Example brand websites from Include Agency’s Kerzner case study.",
      source: "https://www.includeagency.com/experience/kerzner-sitecore",
    },
    details: [
      "Supported Atlantis, One&Only and The Link at One&Only One Za’abeel, including its restaurants, with product and marketing teams.",
      "Led accessibility improvements toward WCAG 2.2 AA on the shared Sitecore template, covering semantic HTML, keyboard navigation, focus management and accessible forms.",
      "Integrated the SelfBook booking widget and added brand-specific theming on Sitecore.",
      "Added structured data for AI search on the Sitecore sites as part of ongoing support.",
    ],
    stack: ["Next.js", "Sitecore JSS", "Contentstack"],
    quote: {
      text: "Igor was a strong engineer on our website programme, working across Next.js and a fairly intricate component/CMS setup across multiple sites. The code was clean, and he picked up on design and UX details others might have missed. Igor was reliable, dedicated, detail-oriented, and a pleasure to have on the team.",
      name: "Oliver Stutz, PMP®, CSP®-PO",
      attribution: "Director of Digital Products at Kerzner International",
      sourceUrl: recommendationSource,
    },
  },
  accelerator: {
    id: "opti-accelerator",
    title: "Optimizely SaaS accelerator",
    context: "Include Agency’s product",
    role: "Lead frontend developer",
    website: {
      label: "View the accelerator demo",
      href: "https://optimizely.includeagency.com",
    },
    summary:
      "Led frontend development of a multi-brand, multilingual Optimizely SaaS starter.",
    metrics: [
      { value: 30, suffix: "+", label: "CMS components in Storybook" },
      { value: 120, suffix: "+", label: "Vitest test files with CI coverage" },
    ],
    image: {
      src: "/work/accelerator-storybook.webp",
      width: 1680,
      height: 760,
      alt: "The accelerator's Storybook with a CMS component list, a selected gallery variant, and a preview of three sample room cards.",
      caption: "Gallery component and its variants in the accelerator’s Storybook, using demo content.",
    },
    workflow: {
      title: "Schema-driven type safety",
      steps: [
        { title: "Optimizely Graph", description: "Schema" },
        { title: "Generated types", description: "TypeScript" },
        { title: "CI schema check", description: "Validation" },
      ],
    },
    details: [
      "Designed to get a branded site running in hours, with right-to-left layouts and structured data for search and AI discovery.",
      "Generated TypeScript types from the Optimizely Graph schema and checked schema changes in CI.",
    ],
    stack: ["Next.js App Router", "Optimizely Graph", "Vitest"],
  },
};

export const roles = [
  {
    period: "Apr 2024 – Dec 2026",
    title: "Lead Frontend Engineer (Headless CMS)",
    company: "Include Agency · Bucharest, Romania (remote)",
    summary:
      "Led frontend architecture and delivery for enterprise hospitality platforms, including Adeera and Kerzner.",
    details: [
      "Led frontend delivery, including architecture, estimates, review standards and hiring interviews",
      "Wrote the architecture section and frontend estimates for RFP/RFI responses",
      "Set the agency’s AI-agent rules for Claude Code and Codex",
    ],
  },
  {
    id: "provectus",
    period: "Jul 2017 – Apr 2024",
    title: "Technical Team Lead (Frontend)",
    company: "Provectus · Odesa, Ukraine",
    highlight: "Grew the frontend team from 3 to 12 engineers across three feature teams.",
    summary:
      "Promoted from Senior JavaScript Developer in April 2018. Led six years of frontend work on a B2B financial SaaS platform, growing the team from 3 to 12 engineers and modernizing the platform incrementally.",
    details: [
      "Moved the legacy frontend to Vue 2 and then Vue 3, one module at a time",
      "Generated API types from OpenAPI so breaking contract changes failed the build",
    ],
  },
  {
    period: "Jul 2016 – Jul 2017",
    title: "Technical Team Lead",
    company: "Lohika · Odesa, Ukraine",
    summary:
      "Led the frontend team on a global redesign, in React, of an enterprise digital-advertising platform.",
  },
  {
    period: "Jul 2011 – Jun 2016",
    title: "Software Engineer, then Senior Software Developer",
    company: "Luxoft · Odesa, Ukraine",
    summary:
      "Web technology inside cars: HTML5 interfaces for prototype in-car head units for Ferrari, Ford and Delphi, then the frontend architecture of Rinspeed’s concept car, shown at CES 2016.",
    details: [
      "Sole frontend developer on Ford’s MyFord Touch Guide 2.0",
      "Tile-based interface prototype for Volkswagen’s next-generation head unit",
    ],
  },
  {
    period: "Jun 2010 – Jul 2011",
    title: "JavaScript Developer",
    company: "Envisionext · Odesa, Ukraine",
    summary: "Feature development and maintenance for a high-traffic web product.",
  },
];

export const background = {
  education: "Odesa I. I. Mechnikov National University · Specialist in International Relations and Affairs",
  languages: "English (full professional), Ukrainian and Russian (native), Arabic (elementary)",
};

export const featuredRecommendation = {
  name: "Yevhenii Slavin",
  attribution: "Frontend teammate at Provectus",
  text: "Igor managed a front-end team of up to 12 developers and did a great job keeping everyone organized and aligned. He made sure each of us understood our responsibilities, priorities, and goals, which helped the team work effectively together.",
  sourceUrl: recommendationSource,
};

export const recommendations = [featuredRecommendation, projects.kerzner.quote];

export const capabilities = [
  {
    title: "Frontend",
    proof: "Enterprise CMS platforms and staged migration to Vue.",
    stack: ["Next.js", "React", "Vue", "TypeScript", "GraphQL", "Tailwind"],
  },
  {
    title: "Headless CMS",
    proof: "Hospitality CMS platforms and DatoCMS work for Aleta.io.",
    evidence: { label: "See CMS projects", href: `#${sections.work.id}` },
    stack: ["Sitecore JSS", "SitecoreAI", "Optimizely PaaS and SaaS", "Contentstack", "DatoCMS"],
  },
  {
    title: "Platform quality",
    proof: "Booking, localized layouts, accessibility and structured data.",
    evidence: { label: "See Kerzner support", href: "#kerzner" },
    stack: ["Multi-brand", "Arabic RTL", "Accessibility", "Structured data"],
  },
  {
    title: "Design to code",
    proof: "Component planning with design studios and Figma-to-code review.",
    evidence: { label: "See the Atheel case", href: "#atheel" },
    stack: ["Figma", "Design tokens", "Component libraries"],
  },
  {
    title: "Leadership",
    proof: "Team growth, delivery planning and engineering standards.",
    evidence: { label: "See Provectus experience", href: "#provectus" },
    stack: ["Hiring and mentoring", "Estimates", "Code review standards"],
  },
  {
    title: "AI-assisted delivery",
    proof: "A Codex workflow I built reduced typical bid preparation time from about two weeks to about four days, depending on bid size.",
    stack: ["Claude Code", "Codex", "Agent rules for teams"],
  },
];

export const approach = [
  { title: "Architecture", description: "I build maintainable frontend platforms and component systems that support complex products, multiple brands and languages." },
  { title: "Cross-functional delivery", description: "I work with product, design and engineering teams to turn requirements into practical technical decisions and deliver through production." },
  { title: "Engineering leadership", description: "I help developers grow through mentoring, shared engineering standards and hands-on collaboration." },
];
