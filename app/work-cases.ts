import { projects } from "./profile";

type CaseImage = { src: string; width: number; height: number; alt: string; caption: string; source?: string };

export type WorkCase = {
  slug: string;
  title: string;
  context: string;
  role: string;
  summary: string;
  evidence: string;
  status?: string;
  image?: CaseImage;
  website?: { label: string; href: string };
  sections: { id?: string; title: string; text: string; detail?: string; exhibit?: "architecture" | "team" | "migration"; flow?: { steps: { title: string; description: string }[]; caption: string } }[];
};

export const workCases: WorkCase[] = [
  {
    slug: "adeera",
    title: "Adeera / Atheel KAFD Hotel",
    context: "Adeera Hospitality · Include Agency",
    role: projects.atheel.role,
    summary: projects.atheel.summary,
    evidence: "Live bilingual launch · One shared codebase · Independent brand builds",
    image: {
      ...projects.atheel.delivery.layouts[0],
      alt: "Atheel KAFD English homepage with introductory text alongside a photograph of the Riyadh skyline.",
      width: 1425,
      height: 700,
      caption: "English homepage of the live Atheel KAFD Hotel site.",
      source: projects.atheel.website.href,
    },
    sections: [
      { title: "The challenge — launching a platform designed for growth", text: "Adeera needed a frontend platform capable of supporting distinct hospitality brands and markets. The immediate delivery goal was to launch Atheel KAFD with a bilingual customer experience and direct booking.", detail: "As lead frontend developer from April 2024, I was responsible for frontend requirements, architecture, estimation and implementation through the production launch. I built on an Optimizely starter prepared by other developers and worked with another frontend developer, a backend developer, QA, a project manager and a business analyst. I broke down the analyst’s stories and estimated the frontend work." },
      { title: "From brand intent to buildable designs", text: "Working directly with the client’s design studio and brand agency, I reviewed Figma designs before implementation and planned the component library with them. We considered brand identity and GSAP motion alongside responsive layout, Arabic mirroring and performance constraints.", detail: "I translated the design and requirements into an Optimizely content model for blocks, page templates and reusable content items, checking the resulting GraphQL content shapes with CMS tooling. I reviewed the built UI against designs and fed UX corrections back to the studio." },
      { title: "One codebase, independent brand builds", text: "I led the Next.js frontend architecture. Each brand can select its own component variants and Tailwind design-token overrides at build time, with the shared base as a fallback. Each build ships only that brand’s code.", detail: "I implemented dedicated Azure DevOps build pipelines and worked with the CTO on their rollout. The common library of 28 CMS block types and approximately 70 shared components provides a reusable foundation for distinct brand builds.", exhibit: "architecture" },
      { title: "Multilingual launch and direct booking", text: "The Atheel KAFD Hotel site launched in English and fully mirrored Arabic. I integrated a third-party booking engine end to end so the site could serve as a direct booking channel.", detail: "When delivery depended on backend changes, I fixed missing properties and API response shapes in the Optimizely .NET backend. I investigated development and production incidents through logs and routed issues to the responsible team." },
      { title: "Evidence and outcomes", text: "Atheel KAFD launched as a bilingual, direct-booking hotel website. The shared platform provides 28 CMS block types and approximately 70 reusable components, with brand-specific builds supporting independent releases.", detail: "Lighthouse 13.4 lab measurements from 27 August 2026 on controlled pre-production tests recorded performance scores of 100 on desktop (LCP 0.8 s) and 87 on mobile (LCP 3.9 s). The recorded accessibility score was 100 and best practices 96. Production SEO scored 100 in a separate check. The desktop and mobile results illustrate the importance of evaluating the experience under different conditions." },
      { title: "What I took from the project", text: "Planning reusable components with the brand and design teams early helps make distinct brand experiences feasible on a shared platform. Independent brand builds, explicit content contracts and multilingual review help preserve that flexibility through production delivery." },
    ],
  },
  {
    slug: "provectus",
    title: "Provectus · Financial SaaS",
    context: "US-based B2B financial SaaS platform",
    role: "Technical Team Lead (Frontend)",
    summary: "I led the incremental modernization of an established B2B SaaS platform while keeping feature delivery moving, and developed a growing frontend team through hiring, mentoring and clear ownership.",
    evidence: "4 modules + embedded store migrated · Team growth from 3 to 12",
    sections: [
      { title: "The challenge — modernizing a product while growing its team", text: "The business needed to modernize an established financial SaaS platform while continuing to deliver roadmap features and expanding its frontend engineering capability.", detail: "I joined Provectus as a Senior JavaScript Developer in July 2017 and was promoted to Technical Team Lead in April 2018. Over six years as Technical Team Lead, I led frontend delivery for a US-based B2B financial SaaS platform and worked across product and engineering teams distributed between the US and Europe." },
      { title: "Modernization alongside feature delivery", text: "I led the incremental migration of the platform from a legacy frontend to Vue 2 and Vue 3. A micro-frontend architecture using dependency injection allowed legacy and Vue modules to run side by side during the transition.", detail: "We migrated module by module, completing and stabilizing four modules and an embedded online store over about a year, with pauses for ongoing work.", exhibit: "migration" },
      { title: "Planning across product and engineering", text: "I owned frontend estimates, planning and work breakdown with up to three product managers. We used past sprint velocity to flag risks early and agreed priorities when roadmap scope exceeded capacity. Larger features were split into sprint-sized increments.", detail: "I agreed API contracts with backend engineers during planning. We generated TypeScript types from the REST/OpenAPI specification and made breaking contract changes fail the build." },
      { title: "Developing engineers into leaders", text: "I designed the hiring process, conducted more than 40 interviews and hired about 10 engineers. As the team grew from 3 to 12 across three Scrum feature teams, I developed engineers into sub-team leads and established clear module ownership.", detail: "I used one-to-ones, a skills matrix, individual development plans and 360-degree reviews. New developers had onboarding plans and a buddy, and weekly team syncs included technical talks to share knowledge.", exhibit: "team" },
      { title: "Consistent engineering practices", text: "I introduced common review rules, developer checklists, PR templates with validation steps, Conventional Commits enforced by hooks, branch protection and required GitHub Actions checks. The team documented architecture decisions in Confluence and wrote unit and end-to-end tests in Jest.", detail: "With a separate Scrum manager, I participated in sprint planning, ran team ceremonies and introduced a Definition of Done and recurring technical-debt allocation." },
      { title: "Evidence and outcomes", text: "We completed and stabilized the migration of four modules and an embedded online store over approximately a year. Feature delivery continued during the transition. Over the broader six-year period, the frontend team grew from 3 to 12 engineers across three feature teams, with developers progressing into leadership roles and most sprints closing as committed.", detail: "There were only three departures from the frontend team during those six years." },
      { title: "What I took from the project", text: "Shared standards and clear ownership matter as much as technical migration boundaries when a team grows. Breaking changes into manageable increments and agreeing contracts early can help a team modernize while delivering product work." },
    ],
  },
  {
    slug: "kerzner",
    title: projects.kerzner.title,
    context: projects.kerzner.context,
    role: projects.kerzner.role,
    summary: projects.kerzner.summary,
    evidence: "15+ sites supported · Accessibility improvements toward WCAG 2.2 AA",
    image: projects.kerzner.image,
    sections: [
      { title: "Improving established customer experiences", text: "Kerzner operated a portfolio of customer-facing hospitality websites with shared frontend foundations and distinct brand experiences. I led frontend support across these sites, working with product and marketing teams on ongoing improvements, accessibility and booking integrations.", detail: "Through Include Agency, I led a two-person frontend team supporting its hotel, resort, attraction and restaurant sites in 2025–2026. The wider team had developed the existing shared Sitecore platform before my involvement." },
      { title: "Shared foundations and distinct brands", text: "The Sitecore sites included Atlantis, Aquaventure World, Bab Al Shams and One&Only. The Link at One&Only One Za’abeel and its restaurant sites used Contentstack. The existing Sitecore global template combined Next.js 11, Sitecore JSS 16 and Uniform.", detail: "I worked within that shared component architecture, supporting individual sites while adding brand-specific theming on Sitecore." },
      { id: "accessibility", title: "Portfolio accessibility program", text: "I led the accessibility program toward WCAG 2.2 AA on the shared Sitecore template used by Atlantis The Palm, Atlantis The Royal, Aquaventure World, Bab Al Shams and One&Only. My work addressed semantic HTML, keyboard navigation, focus management and accessible forms and booking flows with the product and marketing teams.", detail: "I also integrated the SelfBook booking widget on Sitecore. Responsive and cross-browser verification were part of our wider delivery practices, including real-device iOS Safari testing. When third-party booking integrations failed, I investigated production incidents and escalated vendor issues to the responsible team." },
      { title: "Evidence and outcomes", text: "Our support covered 15+ sites. The existing global Sitecore template contained 92 shared rendering components in the November 2026 repository inventory, providing a common surface for accessibility remediation. Beyond ongoing support, I added structured data for AI search on Sitecore sites." },
      { title: "What I took from the project", text: "Working with an established platform calls for careful changes to shared components, responsive checks and collaboration with the people responsible for each brand experience." },
    ],
  },
  {
    slug: "optimizely-accelerator",
    title: projects.accelerator.title,
    context: projects.accelerator.context,
    role: "Primary frontend engineer",
    summary: projects.accelerator.summary,
    evidence: "30+ CMS components · 120+ Vitest test files (Nov 2026)",
    status: "In development as of December 2026.",
    image: projects.accelerator.image,
    website: projects.accelerator.website,
    sections: [
      { title: "Establishing a reusable engineering foundation", text: "Include Agency needed a reusable foundation for future Optimizely CMS projects. As its primary frontend engineer, I built a starter supporting multiple brands, sites and locales, with an emphasis on consistent implementation and automated verification.", detail: "I began work on the agency’s product in May 2026." },
      { title: "Designing for different brands and markets", text: "The starter combines multi-brand, multi-site and multi-locale support with role-based CMS management, right-to-left layouts and light and dark themes. It uses Next.js 16 App Router, React 19, Tailwind CSS 4 and Optimizely CMS SaaS with Optimizely Graph.", detail: "I designed content types for reusable blocks, page templates and content items and checked their GraphQL shapes against the CMS. The starter includes preconfigured frontend hosting and defaults for search and AI discoverability." },
      { title: "Developer experience and delivery checks", text: "I built the reusable CMS component library and its Storybook examples. Node.js scripts generate TypeScript types from the Optimizely Graph schema, and CI checks schema synchronization, with scheduled type refreshes.", detail: "Pre-commit gates and automated Vitest checks with coverage support the development workflow. Across Include Agency, I introduced a common PR process with automated checks, developer verification steps and assigned reviewers to catch code-level issues before QA." },
      { title: "Evidence and maturity", text: "The November 2026 repository inventory recorded 30+ CMS components and 120+ Vitest test files with coverage in CI. The test figure counts files, each of which can contain multiple tests.", detail: "The accelerator was designed to take a new Optimizely CMS project to a branded, production-ready site in hours. It remained in development, with no client rollout when my contract ended in December 2026. The setup time was a design goal." },
      { title: "What I took from the project", text: "A reusable starter needs both a flexible content model and a dependable development workflow. Typed CMS contracts, component examples and automated checks give teams a consistent foundation to extend." },
    ],
  },
  {
    slug: "search-discoverability",
    title: "Search discoverability · Aleta.io and Kerzner",
    context: "Include Agency · Next.js, DatoCMS and Sitecore",
    role: "Frontend engineer",
    summary: "I implemented AI-search and technical SEO foundations for Aleta.io with an external SEO agency, including server-rendered, CMS-driven structured data, content feeds and sitemap validation. I also added structured data to Kerzner’s Sitecore sites.",
    evidence: "Server-rendered JSON-LD · JSON content feed · CI sitemap validation",
    website: { label: "Visit Aleta.io", href: "https://aleta.io/" },
    sections: [
      { title: "Making CMS content discoverable", text: "The objective was to make CMS-managed material accessible to search engines and AI discovery systems. I implemented the technical SEO and generative engine optimization (GEO) work for Aleta.io on Next.js and DatoCMS, collaborating with the external agency responsible for SEO strategy." },
      { title: "Structured data and content feeds", text: "I built a CMS-driven schema.org JSON-LD system and moved structured data from client-side fetching to server rendering. I implemented an FAQ section with FAQPage schema, llms.txt and a JSON AI content feed.", detail: "I added canonical URLs, robots rules for AI search crawlers, and a sitemap validated in CI. The implementation also included build-time snapshots of published slugs and CMS-driven image alt text.", flow: { steps: [{ title: "CMS content", description: "DatoCMS fields and published pages" }, { title: "Next.js rendering", description: "Server-rendered schema.org JSON-LD" }, { title: "Discovery resources", description: "FAQ schema, sitemap, llms.txt and content feed" }], caption: "Conceptual content-to-discovery flow implemented for Aleta.io." } },
      { title: "Extending customer-facing platforms", text: "On Kerzner’s Sitecore sites, I also added structured data for AI search as part of ongoing platform improvements. Across both projects, the implemented capability was structured, discoverable content and verifiable technical SEO foundations." },
    ],
  },
  {
    slug: "ai-assisted-rfp",
    title: "AI-assisted RFP workflow",
    context: "Include Agency · Internal presales workflow",
    role: "Frontend lead and technical presales contributor",
    summary: "I built a reusable Codex workflow for preparing technical RFP and RFI responses, using structured knowledge from past work to support frontend architecture, risk assessment, estimates and delivery phasing.",
    evidence: "Bid preparation from about 2 weeks to about 4 days on average (depending on bid size)",
    sections: [
      { title: "Making technical presales repeatable", text: "I wrote frontend architecture sections and estimates for RFP and RFI responses and presented proposed solutions to clients. I built a Codex skill using structured knowledge from the agency’s earlier bids and estimates to make the preparation workflow repeatable." },
      { title: "From requirements to a reviewed response", text: "The workflow supported requirements analysis, frontend architecture, technical risks, estimation and delivery phasing. It drew on previous bid knowledge while keeping technical judgment and review with the engineer. My estimation practice used three-point effort estimates.", flow: { steps: [{ title: "Inputs", description: "Requirements and structured knowledge from previous work" }, { title: "Codex workflow", description: "Architecture, risks, estimates and delivery phasing" }, { title: "Engineer review", description: "Verify the proposed technical solution and estimate" }], caption: "Simplified workflow showing how previous knowledge supported a reviewed technical response." } },
      { title: "Adoption and outcome", text: "I shared the reusable skill through the agency’s internal skill set and introduced it in AI enablement sessions. Bid preparation fell from about two weeks to about four days on average, depending on bid size. This is an approximate result for the technical presales preparation workflow." },
    ],
  },
  {
    slug: "myford-touch-guide",
    title: "MyFord Touch Guide 2.0",
    context: "Ford · Luxoft · Software Engineer role (2011–2013)",
    role: "Sole frontend developer on the training application",
    summary: "I implemented the entire frontend UI for an interactive training application simulating Ford’s MyFord Touch infotainment system. The application helped drivers understand its controls through a familiar interface and guided help.",
    evidence: "Complete frontend UI implementation · HTML5 · Interactive infotainment training",
    sections: [
      { title: "The challenge — recreating a familiar interface", text: "The training application simulated the in-vehicle infotainment system so drivers could learn the controls through an interactive experience." },
      { title: "Complete frontend implementation", text: "As the sole frontend developer on the application, I built its entire HTML5 UI, matching the layout and behavior of the head unit. The project covered Climate, Phone, Entertainment and Navigation screens, with an avatar-based guided help mode." },
      { title: "Customer-facing interaction", text: "The project gave me early experience translating complex, domain-specific interactions into a usable and familiar frontend, with responsibility for the whole application UI." },
    ],
  },
  {
    slug: "sitecore-accelerator",
    title: "SitecoreAI accelerator modernization",
    context: "Include Agency · Sitecore XM Cloud accelerator",
    role: "Lead Frontend Engineer · Accelerator contributor",
    summary: "I drove the agency’s SitecoreAI starter upgrade to Content SDK 2 and Next.js 16, with a staged React Server Components migration and CI schema-drift and security gates.",
    evidence: "Content SDK 2 and Next.js 16 upgrade · Staged RSC migration · CI release gates",
    sections: [
      { title: "Modernizing a reusable foundation", text: "The agency’s existing Sitecore XM Cloud starter needed to adopt Content SDK 2 and Next.js 16. I drove the upgrade and the modernization of its frontend architecture while working within the existing shared component base." },
      { title: "A staged React Server Components migration", text: "I drove the React Server Components migration in separate pull-request waves, beginning with shared contracts and then moving component views to server rendering with client islands where interaction was required. This gave the team incrementally reviewable changes." },
      { title: "CI and engineering quality", text: "I hardened CI with required frontend validation, deterministic component maps, CMS schema-drift and generated-artifact checks, and secret-scanning release gates. I also integrated Storybook and Vitest alongside the project’s existing tooling." },
    ],
  },
  {
    slug: "enterprise-advertising-platform",
    title: "Enterprise advertising platform redesign",
    context: "Lohika · 2016–2017 · Enterprise digital advertising",
    role: "Technical Team Lead",
    summary: "I led frontend delivery of a React redesign for an enterprise digital-advertising platform, covering campaign performance dashboards, reach forecasting, user management and a campaign-setup wizard.",
    evidence: "React redesign · Product workflows · Frontend delivery leadership",
    sections: [
      { title: "Supporting complex business workflows", text: "The product was used by global brands to plan, buy and measure advertising campaigns. Our redesign covered campaign performance, audience reach forecasting before launch, user management and a step-by-step campaign setup experience." },
      { title: "Frontend planning and delivery", text: "I led the frontend team on the React redesign, broke work down into deliverable tasks, ran team syncs, assigned responsibilities and tracked delivery. This was an early example of combining frontend engineering with technical team leadership." },
    ],
  },
  {
    slug: "automotive-infotainment",
    title: "Automotive infotainment engineering",
    context: "Luxoft · 2011–2016 · Automotive R&D",
    role: "Software Engineer, then Senior Software Developer",
    summary: "I built HTML5 in-car HMI prototypes for Ferrari, Ford and Delphi, then designed the frontend architecture of Rinspeed’s R&D infotainment concept car and developed a Volkswagen head-unit prototype.",
    evidence: "WebKit and QNX CAR 2 · Real-time vehicle data · CES 2016 concept car",
    sections: [
      { title: "Web technology in embedded automotive systems", text: "I built HTML5 interfaces for prototype in-car head units on WebKit and QNX CAR 2. The interfaces supported touch and rotary controls, live vehicle data over WebSocket, media playback, AM/FM/DAB radio and embedded navigation." },
      { title: "Architecture and prototyping", text: "As a Senior Software Developer, I designed the frontend architecture of Rinspeed’s R&D infotainment concept car, shown at CES 2016 and the Geneva Motor Show. I also built a tile-based HMI prototype for Volkswagen’s next-generation head unit and a custom browser API bridge for window and application control." },
      { title: "Early technical leadership", text: "Alongside hands-on engineering, I mentored developers, conducted technical interviews and participated in customer workshops." },
    ],
  },
];

export const selectedWorkSlugs = ["adeera", "provectus", "kerzner", "optimizely-accelerator"] as const;

export const workGroups = [
  { title: "Product and platform engineering", slugs: ["adeera", "provectus", "kerzner", "optimizely-accelerator", "sitecore-accelerator"] },
  { title: "Customer experience and delivery practices", slugs: ["search-discoverability", "ai-assisted-rfp"] },
  { title: "Earlier product engineering", slugs: ["enterprise-advertising-platform", "myford-touch-guide", "automotive-infotainment"] },
];
