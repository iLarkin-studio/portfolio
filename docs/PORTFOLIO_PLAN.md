# Igor Zhavoronkin portfolio plan

Last updated December 22, 2026. **Current milestone** is review of the refined V1 release candidate.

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

## Proposed V1 refinement implementation plan

December 22, 2026. **Approved and implemented for PR review.** The baseline Impeccable technical audit scored the landing page 15/20 (one P1 and four P2 findings). The independent design critique scored it 21/28 (two P1 and twelve P2 findings). The implementation plan combines overlapping findings. Audit references A1–A5 follow the order of findings in the technical report, and critique references F1–F14 follow the design report.

The objective is to help a hiring team identify Igor's frontend platform ownership, delivery experience and leadership quickly, then reach the appropriate contact path. The starting design is Profile v2, including the approved headline, typography, palette, one-page content scope, full-name header, theme toggle and footer. All proposed copy should be checked against the career facts register before adoption. Retain the qualifications on accessibility, estimated outcomes and accelerator setup time, as well as the existing client and agency credits.

### Step 1 — Navigation, accessibility and responsive fixes

| Work item | Implementation | Acceptance criteria | Findings |
| --- | --- | --- | --- |
| Keyboard focus and anchors | Adjust the shared sticky-header scroll offset in `app/globals.css` for both header layouts. Coordinate root scroll padding and existing section scroll margins. | After placing the Kerzner recommendation link behind the header and tabbing to it, its focus ring and link are visible. Tab, Shift+Tab, the skip link and section anchors work after scrolling and at both layouts. | A1 (P1) |
| Intermediate-width layouts | Give project rows and the capabilities grid independent content-driven breakpoints. | At 760/761 px, as well as intermediate tablet widths, case descriptions remain readable, chips wrap naturally and the page has no horizontal overflow. | A2 |
| Header usability | Use Recommendations for the heading and navigation label, keep section IDs stable, add an underline to the active link and enlarge the mobile tap areas within a compact header. | The current section is identifiable in both themes. Aim for 44 px tap areas where practical. The longer label and keyboard focus remain accessible in the horizontal navigation at 320 and 390 px. | F5, F6, F7 |
| Link accuracy and contact affordance | Label each recommendation link according to its verified destination. Give the email address a persistent link cue. Use descriptive project link labels and place them after the contribution during Step 2. | Link text conveys the destination without depending on nearby content. Visible and keyboard focus cues work in both themes. The email action keeps its verified recipient. | A5, F4, F10 |

### Step 2 — Hiring-focused content and hierarchy

| Work item | Implementation | Acceptance criteria | Findings |
| --- | --- | --- | --- |
| Hero | Retain the approved H1 and role label. Shorten `intro.summary` around platform ownership and team leadership. Make See my work the primary action and Email me secondary. Balance the H1 wrapping. | The hero communicates role, contribution and next action quickly on desktop and mobile. The hero is shorter at 390 × 844 than the 2026-12-22 critique baseline (first case title at y=921), with readable CTAs and availability. | F1 (P1), F12 |
| Selected work | Give each of the three existing project rows an opening statement about role and delivery outcome. Follow it with the most relevant implementation decisions and technology information. Put descriptive live-site or demo links after the evidence. Reuse the current project data and shared row markup. | Each opening stands alone as a factual account of Igor's role and the delivered or supported scope. Client credits, qualifiers and technical evidence are retained. The whole row remains readable in one column on mobile. | F2 (P1), F8, F13, F14 |
| Experience | Elevate the verified Provectus team-growth claim within its timeline entry. Tighten any repetition with the intro while retaining dates and role scope. | Team growth and leadership scope can be found while scanning the timeline. | F3 |
| Capabilities | Retain the existing capability groups where they support the hiring purpose. Shorten repeated copy, retain relevant stack terms and link to the relevant on-page work or experience where helpful. | Each group adds information or helps a visitor find evidence. There is less repeated reading and the list remains scannable. | F11 |
| Closing invitation | Reframe the heading around frontend platform and leadership opportunities, including B2B and permanent engagements and enterprise clients. Keep the existing availability and contact routes. | A recruiter can understand that role enquiries are welcome and reach email or LinkedIn directly. | F9 |

#### Approved content direction

- **Hero lead** — “I led frontend architecture for Adeera’s multi-brand Next.js platform and frontend support across 15+ Kerzner sites. At Provectus, I grew a frontend team from 3 to 12 engineers.”
- **Atheel opening** — “Led frontend delivery through the launch of Atheel KAFD in English and Arabic, including direct booking.” Follow with the shared codebase, independent brand pipelines, content model and component counts.
- **Kerzner opening** — “Led frontend support for 15+ Kerzner sites across Sitecore JSS and Contentstack.” Follow with the shared template and improvements toward WCAG 2.2 AA, booking, theming and structured data.
- **Optimizely accelerator opening** — “Led frontend development of a multi-brand, multilingual Optimizely SaaS starter.” Follow with the design goal for branded site setup and the component, testing and schema evidence.
- **Provectus emphasis** — “Grew the frontend team from 3 to 12 engineers across three feature teams.”
- **Contact heading** — “Hiring for a frontend platform or leadership role?” Retain availability and welcome enterprise project enquiries in the supporting line.

### Step 3 — Visual refinement and final validation

| Work item | Implementation | Acceptance criteria | Findings |
| --- | --- | --- | --- |
| Section rhythm | Compare the refined layouts with the desktop and mobile Figma frames. Use the existing compact 72/48 px section padding as the proposed starting point and tune specific section gaps for breathing room. The Figma frames use 96/64 px padding and 56/40 px group gaps. | The reader reaches project evidence sooner where practical, section boundaries are clear, and gaps feel coherent at both reference sizes. Review the intentional spacing decision against Figma before approval. | A3 |
| Capabilities surface | Apply the desktop surface band and its borders at larger widths, with the mobile band following the page background as shown in the approved mobile frame. | Desktop and mobile section surfaces render coherently in both themes. | A4 |
| Text clean-up | Test the new copy and case grids at the supported widths. Balance headline wrapping, resolve distracting single-word lines and limit long desktop summary measures where needed. | The 390 px H1 keeps CMS with a preceding word if typographically practical. Text wraps without clipping at narrow widths. Kerzner and accelerator prose is comfortable to scan on desktop. Quotes and attribution remain legible. | F12, F13, F14 |

Run the local production build and typecheck after the changes. Review 320, 390, 760, 761, 820, 1024 and 1440 px, both themes, keyboard-only navigation, a screen-reader spot check, mobile touch navigation and theme persistence. Re-run the Impeccable audit and critique against the new build and record the disposition of every original finding. Compare against the approved Figma frames and record any accepted design changes. The release candidate should have the reproduced focus obstruction resolved, all accepted scope completed, no new blocking findings and no failed same-origin assets or browser errors. Review the same commit in Vercel Preview at the agreed release stage, with the separate launch checks below still applicable.

### Refinement verification

December 22, 2026. The isolated production build and typecheck passed. The browser check covered 320, 390, 599, 600, 760, 761, 820, 880, 881, 960, 961, 1024 and 1440 px in both themes. Four axe-core WCAG scans (390 and 1440 px, light and dark) reported zero violations. Browser accessibility-tree checks confirmed the main, header, navigation and footer landmarks, heading structure and author-specific LinkedIn source link names. A physical phone and an actual screen reader remain part of the manual launch review.

| Original findings | Result |
| --- | --- |
| A1 | Reproduced the previously obscured focus target in both directions. The focused links and rings scrolled into view above the sticky header's lower edge in both themes at 390 and 1440 px. Skip navigation and all five section anchors landed with visible headings and expected focus. |
| A2 | Case descriptions remain in one column through 960 px. Their width at 760/761 px is 728/685 px, compared with the baseline 713/367 px. Capabilities use one, two or three columns as space permits. No horizontal page overflow across tested widths. |
| A3, A4 | Retained the compact 72/48 px section padding and tightened the hero-to-work spacing on mobile as approved. Capabilities use the page background on mobile and the desktop surface band at larger widths, with the three-column reference grid at 1440 px. |
| A5, F4, F5, F6, F7, F10 | Links identify Igor's LinkedIn profile as the source, section labels match, the active state has an underline, and the contact email is underlined. All four content navigation links have 44 px-high targets. Narrow links keep their intrinsic width and the 320 px navigation scrolls horizontally under synthesized touch. Both project URLs returned HTTP 200. |
| F1, F2, F3, F8, F9, F11 | The working build uses the approved primary action, lead, case takeaways, project links after the details, prominent Provectus team-growth line, concise capabilities with contextual evidence links, and hiring-focused contact language. The first mobile case title starts at y=825 at 390 × 844, compared with y=921 in the baseline. |
| F12, F13, F14 | The H1 wraps with “headless CMS” together at 320 and 390 px. Heading balance and prose wrapping were refined, and project summaries and details use constrained readable measures. |

The technical re-audit scored 18/20 (Excellent), compared with 15/20. The independent follow-up design review scored 26/28 (93%, Excellent), compared with 21/28. The remaining P3 observations are the height of secondary text links and the density of capability tags. Those links are spaced apart and the tags retain useful skills evidence. The scoped source detector returned zero findings and the final browser overlays at 390 and 1440 px each flagged only the intentional role label above the headline. Three local production runs with simulated mobile network and CPU throttling measured LCP of 0.44–0.73 s and CLS below 0.001. Browser field performance and the other launch decisions below remain open until the release review.

The first Git-triggered branch preview completed its build and returned a 404 for the homepage. The project framework preset was unset. The PR pins the Next.js framework in `vercel.json` using the [documented project configuration](https://vercel.com/docs/project-configuration/vercel-json#framework). The existing Git deployment exclusions are retained.

### Selected work visual refinement

The refined evidence-led prototype (option B) was approved December 22, 2026. The implementation uses the existing portfolio typography, theme tokens and section rhythm.

1. Balance the desktop introduction with the headline on the left and the summary, actions and availability on the right. Stack the content at narrower widths.
2. Feature Atheel KAFD in a full-width case with a branching multi-brand build diagram, an illustrative English and Arabic layout schematic, direct-booking evidence and personal contributions. Keep the 28 CMS block types and approximate shared-component count tied to facts P2, P11, P21 and P22. The repeatable branch is illustrative.
3. Give Kerzner and the Optimizely accelerator separate evidence-led presentations with their verified scale, respective contributions and source links. Pair them on desktop and stack them through 960 px.
4. Use native smooth anchor navigation, once-only viewport reveals, directional connector animation and count-up metrics. Server-render the final evidence values, load GSAP after initial rendering, respect reduced motion, reserve metric widths and revert each scoped animation context after completion or interruption.
5. Check the production build at desktop and mobile sizes in both themes, verify keyboard navigation and accessibility, and compare browser performance with the pre-change production build. Exercise repeated scrolling, interrupted animations, reduced motion and tab visibility.

The existing publication and release approval gates apply to the new schematic and case layout.

**Local verification, December 22, 2026.** The production build and typecheck passed. Browser checks at 320, 390, 600, 760, 761, 768, 880, 881, 960, 961, 1024, 1100 and 1440 px in both themes found no page overflow. Four axe-core WCAG scans at 390 and 1440 px reported zero violations. Keyboard skip and Work navigation, mobile section navigation, rapid anchor changes, theme persistence and direct project deep links passed. The six normal and reduced-motion capture sequences were independently reviewed, corrected for connector order and text readability, and approved within the desktop visual review scope.

Animation lifecycle inspection confirmed that all animation objects, observed targets, scheduled counter frames and motion-specific event listeners were released after completion. Interruption, reduced-motion changes and a simulated hidden-tab event settled the affected motion. Sixteen repeated scrolling cycles preserved the browser's document, DOM node and listener counts. The post-GC JavaScript heap increased by approximately 107 KiB over those cycles, with no accumulation of animation resources. The mobile Chromium stress run (4× CPU throttling) sampled 691 frames with a 17 ms 95th-percentile frame interval, no frame interval above 34 ms, no animation-time layout shift and no animation-time long task.

Three local mobile production runs (4× CPU throttling, simulated 1.6 Mbps download and 40 ms latency) measured median LCP of 644 ms before the change and 824 ms after it. Maximum CLS was approximately 0.0011 after the change. Script transfer size increased by approximately 1.2 KiB, with the same resource count and no additional animation dependency. The general scrolling comparison retained a 17 ms 95th-percentile frame interval in both builds, with one 50 ms interval in the implemented runs. These are local synthetic results. Physical-device usability and public field performance remain launch checks.

**GSAP refactor, December 22, 2026.** GSAP 3.15.1 replaces the Web Animations API and custom counter animation loop. The library loads after the initial render and is skipped for reduced motion. A scoped GSAP context owns each visible group of tweens and is reverted on completion, offscreen interruption, hidden-tab handling, reduced-motion changes and unmount. Viewport visibility continues to use the one-shot observer, and smooth anchor navigation uses CSS. The production build and typecheck passed. Browser captures confirmed the existing directional connector sequence and the final values of all six counters in normal and reduced-motion modes. Lifecycle inspection confirmed zero observed targets, inline animation transforms, motion listeners and scheduled frames after GSAP became idle. The 4× CPU-throttled mobile stress run recorded a 17 ms 95th-percentile frame interval, no animation-time layout shifts or long tasks, and one 50 ms frame among 689 samples. DOM and listener counts stayed constant over eight repeated scroll cycles. A separate throttled load sample measured a 27.7 kB deferred GSAP script transfer (135.0 kB of initial scripts), with the GSAP chunk requested after LCP. Reduced-motion mode requested only the initial scripts.

## Design audit improvement rounds

Planned December 22, 2026 after the design-taste-frontend v2.6 audit. The purpose is to improve the hiring team's ability to assess platform delivery and leadership, using the existing one-page portfolio and its approved editorial direction.

### Baseline and review criteria

The audit recorded the following raw findings in the default light theme. The full consistency run also included a 320 px narrow-screen pass.

| Viewport | Consistency FAIL / WARN | Layout FAIL / WARN |
| --- | ---: | ---: |
| 1440 × 900 | 53 / 20 | 19 / 1 |
| 820 × 1180 | 25 / 12 | 12 / 1 |
| 390 × 844 | 23 / 17 | 1 / 1 |

All three viewports had no horizontal page overflow. Work anchor navigation and the main keyboard action passed. The four reported desktop focus visibility failures could not be reproduced manually. The checker also flags the design's intentional section rules, compact hero, heading weights and lack of mandatory motion. Review these in context before making changes.

Use a portfolio-specific review score alongside the unmodified script results. Score each criterion as 0 (missing or materially impaired), 1 (adequate with a concrete improvement needed), or 2 (meets the acceptance condition). The target is at least 9/10 with no outstanding high-impact verified findings; record the reason for each score.

| Criterion | Baseline | Acceptance condition for 2 points |
| --- | ---: | --- |
| Evidence | 1 | Each project offers credible, attributable evidence of delivery and personal contribution. Visuals clarify real work where appropriate. |
| Scannability | 1 | Within a short first scan, visitors can identify the role, all three cases and their relevant outcomes, then navigate to detail. |
| Responsive composition | 1 | Sections use available width effectively at 1440, 820 and 390 px, with no overflow or content obscured by navigation. |
| Visual hierarchy | 1 | Headings, project evidence, typography and spacing communicate priority consistently in both themes. |
| Interaction | 1 | Navigation, evidence and contact paths are clear, keyboard accessible and comfortably usable on touch screens. |

Initial review score: **5/10** on these five acceptance criteria. All five are already adequate; each has a verified improvement opportunity from the audit. This is a progress rubric, separate from the skill's raw findings.

### Implementation sequence

Complete one round at a time. Review its before/after screenshots, relevant automated findings and manual checks with Igor before accepting the round and starting the next. If an issue remains, revise that round and repeat its review. Keep the approved content claims and publication checks in force, and keep the release on hold until a separate release instruction.

| Round | Change | Acceptance check |
| --- | --- | --- |
| 1 — Project evidence | Select authentic, approved project screenshots or artifacts. Start with Atheel's English and Arabic delivery. Evaluate accelerator UI or Storybook evidence and Kerzner evidence individually. Integrate visuals with the existing technical proof. | Images make a specific delivery decision or outcome easier to understand, remain legible across widths and have accurate attribution and alternatives. Evidence remains useful when imagery is unavailable. |
| 2 — Selected work scannability | Add a compact on-page overview of the three cases with role, outcome and links to their detail. Move personal contributions closer to each case's opening and remove redundant introductory wording. | All three cases can be discovered early, mobile reading effort decreases, and links reach their intended headings. |
| 3 — Responsive layout | Recompose the experience date rail and Arabic delivery panel at tablet widths. Review column alignment and gaps from 768–960 px. | The date and content columns use width proportionally, the language comparison fits its panel, and desktop/mobile layouts remain coherent. |
| 4 — Touch and keyboard | Increase standalone mobile evidence and contact hit areas toward 44 px. Verify focus visibility and anchor behavior with real keyboard interaction. | Targets are comfortably operable with spacing, focus is visible, and the sticky header keeps target headings visible. |
| 5 — Hierarchy and reading | Rebalance project titles against section headings, the featured quote, metric labels and muted text. Tune line lengths and spacing within the existing typography and palette. | Scan order is apparent, key labels are comfortably readable, and the contrast improvements work in both themes. |
| 6 — Closing contact | Improve use of the desktop contact band and establish a clear email action with a secondary LinkedIn route. | The contact section has a deliberate composition and both actions are easy to find and operate. |
| 7 — Final review | Reassess the full page, opening, mobile reading path and remaining rule findings. Review evidence, the source of each claim, and the performance impact of any new media. | The score reaches 9/10 or above, high-impact verified findings are resolved, and remaining script flags have an explicit design rationale or follow-up. |

### Asset selection for Round 1

- **Atheel KAFD:** prefer an authentic English/Arabic comparison of the same delivered surface, or a booking-flow screenshot if it demonstrates the integration. Existing architecture and illustrative layout evidence remains available.
- **Optimizely accelerator:** prefer a demo or Storybook screenshot that shows the component system, brand/theme configuration or editorial result. A generic marketing image adds little evidence.
- **Kerzner:** use an approved screenshot only when it can be connected to the support scope or a specific contribution. The verified site and rendering counts and testimonial already provide evidence.

Use existing public project URLs or material provided by Igor for candidate selection. Confirm publication clearance separately. Reject candidates with unclear relevance, unsupported implications, unreadable crop, sensitive information or poor image quality. An editorial crop of one useful exhibit is sufficient where it serves the case. Avoid imagery that expands the page without increasing evidence.

### Review protocol

For each round, establish its targeted findings and use the smallest coherent change. Capture the affected area at 1440 × 900, 820 × 1180 and 390 × 844 in both themes. Run the layout checker and the consistency quick pass on those sizes, compare findings to the baseline and verify the affected interactions. Report the screenshots, changed findings, unresolved issues and score. Run the full consistency pass, a 320 px check, typecheck, production build and keyboard/contrast checks at final review; run relevant build and interaction checks earlier when the change warrants them.

### Round 1 — candidate for review

December 22, 2026. All improvement rounds are evaluated on `codex/portfolio-improvements`, created from `main` at `60f5e91`. The original local production preview was retained at port 3210; the improvement branch preview is served locally on port 3211.

- Captured corresponding English and Arabic homepage sections from the [Atheel site](https://www.atheelkafd.com/) and its [Arabic version](https://www.atheelkafd.com/ar/). The real screenshots replace the illustrative language schematic and demonstrate mirrored navigation, reading order and media placement. The architecture diagram and booking evidence remain part of the case.
- Selected the brand-site composite from [Include Agency's Kerzner case study](https://www.includeagency.com/experience/kerzner-sitecore). Its linked caption attributes the image to the agency's case study. The agency's separate conversion, Content Hub and personalization outcomes were excluded because they are not established as Igor's contributions.
- Captured the gallery component and variant list from the supplied accelerator repository's local Storybook. The image is labeled as demo content. The Storybook view provides more concrete component-system evidence than the generic hotel-demo opening.
- Optimized the four source exhibits as WebP files (610 kB total), with responsive image sizing, intrinsic dimensions, lazy loading, descriptive text alternatives and captions. At 390 px and device pixel ratio 1 the browser selects 384 px versions of all four images, which total approximately 40.5 kB of local WebP responses. Publication clearance remains part of the launch checklist.

**Local review evidence:** typecheck passed. All four images decoded at 1440, 820 and 390 px in both themes; all six metric animations settled on their verified values. No horizontal page overflow occurred. Layout findings were 21 FAIL / 1 WARN at 1440 px, 12 FAIL / 1 WARN at 820 px and 1 FAIL / 1 WARN at 390 px. The two added desktop flags concern the existing unequal paired-project grid lines; the other widths' counts were unchanged. The stronger evidence increases Selected work's length, so the project index and reduced scanning effort remain the priority for Round 2.

The broad consistency quick run reached all three requested widths but timed out in its extra 320 px pass. A focused repeat on the final responsive-image implementation completed with 48 FAIL / 52 WARN across the three widths. The repeat skipped the additional rhythm, rules, motion, finish, study, screens and slips blocks, so its counts are not directly comparable to the baseline. The mobile photo-weight warning cleared, no image failed to load, and the reported repeated image and visual-caption findings reflect intentional mirrored screenshots and necessary exhibit attribution. The new Kerzner source link joins the existing mobile touch-target findings for Round 4. The four reported desktop focus visibility failures were tested manually: each Tab stop arrived in view with a solid focus outline, and Enter on See my work focused the work section below the sticky header.

Proposed score after this round: **6/10** (evidence 2/2; other criteria 1/2). Await Igor's review before accepting the round.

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
| 2026-12-22 | Approve the three-step refinement plan covering accessibility, hiring evidence and visual polish as a single PR. | Implemented and locally verified for PR review. The optional Atheel schematic remains a follow-up. |
| 2026-12-22 | Approve the refined evidence-led Selected Work concept, balanced desktop introduction and purposeful one-time motion. | Implemented and locally verified for review. |

*Portfolio Strategy and Content Plan*, v1.0, December 21, 2026, is the source for positioning, launch criteria and follow-on ideas. When a change is agreed, update the affected section and add a dated decision with its effect on scope. When a milestone is complete, check it off and record the date and supporting evidence here.
