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
  sections: { title: string; text: string; detail?: string; exhibit?: "architecture" }[];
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
      { title: "Requirements and delivery ownership", text: "I joined in April 2024 as lead frontend developer, building on an Optimizely starter repository prepared by other developers. Our team included another frontend developer, a backend developer, QA, a project manager and a business analyst.", detail: "I was responsible for frontend requirements, implementation, estimates and multi-brand planning. I broke down the business analyst’s stories and estimated the frontend work through to the Atheel production launch." },
      { title: "From brand intent to buildable designs", text: "Working directly with the client’s design studio and brand agency, I reviewed Figma designs before implementation and planned the component library with them. We considered brand identity and motion alongside responsive layout, Arabic mirroring and performance constraints.", detail: "I translated the design and requirements into an Optimizely content model for blocks, page templates and reusable content items, checking the resulting GraphQL content shapes with CMS tooling. I reviewed the built UI against designs and fed UX corrections back to the studio." },
      { title: "One codebase, independent brand builds", text: "I led the Next.js frontend architecture. Each brand selected its own component variants and Tailwind design-token overrides at build time, with the shared base as a fallback. Each build shipped only that brand’s code.", detail: "I implemented dedicated Azure DevOps build pipelines and worked with the CTO on their rollout. The common library of 28 CMS block types and approximately 70 shared components reduced duplicated implementation effort when extending the platform.", exhibit: "architecture" },
      { title: "Multilingual launch and direct booking", text: "The Atheel KAFD Hotel site launched in English and fully mirrored Arabic. I integrated a third-party booking engine end to end so the site could serve as a direct booking channel.", detail: "When delivery depended on backend changes, I fixed missing properties and API response shapes in the Optimizely .NET backend. I investigated development and production incidents through logs and routed issues to the responsible team." },
      { title: "Evidence and outcomes", text: "Lighthouse 13.4 lab measurements from 27 August 2026 on controlled pre-production tests recorded performance scores of 100 on desktop (LCP 0.8 s) and 87 on mobile (LCP 3.9 s). The recorded accessibility score was 100 and best practices 96. Production SEO scored 100 in a separate check.", detail: "These are dated lab results. The difference in desktop and mobile performance illustrates the importance of evaluating the experience under different conditions, particularly for a visually rich hospitality site." },
      { title: "What I took from the project", text: "Planning reusable components with the brand and design teams early helps make distinct brand experiences feasible on a shared platform. Independent brand builds, explicit content contracts and multilingual review help preserve that flexibility through production delivery." },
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
