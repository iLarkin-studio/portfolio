export const identity = {
  name: "Igor Zhavoronkin",
};

export const sections = {
  work: {
    id: "work",
    label: "Work",
    title: "Selected work",
    lead: "Enterprise CMS projects I worked on through Include Agency.",
  },
  experience: { id: "experience", label: "Experience", title: "Experience" },
  recommendations: { id: "recommendations", label: "Recommendations", title: "Recommendations" },
  capabilities: { id: "capabilities", label: "Capabilities", title: "What I bring" },
  contact: {
    id: "contact",
    label: "Contact",
    title: "Hiring for a frontend platform or leadership role?",
    lead: "Enterprise platform project enquiries are also welcome.",
  },
} as const;

export const email = "zhavoronkin.i@gmail.com";
export const linkedIn = "https://www.linkedin.com/in/izhavoronkin/";
const recommendationSource = "https://ro.linkedin.com/in/izhavoronkin";
export const availability =
  "Based in Bucharest and available for remote work across Europe. Open to B2B contracts and permanent roles.";

export const intro = {
  role: "Lead Frontend Engineer",
  headline: "Frontend lead for enterprise headless CMS",
  summary:
    "I led frontend architecture for Adeera’s multi-brand Next.js platform and frontend support across 15+ Kerzner sites. At Provectus, I grew a frontend team from 3 to 12 engineers.",
  emailLabel: "Email me",
  workLabel: "See my work",
};

export const projects = [
  {
    id: "atheel",
    title: "Atheel KAFD Hotel, Riyadh",
    context: "Adeera Hospitality, a PIF company · delivered through Include Agency",
    role: "Lead frontend developer",
    website: { label: "Visit the live hotel site", href: "https://www.atheelkafd.com/" },
    summary:
      "Led frontend delivery through the launch of Atheel KAFD in English and Arabic, including direct booking.",
    details: [
      "Led architecture, implementation and estimation for one Next.js codebase. Each brand has a dedicated Azure DevOps pipeline and ships its own overrides.",
      "Designed the Optimizely content model for 28 CMS block types. About 70 shared components supported brand variants and Tailwind token overrides.",
      "Implemented fully mirrored Arabic layouts and integrated a third-party booking engine end to end, working with the client’s design studio and brand agency.",
    ],
    stack: ["Next.js", "TypeScript", "Optimizely CMS (PaaS)", "Tailwind"],
  },
  {
    id: "kerzner",
    title: "Kerzner International portfolio",
    context: "2025–2026 · Delivered through Include Agency",
    role: "Lead frontend developer",
    summary:
      "Led frontend support for 15+ Kerzner sites across Sitecore JSS and Contentstack.",
    details: [
      "Supported Atlantis, One&Only and The Link at One&Only One Za’abeel, including its restaurants, with product and marketing teams.",
      "Led accessibility improvements toward WCAG 2.2 AA on a shared Sitecore template with 92 rendering components. The work covered semantic HTML, keyboard navigation, focus management and accessible forms.",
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
  {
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
    details: [
      "Designed to get a branded site running in hours, with right-to-left layouts and structured data for search and AI discovery.",
      "30+ CMS components previewed in Storybook and 120+ Vitest test files with coverage in CI.",
      "Generated TypeScript types from the Optimizely Graph schema and checked schema changes in CI.",
    ],
    stack: ["Next.js App Router", "Optimizely Graph", "Vitest"],
  },
];

export const roles = [
  {
    period: "Apr 2024 – Dec 2026",
    title: "Lead Frontend Engineer (Headless CMS)",
    company: "Include Agency · Bucharest, Romania (remote)",
    summary:
      "Enterprise headless CMS platforms for luxury hospitality in MENA, delivered for Kerzner International and Adeera Hospitality.",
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
      "Promoted from Senior JavaScript Developer to Technical Team Lead in April 2018. Led frontend for six years on a US-based B2B financial SaaS platform.",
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
