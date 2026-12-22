# Igor Zhavoronkin — portfolio redesign and implementation plan

Status: Phases 1–6 agreed. Phase 7 plan approved by Igor; Round 0 accepted. Igor authorized automatic progression through subsequent implementation and review rounds, subject to the workflow below.

Integration branch: `codex/portfolio-improvements`.

This plan records the positioning, storytelling, content, visual direction and experience architecture agreed during the December 22, 2026 portfolio strategy review. The [previous portfolio plan](PORTFOLIO_PLAN.md), existing code and prior audits provide baseline evidence and release history.

## 1. Purpose and positioning

The primary audience is recruiters, hiring managers and engineering leaders assessing Igor for hands-on Senior or Staff Frontend Engineer, frontend platform engineering and technical leadership opportunities. The portfolio should communicate his professional identity and value within the first ten seconds. An interested technical visitor can then examine his decisions, collaboration, personal contributions and delivery outcomes.

The approved headline is:

> I lead frontend engineering from architecture to production.

The approved supporting statement is:

> I build scalable frontend platforms, bring product, design and engineering teams together, and help developers grow.

Use the held title Lead Frontend Engineer. Present Staff Frontend Engineer as a target opportunity. Maintain the verified Bucharest location and availability for European opportunities, B2B contracts and permanent roles.

The professional story combines three strengths:

- Architecture and engineering — shared frontend systems, maintainable components and complex technical decisions.
- Cross-functional delivery — connecting brand, design, product and engineering requirements, and seeing work through to production.
- Engineering leadership — mentoring developers, developing teams and improving delivery practices.

## 2. Experience architecture

Use a concise homepage with dedicated, progressively detailed cases. The primary navigation is Approach, Work, Recommendations and Contact. The full-name link returns visitors to the introduction. Case study pages include a clear return to selected work and a contact path.

### Homepage

| Section | Visitor outcome | Content |
|---|---|---|
| Introduction | Understand who Igor is and what he brings | Name, held role, location, approved positioning, full-width WebGL wave, rotating professional focus, Explore my work and Get in touch |
| Approach | Understand how Igor works | Three concise descriptions of architecture, delivery and engineering leadership |
| Selected work | Identify relevant work and open deeper evidence | Two prominent flagship cases and two supporting cases |
| Career journey | Understand experience and progression | Compact role and employer timeline, with an optional short personal background note if approved |
| Recommendations | Read credible perspectives on working with Igor | Four curated, attributed recommendations |
| Currently exploring | Discover recent experimentation and interests | AI-assisted engineering, agent workflows and Job Radar |
| Contact | Understand future direction and initiate a conversation | Target opportunities, availability, direct email and LinkedIn |
| Recruiter role-match interaction | Explore how Igor's verified experience aligns with a particular vacancy | A contextual homepage action opens a lightweight role-match dialog; placement is settled in its own design review |

The recruiter can scan the introduction, project summaries, timeline and recommendations. The technical hiring manager can use the project links to investigate architectural decisions, alternatives, constraints, outcomes and personal responsibility.

### Project routes

| Proposed route | Scope |
|---|---|
| `/work/adeera` | Flagship: multi-brand frontend architecture and end-to-end cross-functional delivery |
| `/work/provectus` | Flagship: team development and incremental SaaS modernization |
| `/work/optimizely-accelerator` | Supporting case: reusable platform foundations and developer experience |
| `/work/kerzner` | Supporting case: multi-site frontend support and quality improvements |

Each case uses a shared reading structure: project context, role and team, challenge, decisions, personal contributions, evidence and outcomes, and lessons. The length and visual exhibits follow the substance of the particular project. A flagship case receives more depth than a supporting case.

## 3. Content and evidence

Use the career-profile facts register at `C:\Users\zhavo\career-profile\facts.md` as the primary factual source. The interview during the strategy review supplies Igor's perspective on collaboration, trade-offs and motivation. Confirm new public claims against the register or Igor's explicit evidence before release.

### Adeera / Atheel KAFD Hotel

- Context and contribution: lead frontend developer through the production launch of Atheel KAFD Hotel, delivered through Include Agency. The project already had an initial starter repository when Igor joined.
- Tell the delivery journey from requirements and estimation, through brand and design studio collaboration, architecture, development, release and relevant confirmed support.
- Illustrate the key design-performance decision: evaluating brand and animation ambitions alongside performance, multilingual layout and responsive constraints. Seek a concrete example for the long-form case.
- Show the shared Next.js architecture, per-brand component and token overrides, independent builds and pipelines, approximately 100 components (28 CMS blocks and about 70 shared components), English and Arabic RTL, and third-party direct booking integration.
- Use the real Atheel website and approved English/Arabic exhibits. Lighthouse results can be considered with their recorded date, desktop and mobile scores, controlled pre-production lab context and appropriate qualifications.
- Relevant facts: P2, P3, P8, P11, P15, P16, P18, P21, P22 and P23.

### Provectus

- Present the leadership and technical modernization as a single six-year story for a US-based B2B financial SaaS platform.
- Show team growth from 3 to 12 engineers across three feature teams, 40+ interviews, about 10 hires, development into sub-team leads, and three departures over the six-year period where useful.
- Explain the incremental legacy-to-Vue migration, four modules and an embedded store, and the micro-frontend approach that supported coexistence during the transition.
- Show the collaboration with product managers and backend teams, OpenAPI-generated contracts, shared code-review practices, planning and mentoring.
- Use original, sanitized diagrams or illustrations of team growth and migration architecture. Keep the client's identity and proprietary material confidential.
- Relevant facts: F5, F6, F7, F10 and F17.

### Supporting cases

- Optimizely accelerator (P5, P12, P13, P22, P25): Include Agency's product, developed by Igor as primary engineer. Focus on reusable components, multisite/localization, GraphQL schema-driven type generation, Storybook and CI checks. Reconcile historical component and test counts with their measurement dates and definitions. Distinguish the accelerator's intended setup time from observed client delivery, and confirm the demo and image availability.
- Kerzner (P1, P16, P25): frontend support across 15+ sites, 92 shared Sitecore rendering components, accessibility work toward WCAG 2.2 AA, brand theming, booking and structured data. Give the agency and existing platform appropriate credit. The [Include Agency case study](https://www.includeagency.com/experience/kerzner-sitecore) is context and a candidate source for an attributed exhibit; its business uplift metrics have separate attribution.

### Recommendations, current work and career direction

- Rune Alblas — engineering and client trust from Igor's manager.
- Yevhenii Slavin — team leadership, product collaboration and hands-on engineering from a former direct report.
- Oliver Stutz — engineering quality, UX detail and reliability from a client.
- Kamil Kleszczewski — project ownership, technical collaboration and practical AI-assisted development from an engineering colleague.

Use exact excerpts checked against the received LinkedIn recommendations, with the appropriate name, role and relationship. Obtain permission for public republication and attribution.

Show Job Radar as a current, independently developed project. It has a private working dashboard with discovery, persistence and deduplication, and a deterministic intelligence track. The public showcase should use synthetic data and describe AI-powered analysis according to its actual implementation status. The other agreed personal project ideas (Agent Workflow Inspector, Design-to-Code Quality Review, Multi-brand Platform Playground) are future candidates for later, clearly labelled showcases after development. The career timeline can mention earlier automotive engineering and digital-advertising experience. Consider the previous international-relations and diplomatic-protocol experience in a short personal note with Igor's approval.

## 4. Visual direction and hero interaction

Follow the approved clean, light portfolio direction, informed by Anton Nevin's reference portfolio and the Taste Skill's principles of direct language, restrained visual design and real evidence. The visual identity is Igor's own.

- Use Inter or an equivalent familiar sans-serif with a normal-weight headline, black/charcoal text, a white foundation and light-grey project surfaces.
- Use a consistent grid, generous whitespace, clear navigation, proportionate headings and genuine imagery. Project imagery and engineering exhibits provide visual interest.
- Present Adeera and Provectus with larger, clear summaries. Use lighter, compact supporting cases below. Avoid repeated decorative labels and excessive technologies or badges.
- Incorporate Igor's authentic portrait when a suitable, approved asset is supplied. Select its position in the hero or biographical portion based on the rendered composition.
- The approved creative direction is light. Review the existing theme toggle during the foundation round to settle its place in the new design. The light theme is the primary review target.

### Hero motion

The approved hero prototype pairs a full-width, understated abstract WebGL wave with an automatic professional-focus slider. The stable headline, supporting statement and calls to action sit above the graphical layer, with the wave visually softened behind reading regions.

The three rotating focus states are:

| Focus | Example evidence |
|---|---|
| Architecture | One shared Next.js architecture for distinct hotel brands |
| Delivery | Cross-functional collaboration through production launch |
| Leadership | A frontend team grown from 3 to 12 engineers |

Rotate the focus every five seconds, with manual selection and a clear pause/resume action. Preserve sufficient space for all three copy lengths so the layout is stable. Pause the automatic rotation during focus and hover. Respect reduced motion with a static background and manual selection.

Implement the wave as a small isolated client component using the existing Next.js/React stack and a native WebGL canvas. Keep the main semantic hero and its first evidence state server-rendered. Initialize the visual enhancement after the readable content is present. Provide an intentional static fallback, handle unavailable or lost graphics contexts, cap rendering resolution, stop updates while offscreen or document-hidden, and release animation, observer and graphics resources on cleanup. Use restrained CSS transitions or the Web Animations API for the slider where appropriate. Validate WebGL on actual browsers and devices before accepting its production implementation.

### Recruiter role-match interaction

The recruiter can open an accessible dialog from the homepage, paste a job description or attach a supported document, and compare the requirements with Igor's verified public experience. The interaction should feel concise, polished and exploratory, with meaningful animated numbers and a clear route to contact or relevant case evidence.

- Design a clear entry point such as **Explore my fit for your role** near the work or contact journey. Review the placement with the homepage so it complements the primary introduction and project actions.
- Include a text area and attachment control. Target plain text, text-based PDF and DOCX documents, with reasonable file and length limits, lazy-loaded parsing as needed, and clear advice for unsupported files, scanned documents and extraction errors.
- Compare explicit job requirements with a curated, structured representation of Igor's public profile. Reuse the same verified public content that powers the portfolio; protect confidential portions of the career register and private project data.
- Present a short summary, for example an evidence-match percentage or count with an animated indicator, strongest matching requirements, one or two gaps or discussion points, plus links to the best supporting cases. Distinguish required and preferred criteria and disclose uncertain or unassessed items. Explain how the displayed match is calculated and avoid implying a hiring probability or a definitive suitability decision. Show an insufficient-evidence state when the input cannot support a meaningful score.
- Start with locally processed text and deterministic evidence matching where practical. Evaluate whether language-model-assisted requirement extraction or semantic matching materially improves the result against a synthetic evaluation set. An external AI service, if selected, requires a separately agreed data flow, provider, cost and processing disclosure before integration. Keep the scoring and cited profile evidence inspectable even when AI assists extraction.
- Process submitted job descriptions in transient memory by default. Keep document contents out of analytics, session recordings, URL parameters, public structured data, search indexes and logs. If server processing is later approved, resolve retention, provider handling, access, size limits, rate limits and data minimization before launch.
- Treat job descriptions and uploads as untrusted input. Validate file and text constraints, display extracted text safely, and prevent embedded instructions from overriding the verified profile or scoring rules. Make the match feature supplementary to the published profile and the recruiter's own assessment.
- Verify loading, editing, invalid attachment and empty-input handling, keyboard and focus management, cancellation, repeat assessment and reset. Animate results with a reduced-motion alternative and keep the result meaning available in plain text.

Review the dialog and results with synthetic vacancy examples covering a strong match, partial match, missing requirements, contradictory or insufficient descriptions and malformed files. Include checks that a manipulated description cannot induce invented experience claims or an artificially perfect match.

## 5. Privacy, consent, SEO and AI discoverability

### Privacy and cookie consent

- Inventory actual cookies, local storage, analytics, embedded media, third-party tags, logs and other data processing. Map each item to its purpose and determine the consent requirements applicable to the portfolio. Confirm the final legal/privacy wording against its actual controller and configuration before publication.
- Implement accessible cookie preferences with informed, granular choices for applicable optional tracking, equivalent accept/reject actions, a persistent preference, and a footer entry to reopen settings or withdraw consent. Activate consent-dependent services only after the relevant opt-in. If the deployed site uses only exempt/necessary storage, provide accurate privacy and storage information and keep the consent experience proportionate to the actual processing.
- Draft a concise privacy notice and cookie policy or settings explanation. Include the role-match tool's document processing, retention and any external provider if one is selected. Keep core portfolio content and case pages accessible regardless of optional consent choices.
- Test clean first visit, refusal, opt-in, category changes, withdrawal, reload and a direct case-study visit. Inspect storage and network requests to verify that choices are enforced and that analytics cannot collect recruiter-uploaded content.

Reference: [European Data Protection Board cookie banner taskforce report](https://www.edpb.europa.eu/system/files/documents/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf).

### Technical SEO and generative-engine optimization (GEO)

- Prefer crawlable server-rendered content with a coherent heading hierarchy, meaningful internal links, role and case descriptions, project credits, factual evidence, dates where relevant and a clear identity. Critical content must remain available when animation, optional consent or JavaScript enhancements are unavailable.
- Provide page-specific titles and descriptions, canonical URLs, Open Graph and other applicable social previews, sitemap and robots directives. Include the homepage and all four public case routes in the canonical site structure; keep preview environments and any transient recruiter assessment results outside the public index.
- Establish and document a public AI-crawler policy. Enable appropriate search and answer-engine discovery for the published portfolio and review each provider's separate training/access controls with Igor. For example, OpenAI documents independent OAI-SearchBot and GPTBot settings. Crawlers only receive public content; access control protects private resources independently.
- Publish a concise, maintained `/llms.txt` resource describing the profile and linking to authoritative public case studies and verified experience. Generate it from the public content source where practical. Consider clean text or Markdown versions of key pages if they add utility for agents and can be maintained consistently. Treat `llms.txt` as a complementary machine-readable convention; Google Search relies on its normal indexing and content systems.
- Generate consistent JSON-LD from the same public content model. Use a stable Person identity and a ProfilePage representation for the personal homepage where appropriate, WebSite and WebPage entities, relevant CreativeWork/Article representation for authored case studies, and BreadcrumbList where a corresponding navigation hierarchy exists. Link genuine public identity profiles with `sameAs`; preserve correct personal contributions, project ownership and organization attribution. Keep the markup consistent with the visible page.
- Validate the generated robots, sitemap, `llms.txt`, textual page output, metadata and JSON-LD on the rendered public-route candidate. Use schema validation and applicable search-engine structured-data checks. Verify content is accurate across HTML and machine-readable outputs and that no private facts, uploaded descriptions or unsupported claims are exposed.
- After release approval and publication, verify crawler reachability and indexing status. Track search visibility, AI referrals or observed citations separately when data is available. Discovery and ranking remain dependent on external search and answer systems.

References: [Google Search AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Google ProfilePage structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page), [Schema.org ProfilePage](https://schema.org/ProfilePage), [OpenAI crawler controls](https://developers.openai.com/api/docs/bots), [llms.txt proposal](https://llmstxt.org/).

## 6. Incremental build and review rounds

Work code-first inside the existing Next.js application. Use the accepted content and direction to produce actual working previews, then refine the rendered result. Preserve the existing branch and any pre-existing modifications. Capture a baseline before altering the application.

| Round | Deliverable | Review and acceptance |
|---|---|---|
| 0 — Baseline and context | Inventory current branch status, existing work-in-progress, project assets, source claims, V1 design documents and current local render. Reconcile product context with the agreed strategy. | Baseline screenshots, recorded branch state, approved plan and identified content/asset gaps. |
| 1 — Homepage foundation | Standard light visual system, header/navigation, static hero, approved positioning, approach section, and homepage section hierarchy. Reuse shared project components and data where practical. | First ten seconds communicate identity/value; readable and balanced desktop/mobile rendering; functional navigation and contact paths. Review typography, spacing, CTA hierarchy and theme treatment. |
| 2 — Hero interaction | Full-width WebGL wave, automatic architecture/delivery/leadership slider and manual controls. | Render normal and reduced-motion states, mobile and desktop. Demonstrate selection, interval, pause/resume, keyboard/focus, graphics fallback, scroll-away and visibility lifecycle. Compare visual performance against Round 1. |
| 3 — Selected work and case foundation | Four concise homepage project summaries, clear case-study links, reusable reading structure and four static case routes with their verified summary content. | Project prioritization, scanning, links/return paths, responsive images and page hierarchy. Cards communicate contribution before deeper reading. |
| 4 — Adeera flagship | Delivery journey, cross-functional case, architecture exhibit, actual English/Arabic project imagery and outcomes. | Verify case narrative line-by-line against source evidence; technical reviewer can understand the brand/deployment architecture and design-performance trade-offs; visually clear exhibits on narrow and wide screens. |
| 5 — Provectus flagship | Team growth, leadership practices, modernization architecture, collaboration and impact. | Check anonymity, factual accuracy, specific personal contributions, readable leadership/technical diagrams and a compelling outcome. |
| 6 — Supporting cases | Complete accelerator and Kerzner case studies with approved imagery, qualified achievements and technology context. | Verify scope, status, component counts and attribution; compare cases for consistent structure and useful depth. |
| 7 — Personal story and conversion | Complete compact career journey, curated recommendations, currently exploring, Job Radar treatment, and closing contact section. | Review career positioning, recommendation excerpts/attribution, authenticity of current work, clear role aspirations and contact paths. Test real links and synthetic-data showcase boundaries. |
| 8 — Privacy and cookie consent | Inventory storage, trackers and data flows; implement the appropriate consent/preferences experience and privacy/cookie information. | Verify actual network and storage behavior before consent, after acceptance or refusal, and after withdrawal; confirm accessible preferences and core content availability. |
| 9 — Technical SEO, GEO and LLM-readable content | Set up crawlable page output, metadata, canonical routes, sitemap, robots, public AI-crawler policy, `llms.txt` and structured JSON-LD. | Verify all public routes and generated resources, schema accuracy, crawl controls, preview exclusion, consistent content and public-only machine-readable evidence. |
| 10 — Recruiter role-match tool | Homepage entry point, job-description dialog, input and attachments, evidence-based assessment and concise animated results. | Review example and edge-case job descriptions, fit evidence and scoring transparency, file handling, privacy, accessibility, reduced motion and failure states. Check for invented claims and data leakage. |
| 11 — Integrated review | Review the complete homepage, all four case routes, consent, crawl controls, role-match tool and design documentation. | Cross-browser and responsive review; accessibility, performance, content accuracy, privacy, crawlability, and links; production-build verification; release package ready for explicit approval. |

Round 0 establishes the working baseline, while subsequent rounds are discrete implementation and review cycles. At each round:

1. Make only the changes necessary for that round, using the repository's existing conventions and typed content as a starting point.
2. Run the relevant type checks and build checks. Use targeted interaction or regression checks for the behavior introduced.
3. Capture before/after renders at desktop 1440 px, tablet 820 px and mobile 390 px where applicable; also inspect 320 px and affected layout breakpoints. Show the actual local working page, with the changed component or feature in context.
4. Record the change summary, evidence, remaining issues and one review decision. For motion, provide normal/reduced-motion recordings or frame sequences and actual behavior measurements.
5. Obtain one independent review of the rendered result, using the applicable design skills and a score against the round's acceptance criteria. Fix material in-scope findings, verify the affected behavior, and record any residual issues for their appropriate round. Avoid iterative redesign or unrelated cleanup.
6. Create a separate branch from `codex/portfolio-improvements` for each implementation round, commit its reviewed changes, open a pull request and merge it into the integration branch. Start the next round in a fresh Codex session after confirming the preceding round's merge and browser checks. Igor has authorized these round commits, PRs and merges; pause only for a material discovery or decision that changes the approved plan. Public republication clearance and production release approval remain separate checks.

Review cycles are intended to be focused enough that visual decisions can be evaluated independently. A later round may revisit an earlier decision when the integrated page provides a better understanding, with the change recorded.

## 7. Implementation outline

- Retain the Next.js App Router, React, TypeScript and existing CSS approach.
- Keep static content typed and server-rendered, evolving `app/profile.ts` or focused content modules as the extended content structure warrants.
- Reuse header, shared components, exhibits and other existing logic where they serve the accepted experience. Isolate the stateful hero and recruiter-match enhancement into focused client components.
- Implement content-driven case pages under a static case-route structure (for example `app/work/[slug]/page.tsx` with pre-generated paths and per-case metadata).
- Keep actual page text and evidence links available independently of animation and client-side enhancement.
- Derive public structured data, textual discovery resources and the role-match evidence model from a common verified public-content representation. Keep the role-match analysis logic independent of rendering so it can be verified against synthetic vacancy fixtures.
- Review current image sizes and fit at each breakpoint; preserve evidence legibility, descriptive alternatives and attribution.
- Use the existing Impeccable context and implementation review tools at the appropriate rounds. Apply the published Taste Skill guidance on opening hierarchy, spacing, restrained styling, plain language and browser verification.
- Update `PRODUCT.md` to reflect the accepted strategy at baseline. Update `DESIGN.md` and its design sidecar after the rendered visual system is accepted, so documentation describes the actual implementation.

## 8. Release readiness

The implementation branch is a reviewable candidate. Before public release:

- Verify claims, dates, roles, project permissions, actual assets, and recommendation excerpts and public republication clearance.
- Confirm portrait provenance and all public project URLs and contact routes, including actual email delivery.
- Check every route's mobile, tablet and desktop behavior, keyboard navigation, visible focus, contrast, screen-reader semantics, reduced motion and graphics fallback.
- Verify privacy and consent enforcement, the role-match dialog and attachment handling, score evidence and uncertainty, data minimization, and upload-content isolation.
- Test browser performance against the Round 1 static reference, including animation resource usage, layout stability and offscreen behavior. Record lab environment and limitations when reporting measurements.
- Run `npm run typecheck` and `npm run build` and review the built candidate.
- Confirm the target domain, metadata, canonical URLs, social image, sitemap, robots, public AI-crawler policy, `llms.txt`, structured data, indexing behavior and release target.
- Obtain Igor's separate approval before production release, deployment changes or a main-branch merge. Round branches and integration-branch PRs are authorized for the redesign review, subject to public republication clearance.

## 9. Open decisions and evidence

- Igor's preferred portrait and permission to use it.
- Concrete Adeera brand/design-performance trade-off example for the full case narrative.
- Permissible Provectus project exhibits and sanitized architecture illustration.
- Current accelerator component/test definitions, maturity and demo evidence.
- Approval to publish the four selected recommendation excerpts and project visuals.
- Job Radar synthetic showcase scope and the timing of future personal projects.
- Whether a dark theme is desirable alongside the approved light visual direction.
- Final optional analytics/third-party services and consent categories, if any.
- AI search versus model-training crawler preferences for published content.
- Recruiter-match modal placement, supported document formats and whether local deterministic matching is sufficient or an explicitly approved external AI service is warranted.

These items can be resolved in their respective review rounds. The main plan can begin with the baseline and static visual foundation.
