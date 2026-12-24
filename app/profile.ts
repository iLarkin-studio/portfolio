export const identity = {
  name: "Igor Zhavoronkin",
};

export const sections = {
  approach: {
    id: "approach",
    label: "Approach",
    title: "Where I add value",
    lead: "I’m a Lead Frontend Engineer with 10+ years building web platforms and the teams behind them. My hands-on experience spans React, Next.js and TypeScript, multi-brand frontend architecture, B2B SaaS modernization and engineering leadership.",
  },
  work: {
    id: "work",
    label: "Work",
    title: "Selected work",
    lead: "How I’ve helped teams launch products, modernize platforms and improve engineering delivery.",
  },
  experience: { id: "experience", label: "Experience", title: "Career journey" },
  recommendations: { id: "recommendations", label: "Recommendations", title: "What colleagues and product leaders say" },
  exploring: { id: "exploring", label: "Engineering practices", title: "Engineering practices and current projects" },
  contact: {
    id: "contact",
    label: "Contact",
    title: "Let’s talk about what your team is building.",
    lead: "If you’re launching a frontend product, modernizing an established platform or growing your engineering team, I’d be interested in discussing how I can help.",
    opportunities: "I’m open to hands-on Senior, Lead, Staff-level and frontend platform engineering opportunities across Europe.",
  },
} as const;

export const email = "zhavoronkin.i@gmail.com";
export const linkedIn = "https://www.linkedin.com/in/izhavoronkin/";
export const availability =
  "Bucharest · Remote across Europe · Permanent or B2B";

export const intro = {
  role: "Lead Frontend Engineer",
  headline: "I help teams launch, grow and modernize frontend products.",
  summary:
    "I combine hands-on frontend engineering with technical leadership to build platforms teams can extend, keep feature delivery moving through modernization, and develop the engineers behind them.",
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
      "I led frontend delivery through the Atheel KAFD launch in English and Arabic, integrated direct booking end to end and implemented independent brand build pipelines on a shared Next.js codebase.",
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
        "The architecture supports a separate build for each brand, selecting its own overrides and falling back to the shared base.",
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
      "I led frontend support across a portfolio of hospitality websites, working with product and marketing teams to improve customer-facing experiences, including keyboard navigation, forms and booking accessibility.",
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
      "I built a reusable multi-brand and multilingual frontend foundation with typed CMS contracts, a documented component library and automated quality checks.",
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

type CareerEntry = {
  id?: string;
  period: string;
  title: string;
  company: string;
  summary: string;
  positions?: { title: string; period: string }[];
  details?: string[];
  stack?: string[];
  projectSlugs?: string[];
};

export const roles: CareerEntry[] = [
  {
    period: "Apr 2024 – Dec 2026",
    title: "Lead Frontend Engineer (Headless CMS)",
    company: "Include Agency · Bucharest, Romania (remote)",
    summary:
      "Led frontend delivery through the Atheel KAFD launch, supported enterprise hospitality websites and established shared practices for AI-assisted engineering.",
    details: [
      "Led frontend delivery and architecture through the Atheel KAFD launch, with independent brand builds, Arabic RTL and a direct-booking integration.",
      "Led frontend support of 15+ Kerzner sites and the accessibility program toward WCAG 2.2 AA, collaborating with product and marketing teams.",
      "Built the Optimizely SaaS accelerator as its primary frontend engineer and drove the SitecoreAI accelerator upgrade with staged React Server Components migration and CI guards.",
      "Implemented technical SEO and AI-search foundations for Aleta.io with an external SEO agency, and added structured data to Kerzner’s Sitecore sites.",
      "Led and mentored a cross-functional delivery team of one frontend and one backend developer, owning requirements, task breakdown, code review and hiring interviews.",
      "Set up CMS-driven delivery projects, including hosting on Vercel and Netlify, content revalidation, build and deployment triggers, automated checks and dependency-security tooling.",
      "Established shared coding-agent rules and verification workflows, contributed to the SitecoreAI migration harness, and built the reusable RFP workflow for technical presales.",
    ],
    stack: ["Next.js", "React", "TypeScript", "GraphQL", "Optimizely CMS", "SitecoreAI", "Contentstack", "DatoCMS", "Tailwind", "GSAP", "Vitest", "Storybook", "GitHub Actions", "Azure DevOps"],
    projectSlugs: ["adeera", "kerzner", "optimizely-accelerator", "sitecore-accelerator", "search-discoverability", "ai-assisted-rfp"],
  },
  {
    id: "provectus",
    period: "Jul 2017 – Apr 2024",
    title: "Technical Team Lead (Frontend)",
    company: "Provectus · Odesa, Ukraine",
    positions: [
      { title: "Technical Team Lead (Frontend)", period: "Apr 2018 – Apr 2024" },
      { title: "Senior JavaScript Developer", period: "Jul 2017 – Mar 2018" },
    ],
    summary:
      "Led six years of frontend modernization, product delivery and team development on a B2B financial SaaS platform following my promotion from Senior JavaScript Developer.",
    details: [
      "Led the phased legacy-to-Vue 2 and Vue 3 migration of four modules and an embedded store while feature delivery continued.",
      "Agreed API contracts with backend engineers and introduced OpenAPI-generated TypeScript types that made breaking contract changes fail the build.",
      "Coordinated estimates, work breakdown and priorities with up to three product managers across distributed teams, alongside shared release and architecture standards.",
      "Grew the frontend team from 3 to 12 across three feature teams through hiring, mentoring, clear module ownership, onboarding and individual development plans. Conducted 40+ interviews and hired about 10 engineers.",
    ],
    stack: ["Vue 2 and 3", "TypeScript", "Vuex", "Webpack", "Jest", "Jenkins", "GitHub Actions"],
    projectSlugs: ["provectus"],
  },
  {
    period: "Jul 2016 – Jul 2017",
    title: "Technical Team Lead",
    company: "Lohika · Odesa, Ukraine",
    summary:
      "Led frontend delivery of the React redesign of an enterprise digital-advertising platform covering campaign dashboards, forecasting, user management and campaign setup.",
    details: ["Owned frontend planning and work breakdown, team syncs, assignment of responsibilities and delivery tracking."],
    stack: ["React", "JavaScript"],
    projectSlugs: ["enterprise-advertising-platform"],
  },
  {
    period: "Jul 2011 – Jun 2016",
    title: "Senior Software Developer",
    company: "Luxoft · Odesa, Ukraine",
    positions: [
      { title: "Senior Software Developer", period: "Aug 2013 – Jun 2016" },
      { title: "Software Engineer", period: "Jul 2011 – Aug 2013" },
    ],
    summary:
      "Built automotive web interfaces, implemented the complete UI for Ford’s MyFord Touch Guide 2.0 and worked on the frontend architecture of Rinspeed’s CES 2016 concept car.",
    details: [
      "Built prototype HTML5 in-car head-unit interfaces for Ferrari, Ford and Delphi on WebKit and QNX CAR 2, using live WebSocket vehicle data, touch and rotary controls, media and navigation.",
      "Implemented the entire UI as sole frontend developer on Ford’s MyFord Touch Guide 2.0.",
      "Designed the frontend architecture of Rinspeed’s R&D infotainment concept car shown at CES 2016 and the Geneva Motor Show; built a Volkswagen tile-based prototype and a custom browser API bridge.",
      "Mentored developers, ran technical interviews and participated in customer workshops as senior developer.",
    ],
    stack: ["HTML5", "JavaScript", "WebKit", "QNX CAR 2", "WebSocket"],
    projectSlugs: ["myford-touch-guide", "automotive-infotainment"],
  },
  {
    period: "Jun 2010 – Jul 2011",
    title: "JavaScript Developer",
    company: "Envisionext · Odesa, Ukraine",
    summary: "Developed features and maintained a high-traffic web product.",
  },
];

export const background = {
  education: "Odesa I. I. Mechnikov National University · Specialist in International Relations and Affairs",
  languages: "English (full professional), Ukrainian and Russian (native), Arabic (elementary)",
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

export const approach = [
  {
    title: "Build platforms that support growth",
    description: "I build reusable frontend foundations that accommodate different brands, markets and customer experiences, with architecture that supports independent delivery.",
    proof: "Atheel KAFD launched in English and Arabic, with direct booking and a shared multi-brand Next.js architecture.",
    link: { label: "Explore the Atheel case study", href: "/work/adeera" },
  },
  {
    title: "Modernize while continuing to deliver",
    description: "I break complex migrations into manageable stages, establish clear technical boundaries and work with product managers to balance modernization with ongoing feature delivery.",
    proof: "At Provectus, four modules and an embedded online store were migrated and stabilized while product delivery continued.",
    link: { label: "Explore the Provectus case study", href: "/work/provectus" },
  },
  {
    title: "Grow engineering capability",
    description: "I develop engineers through mentoring, clear ownership and shared engineering standards. I establish delivery practices that make software changes easier to review and verify.",
    proof: "Grew the Provectus team from 3 to 12 engineers and introduced shared AI-agent rules and pull-request verification practices at Include Agency.",
    link: { label: "Explore my leadership experience", href: "/work/provectus" },
  },
];

export const engineeringPractice = {
  title: "Accountable AI-assisted engineering",
  paragraphs: [
    "At Include Agency, I established shared coding-agent rules and reusable skills, introduced automated pull-request checks and standardized developer verification and peer review.",
    "I use coding agents for well-defined implementation tasks, verify changes in the browser and through automated checks, and retain responsibility for architecture, UX decisions, code quality and releases.",
    "These practices helped catch code-level issues before QA, allowing QA to focus on user journeys.",
  ],
  evidence: [
    "Shared Claude Code and Codex rules adopted across agency projects",
    "Automated checks in GitHub Actions and Azure DevOps",
    "Developer browser verification with Playwright",
    "Pull-request templates with verification steps and assigned reviewers",
  ],
  harness: {
    title: "Reviewed specifications for AI-assisted migration",
    description: "I contributed a versioned frontend implementation contract to Include Agency’s internal SitecoreAI migration harness. Revision-bound plan approval, documented acceptance cases and frontend guidance gave coding agents a reviewed specification to implement against, with contract and Playwright regression tests.",
    proof: "I also ran the frontend work on an RFP migration proof of concept from Sitecore 9 JSS to SitecoreAI, adapting content and frontend data fetching to GraphQL. The proof of concept helped validate the migration approach and estimate.",
  },
};
