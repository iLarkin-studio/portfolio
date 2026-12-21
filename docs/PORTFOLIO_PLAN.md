# Igor Zhavoronkin portfolio plan

Last updated December 21, 2026. **Current milestone** is content review for the first public release.

## Approved design

[ILarkin Profile v2 in Figma](https://www.figma.com/design/kvkYbfiZDKDOZnRKkmsKpf/ILarkin-%E2%80%94-Design-System?node-id=104-846) is the approved desktop and mobile design for the one-page portfolio. Profile v2 is the design name. V1 is the first website release.

The headline is "Frontend lead for enterprise headless CMS." The page leads with multi-brand platform delivery and team leadership, then shows proof through projects, experience and recommendations. The layout uses Hanken Grotesk, JetBrains Mono, neutral surfaces and an orange accent. Light and dark themes follow the system setting initially and remember the visitor's choice.

## V1 scope

| Section | Included |
| --- | --- |
| Header and intro | Igor Zhavoronkin’s full name, section navigation, an icon for switching themes, positioning, Bucharest-based availability, and Email me and See my work actions. |
| Selected work | On-page summaries for Atheel KAFD Hotel, the Kerzner International portfolio and Include Agency's Optimizely SaaS accelerator. Each summarizes Igor's role, the technical decisions and the stack. |
| Experience | Career timeline, with Provectus team growth covered here, plus education and languages. |
| References | Yevhenii Slavin’s LinkedIn recommendation and its source link, plus Oliver Stutz’s attributed recommendation in Selected work, subject to publication clearance. |
| Capabilities | Evidence for frontend, headless CMS, platform quality, design to code, leadership and AI-assisted delivery. |
| Contact and footer | Direct email and LinkedIn, with location, engagement availability and company information. |

The site is a single responsive Next.js and TypeScript page using [typed profile content](../app/profile.ts). The primary audiences are senior and staff frontend hiring teams, technical leadership hiring teams and prospective enterprise platform clients.

## Content editing without a CMS

Keep the English portfolio copy in [`app/profile.ts`](../app/profile.ts). Edit the relevant object or array in an editor and review the change through Git. Keep layout, accessible control labels such as the theme toggle, and interaction behavior in the React components. Store approved public assets under `public/`. Keep source CVs, private project documents and evidence of quote permissions outside the public site and repository. Next.js metadata is configured in [`app/layout.tsx`](../app/layout.tsx), using the same profile identity for the page title.

Use the career profile's `facts.md` as the source for factual claims. Use its public LinkedIn copy and relevant career tracks for wording. Where an older draft still uses present tense or earlier availability, use the dates and availability in the facts register.

For each section, compare the current copy with its sources, confirm the facts and any material that needs publication clearance, then edit the profile data. Check the result with `npm run dev`. Before sharing a release candidate, run `npm run build` and `npm run typecheck`, then review the same commit in Vercel Preview. Content updates go live in a production deployment of the reviewed commit. Record the approved commit and deployment so a later content release can be reverted and redeployed if needed.

## Content review in page order

| Section | Editing location and release decision |
| --- | --- |
| Header and intro | `identity`, `sections`, `intro`, `email` and `availability`. Confirm positioning, project mentions and availability. Check both actions and all header links on mobile and desktop. |
| Selected work | `sections.work` and `projects`. Review the three source-backed cards and confirm permission for the Kerzner quote before launch. |
| Experience | `roles` and `background`. Update titles, dates, locations, education and languages against the facts register and CV sources. |
| References | `featuredRecommendation` and the quote attached to Kerzner in `projects`. Check permission to republish and open both source links in a signed-in browser when reviewing the release. |
| Capabilities | `capabilities`. Keep each claim tied to verified work and reconcile the platform names and accessibility wording with Selected work. |
| Contact and footer | `sections.contact`, `email`, `linkedIn` and `availability`. Test delivery to the personal address used by the CV and LinkedIn. The current footer has been reviewed and retained. |
| Search, sharing and production | Confirm the public domain and production project. Add or verify metadata, canonical URL, social image, favicon and indexing behavior. Complete the launch checks on the release preview, then publish the reviewed commit after launch approval and verify the public HTTPS URL and contact paths. |

### First pass — header and intro

| Field | Current copy or value | Before production |
| --- | --- | --- |
| `identity`, `sections` | `Igor Zhavoronkin`; Work, Experience, References, Capabilities, Contact | The full name identifies the personal site in the header and page title. Keep each anchor ID aligned with its section. |
| `intro.role`, `intro.headline` | `Lead Frontend Engineer`, `Frontend lead for enterprise headless CMS` | The title matches the public profile and fact F2. Use the approved portfolio headline for v1. |
| `intro.summary` | Adeera frontend architecture on Next.js and Optimizely, Kerzner frontend support on Sitecore and Contentstack, six years leading frontend at Provectus and team growth from 3 to 12 | The names match the public LinkedIn copy and the claims match P1, P2, F5 and F6. Review the project cards and any attributed quotes during the Selected work pass. |
| `intro.emailLabel`, `intro.workLabel`, `email` | `Email me`, `See my work`, personal LinkedIn and CV email | The hero and Contact use the same verified address. Test receipt before launch. |
| `availability` | Based in Bucharest, available for remote work across Europe, open to B2B contracts and permanent roles | The line matches F1 and appears in both the intro and Contact. |

The first pass also updates the Include Agency entry to 2024–2026 using F4. The local production build passed Chrome checks at 390 px and 1440 px for the updated copy, skip link and wordmark focus order, email target, theme persistence, Work anchor and page width. Review Selected work next so its launch copy supports the intro.

### Selected work — Atheel KAFD Hotel

P2, P3 and P21 support the role through production launch, the Arabic RTL implementation and the direct-booking integration. P11 and P22 support the separate pipelines, 28 CMS block types and about 70 shared components. P8 treats the estimated effort reduction of roughly half as approximate and records that no measured baseline exists. The card uses the component counts and explains how brands share and override components.

### Selected work — Kerzner International

P1 supports the 2025–2026 frontend support role, the 15+ sites across Sitecore JSS and Contentstack, and the 92 rendering components in the shared Sitecore template. It also documents accessibility work toward WCAG 2.2 AA, the SelfBook integration, brand theming and structured data for AI search. The card distinguishes the size of the support portfolio from the size of the shared template and describes accessibility as a programme with a target.

The existing Oliver Stutz quote matches his recommendation in the public [LinkedIn profile](https://ro.linkedin.com/in/izhavoronkin). The preview links to the source. Permission to republish the recommendation on the public portfolio remains an open launch check.

### Full content and interface review

- The Optimizely accelerator uses the public counts in P12 (30+ CMS components and 120+ Vitest test files). Its setup time describes the design goal in P5. The Atheel site and accelerator demo both returned HTTP 200.
- The timeline uses the months, roles and locations in F4–F13. Education and languages use F13 and F14. Capabilities align with the verified projects, and the RFP timing in P6 is presented as an estimate that varies by bid size.
- Oliver Stutz and Yevhenii Slavin match the publicly indexed LinkedIn recommendations. The Dmytro Ivanov and Max Gerashenko drafts are held outside the site pending comparison with their full originals. Direct automated requests to LinkedIn were blocked.
- The header and page title use Igor’s name. The theme control uses a moon or sun for the available action and keeps its keyboard label. Section padding is 72 px on desktop and 48 px on mobile. The footer copy is retained as reviewed.
- The local production build and typecheck passed. Chrome verified the full page at 320, 390, 760, 761 and 1440 px, including both themes, keyboard order, visible anchor targets, email link targets and the footer. Mail delivery remains to be verified.

## Current milestone

- [x] Record the approved desktop and mobile design and implement the single-page preview.
- [x] Verify that the [local preview](http://127.0.0.1:3031) returns HTTP 200 and renders the expected profile headline. See [local setup](../README.md#local-preview).
- [x] Open the [initial hosted Vercel preview](https://portfolio-prlhqc4rn-admin-1larkincoms-projects.vercel.app/) with authorized access and complete the browser checks below.
- [x] Compare the hosted preview with both approved Figma frames and record the differences below.
- [x] Apply and verify the mobile quote styles and header tab order in a local production build.
- [x] Deploy the fixes to a [new Vercel preview](https://portfolio-hzuh33u6o-admin-1larkincoms-projects.vercel.app/) and verify the quote styles, keyboard order and theme toggle there.
- [ ] Agree on the remaining launch changes and verify the release candidate after those changes.

## Hosted preview review

December 21, 2026. Vercel reported the deployment ready. The light-theme preview was compared with the [1440 px desktop frame](https://www.figma.com/design/kvkYbfiZDKDOZnRKkmsKpf/ILarkin-%E2%80%94-Design-System?node-id=104-847) and the [390 px mobile frame](https://www.figma.com/design/kvkYbfiZDKDOZnRKkmsKpf/ILarkin-%E2%80%94-Design-System?node-id=104-895). The authenticated browser checks also covered mobile overflow at 320 px.

| Area | Result |
| --- | --- |
| Content and layout | Passed browser review. The hero, all three work summaries, the experience timeline, references, capabilities and contact rendered. Both fonts loaded. The desktop grids stacked on mobile, with no horizontal page overflow at any tested width. No browser errors or failed same-origin assets appeared during the checks. |
| Navigation and keyboard | Passed the tested flows. The skip link was the first Tab stop and moved focus into main content. See my work and all five mobile section links reached visible headings. The mobile active section indicators updated and the header controls displayed keyboard focus outlines. |
| Theme | Passed. The page followed the system dark preference, and manual light and dark selections persisted on reload. |
| Project and contact links | Both project destinations returned HTTP 200. Email and LinkedIn targets were present. LinkedIn rejected automated requests, so check the profile and recommendations in a signed-in browser. Confirm mailbox delivery separately. |
| Visual match to Figma | The section order, hero copy and actions, two-column desktop work rows, mobile stacking, experience timeline, reference layout, capabilities grid and dark contact band match the frames. Measured header heights match at 65 px desktop and 95 px mobile. Hero headline sizes match at 56 px desktop and 40 px mobile. The remaining visual differences are listed below. |
| Search and sharing | The title, description and favicon rendered. The canonical URL, Open Graph title and social image were absent. Confirm the public domain, add the missing tags and verify the share card on the release candidate. |

### Design follow-ups before launch

- [x] **Mobile quote typography.** The Kerzner project quote uses 16 px type with 1.65 line height. The featured recommendation uses 20 px type with 1.3 line height and a 24 px gap before the continuation. Verified these values and no horizontal overflow in Chrome at 320, 390 and 760 px.
- [x] **Footer.** Igor reviewed the current footer and asked to keep it as it appears in the preview.
- [x] **Header and keyboard order.** Igor approved keeping the Dark/Light toggle. On mobile, Tab follows the visible order from the wordmark to Contact and the theme toggle, then through the section links. Verified keyboard order on both sides of the layout breakpoint and checked Work and Contact anchors, visible focus and theme persistence in the local production build.

The updated source passed `npm run build` and `npm run typecheck` locally. In the new hosted preview, Chrome confirmed the Figma quote sizes and 24 px continuation gap at 320, 390 and 760 px, plus the desktop styles at 761 and 1440 px. Tab order matched the visible header at all five widths, with reverse Tabbing also checked on mobile. At 390 and 1440 px, keyboard activation switched both themes and each selection survived reload. The Work and Contact anchors reached visible headings. The Privacy notice stays pending URL confirmation. The wider launch checks below remain open.

## Launch checks

- [ ] **Copy and evidence** Verify dates, role and availability, project and employer names, personal contributions, and claims against the source material. Check figures such as component count, team growth, accessibility scope and bid preparation time before publishing.
- [ ] **Publication permissions** Confirm clearance for named client and employer details, project links and any visuals. Check recommendation excerpts against their sources and confirm permission to republish and attribute them. Anonymize or remove material where clearance is unavailable.
- [ ] **Links and contact** Check section anchors, project URLs, LinkedIn and its recommendations page. Confirm the email address opens the correct recipient and can receive mail.
- [ ] **Responsive and accessible** Compare desktop and mobile layouts against Figma. Check overflow, keyboard order, visible focus, skip link, active navigation, contrast in both themes and theme persistence. Include a screen-reader spot check.
- [ ] **Build and performance** Run `npm run typecheck` and `npm run build`. Check the release preview for browser errors and run a mobile performance review.
- [ ] **Metadata and launch** Confirm the public domain and release target. Check the title, description, canonical URL, favicon, social preview and indexing for the public site. After launch approval, verify HTTPS, the homepage and the main contact paths on the public URL.

## Deferred

- **Expanded work and About.** A work index, standalone case studies and approved diagrams or screenshots. The strategy draft prioritizes Atheel/Adeera, the Optimizely accelerator and Provectus for long-form studies. Separate About and Leadership pages, Senior Frontend and Team Lead CV downloads, and a GitHub link remain candidates for later.
- **AI Engineering Lab.** A Job Radar showcase using synthetic data, DevHub documentation, Agent Orchestration Studio as a clearly labeled concept, and the planned AI Architecture Assistant. Recheck project maturity and sharing permissions when scoping this work.
- **Engineering Notes.** Articles on multi-brand Next.js platforms, agent adoption and AI delivery guardrails once the content is ready.
- **Domain proposal.** The strategy draft mentions `igorzhavoronkin.com`. Domain choice and availability remain open.

## Decision and milestone log

| Date | Decision or milestone | Status |
| --- | --- | --- |
| 2026-12-21 | Use the approved ILarkin Profile v2 desktop and mobile design for the single-page v1. | Approved design, local preview verified |
| 2026-12-21 | Keep the broader site and AI Lab roadmap from the strategy draft as deferred scope. | Recorded against the current v1 |
| 2026-12-21 | Start preview review before public launch. | Local response verified |
| 2026-12-21 | Review the hosted Vercel deployment against the approved desktop and mobile frames. | Browser checks and frame comparison complete. Mobile quote typography, footer, header design and release metadata follow-ups identified. |
| 2026-12-21 | Keep the theme toggle, align mobile quote styles and tab order, and wait for confirmation of the Privacy notice URL. | Quote styles and tab order verified in a local production build. Privacy notice URL pending. |
| 2026-12-21 | Deploy and test the mobile fixes in Vercel Preview. | Deployment `dpl_5X8xgcRu8aypRLJVyn4oczyLdrFA` ready. Hosted quote, keyboard and theme checks passed. |

*Portfolio Strategy and Content Plan*, v1.0, December 21, 2026, is the source for positioning, launch criteria and follow-on ideas. When a change is agreed, update the affected section and add a dated decision with its effect on scope. When a milestone is complete, check it off and record the date and supporting evidence here.
