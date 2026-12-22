# Portfolio redesign — Round 4 review

## Adeera flagship case

Expanded the Adeera / Atheel case with the delivery journey from requirements and estimation through design-studio and brand-agency collaboration, CMS modeling, frontend architecture, multilingual launch, direct booking and delivery support. The narrative credits Include Agency, the team, the existing Optimizely starter and the CTO's pipeline rollout. The diagram shows the shared Next.js base, component and token overrides, and independent Azure DevOps builds. Its second branch is explicitly illustrative. The two real language exhibits are presented together at equal size, with a link to the hotel website.

## Evidence check

- P2, P21: project scope, April 2024 start, team composition, starter repository, requirements, estimates, technical design review and production launch.
- P18, P22: collaboration with design partners, component planning, UX corrections, Optimizely content types and GraphQL checks. Brand and motion ambitions are discussed in relation to responsive, RTL and performance constraints from the approved strategy. A concrete design-performance trade-off example still requires Igor's evidence.
- P11, P8: build-time variants and token overrides with shared fallback, dedicated brand pipelines, CTO collaboration, approximate library counts and reduced repeat effort. No percentage or brand count is disclosed.
- P2, P3, P23: English and Arabic launch, booking integration, backend response/property fixes and incident investigation.
- P15: date, Lighthouse version, desktop and mobile performance and LCP, accessibility, best practices, controlled pre-production lab context and separate production SEO result. These are historical lab observations.

## Rendered review

Actual browser evidence is in `C:/Users/zhavo/.codex/visualizations/2026/12/22/01a29edb-6445-71f0-a6ff-3b05e5299ab3/`. The parent capture script exercises four viewport sizes and all four case routes, returning to work and testing the contact link. The independent reviewer confirmed the case narrative and architecture, image decoding, responsive layout and navigation, with zero horizontal overflow at 1440, 820, 390 and 320 px. Initial score 9/10. The reviewer found that separated language imagery made mirroring hard to compare. The corrected figure displays the matching English and Arabic exhibits side by side above 600 px and stacked at smaller widths.

Public website republication permission and final release approval remain outstanding.

Final independent score **10/10** (two points each for narrative and evidence, architecture, imagery, responsive accessibility and navigation). `independent-round4-final.json` and the `independent-r4-final-*` screenshots record equal exhibit widths, all images decoded, four successful HTTP 200 responses and four successful navigation journeys without console warnings, uncaught exceptions or horizontal overflow. The final parent capture `round4-results.json` confirms all 16 case navigation cycles, no uncaught exceptions and no overflow on any route. Typecheck passed after the correction.
