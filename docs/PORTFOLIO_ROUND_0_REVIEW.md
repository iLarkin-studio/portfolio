# Portfolio redesign — Round 0 review

Status: Accepted by Igor. Round 0 baseline and product context only.

## Working tree and preview

- Branch `codex/portfolio-improvements`; HEAD `60f5e91` (merge PR #4, selected-work enhancement).
- Initial tracked modifications: `app/profile.ts`, `app/selected-work.css`, `app/selected-work.tsx`, `docs/PORTFOLIO_PLAN.md` (158 insertions, 109 deletions). Initial untracked paths: `.gemini/`, `.impeccable/live/`, `.impeccable/mocks/`, `.impeccable/review/`, `debug.log`, `docs/PORTFOLIO_REDESIGN_PLAN.md`, `public/work/`.
- Existing changes retained. Round 0 changes are `PRODUCT.md` and this review. Next generated an instruction file during a temporary preview start; it was moved into ignored `.next` storage and the original preview lock restored. Port 3210 was unavailable initially. The existing Next.js dev process (PID 33440, running this repository’s `next/dist/server/lib/start-server.js`) served the verified current worktree at `http://127.0.0.1:3211/`. The temporary 3210 process has exited.
- Stack: Next.js 16.5.3 (App Router), React 19.3.1, TypeScript, shared CSS, local Hanken Grotesk/JetBrains Mono fonts, GSAP selected-work motion. Single server-rendered page with client header/theme and motion enhancements. No case routes currently.

## Fresh rendering evidence

Artifacts are in `C:/Users/zhavo/.codex/visualizations/2026/12/22/01a29eac-779c-78d1-b37a-e78b16fee316/`, with `baseline-{width}-intro.png`, `baseline-{width}-full.png` and `baseline-results.json`.

Chromium, light theme, reduced motion, device scale 1, fresh browser context per viewport. Images were eagerly decoded for the full-page captures. The Next development badge can appear in screenshots.

| Viewport | Document height | Selected work / experience starts | Result |
| --- | ---: | --- | --- |
| 1440 × 900 | 6951 px | 469 / 3848 px | No horizontal overflow; four images decoded |
| 820 × 1180 | 8690 px | 521 / 4906 px | No horizontal overflow; four images decoded |
| 390 × 844 | 10022 px | 642 / 5644 px | No horizontal overflow; four images decoded |
| 320 × 844 | 10892 px | 652 / 6009 px | No horizontal overflow; four images decoded |

All four responses were HTTP 200, with zero uncaught page exceptions and no broken in-page anchor IDs. Fresh localStorage was empty and document.cookie empty. These checks cover the sampled development page. Current production build, physical devices, keyboard, screen reader, contrast, full network/storage inventory and performance are later review checks. `npm run typecheck` passed; a fresh production build was deferred to avoid disturbing the existing development server and because this round changes documentation only.

### Observed design baseline

- The name, held role, two calls to action and availability are visible on all three representative opening views. The bold CMS-specific headline and orange accent distinguish the current visual system from the agreed light direction.
- Desktop uses a two-column introduction and tablet/mobile stack the content. The header has separate navigation on the narrower layouts. At 390 px the first case appears near the bottom of the opening viewport.
- In-depth evidence for three Include Agency projects dominates the page. At 390 px the career timeline starts at y=5644, followed by recommendations at y=7736 and contact at y=9515. The accepted homepage hierarchy brings selected-case summaries and the Provectus story into a much shorter scanning journey.
- Existing architecture diagram, metrics, case imagery and typed content are sound candidates for reuse. The static introduction, lighter visual system, new navigation and Approach section belong to Round 1. Native WebGL and slider rendering belong to Round 2.

## Historical reviews and evidence

V1 research and audit remain useful baseline evidence. The December 22 Impeccable re-audit recorded 18/20, critique 26/28, zero axe violations in the sampled previous implementation, and documented outstanding screen-reader/device checks. Critique noted secondary mobile targets of 22–29 px and dense technology chips. The later V1 selected-work candidate proposed 6/10 on its own rubric, recorded four images decoding in both themes and flagged desktop paired-grid lines, remaining touch target findings, and selected-work length. Its consistency pass had a 320 px timeout and a focused rerun with different scope. These scores apply to historical candidates; the fresh render checks above supersede only the measured properties. Current design docs describe the V1 visual system.

| Case or asset | Evidence available | Open verification / direction |
| --- | --- | --- |
| Adeera / Atheel | P2, P3, P8, P11, P15, P16, P18, P21–23; existing architecture exhibit; English (204544 bytes) and Arabic (197206 bytes) WebP captures attributed to live hotel site | Confirm republication, concrete design/performance trade-off, dated lab metrics and correct preproduction context. Starter repository preceded Igor; avoid from-scratch claim. |
| Provectus | F5–7, F10, F17; six years leading frontend and 3→12 growth; timeline already covers incremental Vue migration | Create sanitized original architecture and team exhibits. Public case must protect client identity and proprietary material. |
| Accelerator | P5, P12, P13, P22, P25; Storybook gallery WebP (117204 bytes), schema and CI evidence | Confirm permission, demo and metric measurement definitions/dates. Include Agency owns the product; Igor was primary engineer. Setup in hours is a design intention. |
| Kerzner | P1, P16, P25; agency case-study composite WebP (90658 bytes) with linked caption; 15+ sites and 92 rendering components | Confirm permission, current source and credit; qualify accessibility toward WCAG 2.2 AA and attribute any business outcomes separately. |
| Recommendations | V1 has Oliver Stutz and Yevhenii Slavin excerpts, LinkedIn profile links; approved expansion also includes Rune Alblas and Kamil Kleszczewski | Check exact excerpts, role/relationship and publication clearance with sources. |
| Portrait and current work | No portrait is present in public assets. Job Radar is documented in approved strategy | Obtain suitable portrait and permission; demonstrate Job Radar with synthetic data, accurately distinguish implemented and exploratory capabilities. |

The four source WebPs total 609612 bytes. Both approved HTML explorations exist at the strategy session paths (`portfolio-clean-direction.html`, `portfolio-full-width-hero.html`). They record a reference composition and interactive prototype; real WebGL rendering remains a Round 2 check. The clean familiar sans-serif, restrained spacing, genuine imagery and direct language are the adopted design principles from the approved strategy.

## Product context and launch gaps

`PRODUCT.md` now uses the approved headline and supporting statement, hiring-team audience, held and target titles, homepage hierarchy, four cases, public evidence model, local-first recruiter match, privacy and SEO/GEO strategy, motion and accessibility commitments. `DESIGN.md` continues to document the current baseline until the rendered visual system is accepted.

- Content: project permissions, recommendations and portrait, concrete case exhibits, source claims, timeline and Job Radar showcase boundaries.
- Contact: actual email delivery and external project/profile links require verification. The current mailto and LinkedIn links exist.
- Privacy: current app reads/writes `ilarkin-theme` in localStorage. No explicit analytics integration or consent UI was found in the app source. Confirm deployed processing and hosting logs in Round 8, including privacy wording and role-match data flow.
- Discovery: current layout sets generic title and description. No case-specific metadata, canonical configuration, sitemap, robots, llms.txt or JSON-LD were found in current app/public files. Public domain, social image and AI search/training controls remain open for Round 9.
- Recruiter interaction: no matching interface or processing currently exists. Review the deterministic approach, attachment handling and evidence transparency in Round 10.
- Final quality and release: production build, integrated browser/device accessibility/performance, public-route crawl checks, launch permissions and explicit release approval remain open.

## Round 0 acceptance

Igor accepted the baseline and reconciled product context and authorized Round 1 (homepage foundation). He approved automatic progression in separate implementation branches and fresh sessions, with one independent rendered review per round and round PRs back to `codex/portfolio-improvements`. Material decisions that change the approved plan require his input. No subsequent-round application implementation was performed in Round 0.
