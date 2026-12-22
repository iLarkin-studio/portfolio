---
name: ILarkin Portfolio
description: An editorial engineering portfolio for frontend platform and leadership roles.
colors:
  paper-light: "#f3f3f1"
  paper-dark: "#121316"
  surface-light: "#ffffff"
  surface-dark: "#1a1c20"
  sunken-light: "#eaeae6"
  sunken-dark: "#08090a"
  ink-light: "#16181d"
  ink-dark: "#ededea"
  muted-light: "#5d6068"
  muted-dark: "#9a9ca3"
  line-light: "#dcdcd7"
  line-dark: "#2b2d33"
  line-strong-light: "#c4c4be"
  line-strong-dark: "#3a3d44"
  signal-light: "#d9480f"
  signal-dark: "#ff7a3d"
  accent-light: "#b53c0b"
  accent-dark: "#ff7a3d"
  on-accent-light: "#ffffff"
  on-accent-dark: "#121316"
typography:
  display: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "56px", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em" }
  heading: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "30px", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.015em" }
  title: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "20px", fontWeight: 600, lineHeight: 1.3, letterSpacing: "-0.01em" }
  lead: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "18px", fontWeight: 400, lineHeight: 1.6 }
  takeaway: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "18px", fontWeight: 600, lineHeight: 1.5 }
  body: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "1rem", fontWeight: 400, lineHeight: 1.65 }
  small: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "14px", fontWeight: 400, lineHeight: 1.55 }
  button: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "15px", fontWeight: 600, lineHeight: 1 }
  eyebrow: { fontFamily: "JetBrains Mono Variable, monospace", fontSize: "12px", fontWeight: 500, lineHeight: 1.5, letterSpacing: "0.06em" }
  chip: { fontFamily: "JetBrains Mono Variable, monospace", fontSize: "12px", fontWeight: 400, lineHeight: 1.5 }
  contact: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "42px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.025em" }
rounded:
  chip: "4px"
  button: "6px"
spacing:
  chip-padding: "4px 8px"
  detail-gap: "8px"
  action-gap: "12px"
  heading-gap: "16px"
  content-gap: "24px"
  section-gap: "40px"
  section-gap-mobile: "32px"
  section-padding: "72px"
  section-padding-mobile: "48px"
  gutter: "clamp(16px, 5vw, 48px)"
  gutter-mobile: "16px"
components:
  button-primary: { backgroundColor: "{colors.accent-light}", textColor: "{colors.on-accent-light}", rounded: "{rounded.button}", typography: "{typography.button}", padding: "11px 16px", height: "44px" }
  button-primary-dark: { backgroundColor: "{colors.accent-dark}", textColor: "{colors.on-accent-dark}", rounded: "{rounded.button}", typography: "{typography.button}", padding: "11px 16px", height: "44px" }
  button-outline: { backgroundColor: "transparent", textColor: "{colors.ink-light}", rounded: "{rounded.button}", typography: "{typography.button}", padding: "11px 16px", height: "44px" }
  chip: { backgroundColor: "{colors.sunken-light}", textColor: "{colors.ink-light}", rounded: "{rounded.chip}", typography: "{typography.chip}", padding: "{spacing.chip-padding}" }
  chip-dark: { backgroundColor: "{colors.sunken-dark}", textColor: "{colors.ink-dark}", rounded: "{rounded.chip}", typography: "{typography.chip}", padding: "{spacing.chip-padding}" }
---

# Design System: ILarkin Portfolio

## Overview

**Creative North Star: Editorial engineering portfolio.** Quiet, precise and evidence-led. The hierarchy helps hiring teams scan the role, delivery outcomes and leadership experience. Large, confident type, warm paper, graphite ink and restrained orange accents establish the identity. The work itself carries the visual weight through readable text, ordered evidence and clear attribution.

**Key characteristics**

- An editorial page with generous whitespace, strong alignment and fine rules.
- Orange reserved for priority actions, links and meaningful visual markers.
- Humanist sans-serif for reading, monospace for technical metadata.
- A consistent, accessible light/dark experience and a dark closing contact band.

**Source of truth** — merged `main` at `39a5f56` (PR #2, December 22, 2026). Use [globals.css](app/globals.css) for styles and tokens, [page.tsx](app/page.tsx) and [site-header.tsx](app/site-header.tsx) for component behavior, and [profile.ts](app/profile.ts) for content. The approved ILarkin Profile v2 [desktop (1440 px)](https://www.figma.com/design/kvkYbfiZDKDOZnRKkmsKpf?node-id=104-847) and [mobile (390 px)](https://www.figma.com/design/kvkYbfiZDKDOZnRKkmsKpf?node-id=104-895) frames establish the visual identity. [PORTFOLIO_PLAN.md](docs/PORTFOLIO_PLAN.md) records the approved refinements and launch checks.

The approved December 22 evidence-led refinement defines the updated intro and Selected Work composition. The case layout and diagrams are in `app/selected-work.tsx` and `app/selected-work.css`, with viewport motion in `app/work-motion.tsx`.

### Decisions since Figma

| Area | Merged implementation to preserve |
| --- | --- |
| Identity and header | Full personal name replaces the 24 px uppercase ILarkin wordmark. The role eyebrow uses the role alone. The theme toggle, matching Recommendations label/heading, active underline and larger 44 px link targets are retained. The mobile header is taller to accommodate those targets. |
| Hierarchy | See my work is primary and Email me secondary. Project takeaways are emphasized, project links follow the evidence, and Provectus team growth has a distinct highlight. Capabilities link to supporting work and experience. |
| Rhythm and reflow | Sections use 72/48 px vertical padding and 40/32 px group gaps (Figma 96/64 and 56/40). The hero is shorter at narrow widths. Independent content breakpoints allow tablet project stacking and two-column capabilities. |
| Recommendations and contact | A contextual client quote and one featured recommendation with source links replace the larger Figma quote collection. The contact heading welcomes hiring enquiries, and the email from `profile.ts` is permanently underlined. Footer copyright follows the reviewed implementation. Privacy notice awaits a confirmed URL. |

The approved refinement decisions are documented in the portfolio plan. Additional implementation differences include static role markers, a simple email underline color change, and no quote continuation/card grid. Use the merged states as the baseline.

## Colors

The ten semantic CSS properties in `:root` resolve through `light-dark()`. The `-light` and `-dark` frontmatter names describe those values for documentation.

| CSS token | Role |
| --- | --- |
| `--paper` | Default page and header background |
| `--surface` | Raised tonal surface, used for the desktop capabilities band and skip link |
| `--sunken` | Neutral stack chips and outlined control hover |
| `--ink` / `--muted` | Heading and body text / supporting copy and metadata |
| `--line` / `--line-strong` | Hairlines / stronger dividers, bullets and timeline rail |
| `--signal` | Availability dot, project role bar and testimonial border |
| `--accent` / `--on-accent` | Action text, focus and primary fill / text on primary fill |

Keep decorative signal orange (#d9480f in light) distinct from accessible action orange (#b53c0b). Dark theme uses #ff7a3d for both, with dark paper-colored text on the primary fill. Keep contact and footer pinned to dark colors in both themes. Theme follows system preference initially, and a visitor's choice persists in `localStorage` (`ilarkin-theme`) and is restored before paint.

The Impeccable [sidecar](.impeccable/design.json) uses the source tokens and generated tonal previews for its design panel. Apply the semantic CSS properties in implementation.

## Typography

Hanken Grotesk Variable and JetBrains Mono Variable are bundled locally via Fontsource in [layout.tsx](app/layout.tsx). Use the frontmatter roles for text hierarchy.

- **Display** — hero H1, 56 px desktop, `clamp(34px, 10.3vw, 40px)` through 880 px. The desktop split introduction fills the left column. The stacked introduction limits the headline to 680 px.
- **Heading / title** — H2 30 px (24 px through 760 px), H3 20 px. The flagship project title uses 30–42 px and metric values use 32–42 px with tabular figures. Featured quote follows H2 style on desktop and 20 px/1.3 on mobile.
- **Lead / takeaway** — 18 px supporting lead and semibold project or experience takeaway. Lead section copy becomes 16 px/1.65 through 760 px. Hero lead remains 18 px.
- **Body / small** — 16 px default at 1.65, 14 px supporting metadata at 1.55. Timeline dates use tabular numbers.
- **Eyebrow / chip** — 12 px mono. Eyebrows uppercase with tracked lettering, chips regular and sentence case.
- **Wordmark / contact** — personal-name link 22 px/700/1.15 with -0.02em tracking, fluid 17–18 px through 880 px. Contact email 42 px, fluid 20–32 px through 760 px.

Balance headings and use pretty wrapping for paragraphs. Keep hero lead within 600 px, section headings within 680 px, project takeaways within 65ch and project detail text within 72ch.

## Layout

The common container has a 1200 px maximum width with fluid gutters. Align headers, content and closing bands to that container. Space on a 4 px rhythm with 8/12/16/24 px component gaps and 32/40/48 px group gaps. Section padding and gap follow the tokens above. Hero padding is 64 px top / 56 px bottom with a 64 px column gap on wide desktop and a 16 px gap when stacked, reducing to 32 px vertical / 12 px gap through 880 px. Mobile Work begins with 24 px top padding and a 24 px group gap.

| Viewport | Behavior |
| --- | --- |
| 1024 px and above | Three capability columns |
| 1100 px and above | Split introduction, with headline and supporting content separated by a 64 px gap |
| 961 px and above | Flagship evidence uses an architecture and delivery-scope layout. Kerzner and the accelerator sit side by side. |
| 960 px and below | Flagship evidence and supporting cases stack with 24 px case gaps. The client quote follows the Kerzner evidence. |
| 881 px and above | Single-row sticky navigation |
| 880 px and below | Two-row header, horizontal section links, compact hero |
| 761 px and above | Capabilities surface band with 1 px strong rules, two-column role and background layouts |
| 760 px and below | 16 px gutters, 48 px section padding, 32 px section gap, stacked roles/background, tighter work rows and quote insets. Capabilities share paper. |
| 600–1023 px | Two capability columns |
| 599 px and below | One capability column |

Header height defaults to 65 px (desktop) or 117 px (through 880 px), then is measured with ResizeObserver. Anchor and focus scrolling use its actual height plus 12 px. Let chips and actions wrap, and keep horizontal scrolling local to the mobile navigation.

## Elevation & Depth

Use flat, tonal surfaces, separation through whitespace and thin borders. Capabilities gain a distinct surface at wider widths. Contact and footer continue one dark band. The existing UI has no box shadows, gradients or blur effects.

## Shapes

Controls have 6 px corners and technical chips have 4 px corners. Content rows are flat with 1 px rules. Preserve the recurring 20 × 2 px role bar, 8 × 15 px availability mask, 4 × 13 px detail bullet mask, 7 px timeline dot and 1 px rail, and 3 px testimonial rule. Decorative marks are CSS or local SVG masks under `public/design/`.

## Components

| Component | Anatomy and interaction |
| --- | --- |
| Sticky header | Personal-name link to top, Work / Experience / Recommendations / Capabilities anchors, outlined Contact, 44 × 44 px moon/sun button with 20 px icon. Hairline appears on scroll. Inactive links are muted, hover/current links ink, current section uses a 2 px accent underline and `aria-current="location"`. Mobile keeps the visible tab order and scrolls the active link into view when focus is outside the row. |
| Actions and links | Primary and outline share 44 px minimum height, a 1.5 px border, 11 px block / 16 px inline padding and 6 px corners. Primary hover swaps to ink/paper. Outline hover/current fills with sunken. Theme toggle hover uses ink/sunken. Inline evidence links are underlined accent text. Contact email has a muted underline that changes to signal on hover. |
| Hero and section heading | Role eyebrow and approved headline on the left at desktop, concise lead, two actions and a signal-dot availability line on the right. Content stacks below 1100 px. Section heading uses H2 and optional muted lead with 16 px gap. Availability and status are expressed in text. |
| Selected work | Hairline-separated cases with title, agency/client context, role bar, outcome takeaway, personal contributions, neutral chips and evidence links. Atheel has a full-width flagship layout with architecture, scope and contributions. Kerzner and the accelerator feature separate metric bands, a contextual testimonial and a schema workflow. |
| Architecture and evidence | Use flat tonal surfaces, aligned nodes, uniform arrows with explicit direction and a dashed illustrative branch. The layout schematic demonstrates LTR/RTL mirroring. Metric values reserve their final width. Diagrams retain legible text and meaning in both themes. |
| Experience | Newest-first timeline with an ink dot on each role and a line-strong rail ending at the final role. Tabular date column up to 232 px, 48 px column gap and role spacing, 36 px rail inset. Mobile uses 12 px row gap, 24 px inset and 32 px role spacing. Education and languages follow behind a rule. |
| Recommendations | Semantic figure, blockquote and figcaption. Project quote is 18 px/1.6 with 24 px inset (mobile 16 px/1.65, 20 px inset). Featured quote max 896 px, 36 px inset (20 px mobile), 24 px gap to attribution. Attach name, relationship and descriptive source link. |
| Capability group and chips | H3, short proof sentence, wrapped neutral chips and optional evidence link. Chips are static list items with 4 × 8 px padding and 8 px gap. Grid gap clamps from 32–48 px. |
| Contact and footer | Dark contact band with H2 invitation, availability, direct mailto and LinkedIn link. Contact body gap is 48 px (32 px mobile). Footer has a top hairline and small muted copyright. |

### Accessibility and motion

- Keep native links/buttons, semantic landmarks and heading order, named navigation, accessible labels for icon actions, and the first-tab skip link. Mark programmatically focusable deep-link targets with `tabIndex={-1}`.
- Preserve global `:focus-visible` with a 2 px accent outline and 4 px offset. The CSS suppresses the outline on structural focus targets. Keep actual interactive focus visible below the sticky header.
- Aim for at least 44 px control targets where practical. Existing inline links use text sizing and spacing. Verify text contrast (WCAG 2.2 AA target), current-section cues, keyboard order, zoom/reflow and screen-reader labels in both themes.
- Use native smooth anchor navigation with immediate jumps for reduced motion. Theme and navigation state changes remain immediate. Selected Work uses lazy-loaded GSAP timelines and tweens for once-only connector draws, short reveals and count-up metrics, with viewport observation for triggering and offscreen cancellation. Final values are server-rendered, and scoped GSAP contexts restore the default state when complete, interrupted, hidden or when reduced motion is enabled.

## Do's and Don'ts

### Do

- **Do** use the existing shared CSS roles, container, heading hierarchy, section rhythm and native link/button states on future pages.
- **Do** design case studies around the problem, personal contribution, delivered scope, key decisions and supported outcomes. Keep project context and agency/client credit immediately visible.
- **Do** use approved project screenshots, diagrams or other artifacts when they illuminate evidence. Keep captions, legible labels and responsive reading order.
- **Do** keep neutral chips, underlined evidence links and a clear main action. Make it easy to return to work, experience and contact.
- **Do** compare local rendered changes at 390 and 1440 px and around the affected breakpoints, including 320 px. Check both themes, keyboard navigation and reduced motion. Follow the established [portfolio plan](docs/PORTFOLIO_PLAN.md) for broader verification and publication.

### Don't

- **Don't** introduce unrelated display fonts, new accent hues, pill-shaped cards, heavy shadows, gradient effects or decorative animations.
- **Don't** apply signal orange to normal light-theme link text, turn stack labels into decorative badges, or duplicate primary CTAs.
- **Don't** sacrifice legibility for exact Figma wrapping or reintroduce dense tablet columns.
- **Don't** publish unsupported achievements, altered testimonials, private client material or unapproved assets. Use the factual and publication constraints in [PRODUCT.md](PRODUCT.md).
