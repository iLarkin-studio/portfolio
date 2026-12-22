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
  website?: { label: string; href: string };
  sections: { title: string; text: string; detail?: string; exhibit?: "architecture" | "team" | "migration" }[];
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
      { title: "Six years of technical leadership", text: "I joined Provectus as a Senior JavaScript Developer in July 2017 and was promoted to Technical Team Lead in April 2018. Until April 2024, I led frontend delivery for a US-based B2B financial SaaS platform, with product, backend and frontend teams distributed across the US and Europe.", detail: "The challenge was to grow the frontend team while modernizing a legacy platform and continuing feature delivery." },
      { title: "Growing engineers into leaders", text: "I designed the hiring process, conducted more than 40 interviews and hired about 10 engineers. As the team grew from 3 to 12 across three Scrum feature teams, I developed engineers into sub-team leads and established clear module ownership.", detail: "I used one-to-ones, a skills matrix, individual development plans and 360-degree reviews. New developers had onboarding plans and a buddy, and weekly team syncs included technical talks to share knowledge.", exhibit: "team" },
      { title: "Modernization alongside feature delivery", text: "I led the incremental migration of the platform from a legacy frontend to Vue 2 and Vue 3. A micro-frontend architecture using dependency injection allowed legacy and Vue modules to run side by side during the transition.", detail: "We migrated module by module, completing and stabilizing four modules and an embedded online store over about a year, with pauses for ongoing work.", exhibit: "migration" },
      { title: "Planning across product and engineering", text: "I owned frontend estimates, planning and work breakdown with up to three product managers. We used past sprint velocity to flag risks early and agreed priorities when roadmap scope exceeded capacity. Larger features were split into sprint-sized increments.", detail: "I agreed API contracts with backend engineers during planning. We generated TypeScript types from the REST/OpenAPI specification and made breaking contract changes fail the build." },
      { title: "Consistent engineering practices", text: "I introduced common review rules, developer checklists, PR templates with validation steps, Conventional Commits enforced by hooks, branch protection and required GitHub Actions checks. The team documented architecture decisions in Confluence and wrote unit and end-to-end tests in Jest.", detail: "With a separate Scrum manager, I participated in sprint planning, ran team ceremonies and introduced a Definition of Done and recurring technical-debt allocation." },
      { title: "Evidence and outcomes", text: "The frontend team grew to 12 across three feature teams, with engineers progressing into leadership roles and only three departures over the six-year period. The migration of four modules and an embedded online store was completed and stabilized, and most sprints closed as committed." },
      { title: "What I took from the project", text: "Shared standards and clear ownership matter as much as technical migration boundaries when a team grows. Breaking changes into manageable increments and agreeing contracts early can help a team modernize while delivering product work." },
    ],
  },
  {
    slug: "optimizely-accelerator",
    title: projects.accelerator.title,
    context: projects.accelerator.context,
    role: "Primary frontend engineer",
    summary: "Built a reusable multi-site and multilingual frontend foundation with Storybook, schema-driven type generation and automated CI checks.",
    evidence: "30+ CMS components · 120+ Vitest test files (Nov 2026)",
    image: projects.accelerator.image,
    website: projects.accelerator.website,
    sections: [
      { title: "Building a reusable frontend foundation", text: "I built Include Agency’s Optimizely SaaS accelerator as its primary frontend engineer, beginning in May 2026. The aim was to give new CMS projects a reusable foundation for branded sites across multiple markets." },
      { title: "Designing for different brands and markets", text: "The starter combines multi-brand, multi-site and multi-locale support with role-based CMS management, right-to-left layouts and light and dark themes. It uses Next.js 16 App Router, React 19, Tailwind CSS 4 and Optimizely CMS SaaS with Optimizely Graph.", detail: "I designed content types for reusable blocks, page templates and content items and checked their GraphQL shapes against the CMS. The starter includes preconfigured frontend hosting and defaults for search and AI discoverability." },
      { title: "Developer experience and delivery checks", text: "I built the reusable CMS component library and its Storybook examples. Node.js scripts generate TypeScript types from the Optimizely Graph schema, and CI checks schema synchronization, with scheduled type refreshes.", detail: "Pre-commit gates and automated Vitest checks with coverage support the development workflow. Across Include Agency, I introduced a common PR process with automated checks, developer verification steps and assigned reviewers to catch code-level issues before QA." },
      { title: "Evidence and maturity", text: "The November 2026 repository inventory recorded 30+ CMS components and 120+ Vitest test files with coverage in CI. The test figure counts files, each of which can contain multiple tests.", detail: "The accelerator was designed to take a new Optimizely CMS project to a branded, production-ready site in hours. It remained in development, with no client rollout when my contract ended in December 2026. The setup time was a design goal." },
      { title: "What I took from the project", text: "A reusable starter needs both a flexible content model and a dependable development workflow. Typed CMS contracts, component examples and automated checks give teams a consistent foundation to extend." },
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
      { title: "Supporting an established hospitality portfolio", text: "Through Include Agency, I led a two-person frontend team supporting Kerzner’s hotel, resort, attraction and restaurant sites in 2025–2026, working closely with its product and marketing teams.", detail: "Include Agency had an established relationship with Kerzner and the existing shared Sitecore platform was developed by the wider team before my involvement." },
      { title: "Shared foundations and distinct brands", text: "The Sitecore sites included Atlantis, Aquaventure World, Bab Al Shams and One&Only. The Link at One&Only One Za’abeel and its restaurant sites used Contentstack. The existing Sitecore global template combined Next.js 11, Sitecore JSS 16 and Uniform.", detail: "I worked within that shared component architecture, supporting individual sites while adding brand-specific theming on Sitecore." },
      { title: "Accessibility and booking", text: "I led the accessibility program toward WCAG 2.2 AA, addressing semantic HTML, keyboard navigation, focus management and accessible forms and booking flows. I also integrated the SelfBook booking widget on Sitecore.", detail: "Responsive and cross-browser verification were part of our wider delivery practices, including real-device iOS Safari testing. When third-party booking integrations failed, I investigated production incidents and escalated vendor issues to the responsible team." },
      { title: "Evidence and outcomes", text: "Our support covered 15+ sites. The existing global Sitecore template contained 92 shared rendering components in the November 2026 repository inventory, providing a common surface for accessibility remediation. Beyond ongoing support, I added structured data for AI search on Sitecore sites." },
      { title: "What I took from the project", text: "Working with an established platform calls for careful changes to shared components, responsive checks and collaboration with the people responsible for each brand experience." },
    ],
  },
];
