import { projects } from "./profile";

type CaseImage = { src: string; width: number; height: number; alt: string; caption: string; source?: string };

type WorkCase = {
  slug: string;
  title: string;
  context: string;
  role: string;
  summary: string;
  evidence: string;
  image?: CaseImage;
  sections: { title: string; text: string }[];
};

export const workCases: WorkCase[] = [
  {
    slug: "adeera",
    title: "Adeera / Atheel KAFD Hotel",
    context: "Adeera Hospitality · Include Agency",
    role: projects.atheel.role,
    summary: "Led frontend architecture and delivery of a multi-brand hotel platform through the launch of Atheel KAFD in English and Arabic, including direct booking.",
    evidence: "28 CMS blocks · ~70 shared components",
    image: {
      ...projects.atheel.delivery.layouts[0],
      alt: "Atheel KAFD English homepage with introductory text alongside a photograph of the Riyadh skyline.",
      width: 1425,
      height: 700,
      caption: "English homepage of the live Atheel KAFD Hotel site.",
      source: projects.atheel.website.href,
    },
    sections: [
      { title: "Context and role", text: "I joined the Adeera platform in April 2024 as lead frontend developer, working with a frontend colleague, backend developer, QA, project manager and business analyst through the Atheel KAFD production launch." },
      { title: "Challenge and decisions", text: "The platform needed distinct hotel brand experiences with a maintainable shared foundation. We used one Next.js codebase, brand-level design tokens and component overrides, and separate build pipelines for each brand." },
      { title: "My contributions", text: "I led frontend architecture, implementation and estimation, designed the CMS content model, reviewed designs with the client’s design studio and brand agency, and integrated the third-party booking engine end to end." },
      { title: "Evidence and outcomes", text: "Atheel launched with mirrored English and Arabic layouts and direct booking. The shared platform included 28 CMS block types and approximately 70 shared components." },
      { title: "Lessons", text: "Planning component boundaries with design and brand partners helps reconcile visual differences with a reusable frontend foundation." },
    ],
  },
  {
    slug: "provectus",
    title: "Provectus · Financial SaaS",
    context: "US-based B2B financial SaaS platform",
    role: "Technical Team Lead (Frontend)",
    summary: "Grew a frontend team from 3 to 12 engineers and led incremental modernization from a legacy frontend to Vue while supporting ongoing product delivery.",
    evidence: "3 → 12 engineers · 3 feature teams",
    sections: [
      { title: "Context and role", text: "I joined as a Senior JavaScript Developer in 2017 and was promoted to Technical Team Lead in April 2018. I led frontend delivery for six years on a US-based B2B financial SaaS platform." },
      { title: "Challenge and decisions", text: "The product needed to modernize while continuing to ship features. A micro-frontend architecture let legacy and Vue modules coexist, enabling a gradual migration to Vue 2 and Vue 3." },
      { title: "My contributions", text: "I designed the hiring process, interviewed over 40 candidates and developed engineers into sub-team leads. I coordinated planning with product managers and backend teams, established code-review standards and introduced OpenAPI-generated contracts that failed the build on breaking changes." },
      { title: "Evidence and outcomes", text: "The team grew from 3 to 12 engineers across three feature teams. Four modules and an embedded online store were migrated and stabilized over about a year." },
      { title: "Lessons", text: "Incremental architecture changes and shared engineering practices can give an expanding team a path to deliver and modernize in parallel." },
    ],
  },
  {
    slug: "optimizely-accelerator",
    title: projects.accelerator.title,
    context: projects.accelerator.context,
    role: "Primary frontend engineer",
    summary: "Built a reusable multi-site and multilingual frontend foundation with Storybook, schema-driven type generation and automated CI checks.",
    evidence: "30+ CMS components · 120+ Vitest test files",
    image: projects.accelerator.image,
    sections: [
      { title: "Context and role", text: "I built Include Agency’s Optimizely SaaS accelerator as its primary frontend engineer. It was still in development when my contract ended in December 2026." },
      { title: "Challenge and decisions", text: "The accelerator was designed to shorten the setup of branded sites through reusable components, multi-site and multi-locale support and right-to-left layouts." },
      { title: "My contributions", text: "I developed the Next.js foundation, CMS content models and component library, with GraphQL schema-driven TypeScript generation, Storybook and CI checks for schema changes." },
      { title: "Evidence and outcomes", text: "The November 2026 repository inventory included 30+ CMS components and 120+ Vitest test files with coverage in CI." },
      { title: "Lessons", text: "Putting typed CMS contracts and component examples alongside the starter gives developers a consistent foundation to extend." },
    ],
  },
  {
    slug: "kerzner",
    title: projects.kerzner.title,
    context: projects.kerzner.context,
    role: projects.kerzner.role,
    summary: "Led frontend support and accessibility improvements across a portfolio of hospitality sites, working with product and marketing teams.",
    evidence: "15+ sites supported · 92 shared Sitecore rendering components",
    image: projects.kerzner.image,
    sections: [
      { title: "Context and role", text: "Through Include Agency, I led a two-person frontend team supporting Kerzner’s hotel, resort, attraction and restaurant sites in 2025–2026." },
      { title: "Challenge and decisions", text: "The existing Sitecore and Contentstack sites required brand-specific updates and ongoing support. Shared Sitecore rendering components provided a common place to improve accessibility." },
      { title: "My contributions", text: "I led accessibility work toward WCAG 2.2 AA, integrated the SelfBook booking widget, added brand-specific theming and implemented structured data for AI search on Sitecore sites." },
      { title: "Evidence and outcomes", text: "Our support covered 15+ sites. The existing global Sitecore template contained 92 shared rendering components." },
      { title: "Lessons", text: "Improvements to shared components can benefit multiple brand sites while preserving their individual experiences." },
    ],
  },
];
