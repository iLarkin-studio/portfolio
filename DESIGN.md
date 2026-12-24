---
name: ILarkin Portfolio
description: A light, evidence-led frontend engineering portfolio.
colors:
  paper-light: "#ffffff"
  paper-dark: "#121316"
  surface-light: "#f5f5f4"
  surface-dark: "#1a1c20"
  sunken-light: "#eeeeed"
  sunken-dark: "#08090a"
  ink-light: "#16181d"
  ink-dark: "#ededea"
  muted-light: "#5d6068"
  muted-dark: "#9a9ca3"
  line-light: "#e4e4e3"
  line-dark: "#2b2d33"
  line-strong-light: "#c4c4be"
  line-strong-dark: "#3a3d44"
  signal-light: "#42484b"
  signal-dark: "#b8c2c7"
  accent-light: "#252525"
  accent-dark: "#e4e6e7"
  on-accent-light: "#ffffff"
  on-accent-dark: "#121316"
typography:
  display: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "clamp(34px, 5vw, 64px)", fontWeight: 400, lineHeight: 1.12, letterSpacing: "-0.035em" }
  case-display: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "clamp(38px, 5vw, 64px)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.03em" }
  heading: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "30px", fontWeight: 500, lineHeight: 1.2, letterSpacing: "-0.015em" }
  title: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "20px", fontWeight: 600, lineHeight: 1.3, letterSpacing: "-0.01em" }
  lead: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "18px", fontWeight: 400, lineHeight: 1.6 }
  body: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "1rem", fontWeight: 400, lineHeight: 1.65 }
  small: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "14px", fontWeight: 400, lineHeight: 1.55 }
  button: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "15px", fontWeight: 600, lineHeight: 1 }
  contact: { fontFamily: "Hanken Grotesk Variable, sans-serif", fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.025em" }
rounded:
  control: "6px"
  exhibit: "8px"
  dialog: "12px"
  flagship: "16px"
spacing:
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
  catalogue-card: { padding: "24px 0 0", backgroundColor: "transparent" }
  recommendation-control: { width: "44px", height: "44px", rounded: "{rounded.control}", backgroundColor: "transparent" }
  career-summary: { padding: "12px 0", height: "44px" }
  technology-chip: { rounded: "{rounded.control}", padding: "4px 8px", backgroundColor: "{colors.sunken-light}" }
  button-primary: { backgroundColor: "{colors.accent-light}", textColor: "{colors.on-accent-light}", rounded: "{rounded.control}", typography: "{typography.button}", padding: "11px 16px", height: "44px" }
  button-primary-dark: { backgroundColor: "{colors.accent-dark}", textColor: "{colors.on-accent-dark}", rounded: "{rounded.control}", typography: "{typography.button}", padding: "11px 16px", height: "44px" }
  button-outline: { backgroundColor: "transparent", textColor: "{colors.ink-light}", rounded: "{rounded.control}", typography: "{typography.button}", padding: "11px 16px", height: "44px" }
  flagship-card: { backgroundColor: "{colors.surface-light}", rounded: "{rounded.flagship}", padding: "clamp(20px, 3vw, 36px)" }
  role-match-dialog: { backgroundColor: "{colors.paper-light}", textColor: "{colors.ink-light}", rounded: "{rounded.dialog}", padding: "clamp(16px, 4vw, 36px)", width: "min(660px, calc(100% - 24px))" }
---

# Design System: ILarkin Portfolio

## Overview

**Creative North Star** — Editorial engineering portfolio.

The portfolio is quiet, direct and evidence-led. The stable introduction, clear actions and progressive case-study hierarchy let hiring teams understand the engineer and explore relevant delivery evidence. The hero wave supplies a restrained visual signature. Genuine project exhibits carry the visual interest through the rest of the site.

Key characteristics:

- White foundation, charcoal type and neutral grey project surfaces.
- Regular-weight headline and a familiar, locally hosted sans-serif.
- Spacious homepage sections and progressively detailed, captioned case evidence.
- Light by default, with a persistent user-selected dark theme and a dark closing band.

## Colors

The shared CSS roles use `light-dark()` pairs from `app/globals.css`. Paper, surface and sunken control tonal separation. Ink and muted provide reading hierarchy. Accent fills primary actions, while signal supports limited markers and interaction states. The dark contact section and footer retain their own dark color scheme in both themes.

## Typography

Hanken Grotesk Variable provides the display, body and control typography. The introduction uses a regular-weight, fluid headline; case headings are slightly stronger. Section headings are 30px, case reading headings are 26px, and case body copy is 18px. Keep the case reading measure to 70ch and the homepage summary short. Use underlined links and tabular figures for the role-match count.

## Layout

- Main container maximum 1160px, case container maximum 850px, with fluid gutters.
- The sticky header uses a second navigation row at 880px and below. Scroll padding compensates for its height. At 360px and below the labels use 13px and narrower spacing.
- At 760px and below, work cards, recommendations, exploration and contact stack; sections use 48px padding and 32px gaps. Approach stacks at 599px and below. Bilingual exhibits and role-match entry stack at 600px and below.
- The hero has a full-width background and a stable content column. The focus text reserves the height of every state, keeping the page still as evidence changes.
- Two expanded flagship work cards precede the compact supporting pair. A case page follows a comfortable single reading column with exhibits, captions and return/contact paths.

## Elevation & Depth

Use flat tonal surfaces and fine borders. The wave is decorative and visually subdued behind text. The role-match modal uses the native dialog top layer and a 55% dark backdrop. Its content scrolls within the viewport, with a persistent close control on the results view.

## Shapes

Use 6px controls and flow nodes, 8px exhibit frames, 12px dialog and synthetic example surface, and 16px flagship cards. Preserve generous line spacing, legible captions and the 44px minimum height of key controls.

## Components

- **Header and navigation** (`app/site-header.tsx`, `app/globals.css`). Full-name link, accessible section navigation, theme action; case routes return to the homepage work and contact sections. Visible focus uses a 2px outline with 4px offset.
- **Actions** (`app/globals.css`). Filled primary, outlined secondary and underlined text actions share 44px control height. Evidence and contact links are underlined.
- **Hero** (`app/hero-experience.tsx`, `app/hero-wave.tsx`). Stable headline and actions; three manually selectable evidence states rotate every five seconds. Pause/resume, hover/focus suspension, reduced-motion mode and static fallback are integral. The WebGL canvas caps its resolution and update rate and stops offscreen or document-hidden.
- **Selected work and case reading** (`app/selected-work.tsx`, `app/selected-work.css`, `app/work/[slug]/page.tsx`). Flagships pair copy with exhibits. Supporting cards are lighter with fine top rules. Use real, approved evidence and original sanitized explanations with accessible text alternatives.
- **Project catalogue** (`app/work/page.tsx`, `app/selected-work.css`). Group case studies by engineering focus. Use a strong top rule, 24px of space above the copy and a 44px case link. Two columns become one at 760px. Keep the contribution visible before opening a case.
- **Career disclosures** (`app/page.tsx`, `app/globals.css`). Keep employer, period and role visible. Native details reveal project links and technologies. Give each summary at least 44px of height and let long labels wrap. Technology chips use the sunken surface, 12px monospace type, 4px by 8px padding and the shared 6px corner radius.
- **Recommendations** (`app/recommendation-carousel.tsx`, `app/recommendations/page.tsx`). Show two attributed excerpts on wide screens and one on narrow screens. Use manual scroll snapping, a polite position announcement and 44px outlined controls that keep focus at either end. Keep source links at least 44px tall and provide a direct route to all recommendations.
- **Exploration and contact** (`app/page.tsx`). A clearly labelled synthetic example and a dark contact band with direct links.
- **Role match** (`app/role-match.tsx`, `app/role-match.css`). Native modal with labelled input and attachment controls, clear/recovery actions, result focus, sticky close and a concise evidence count. The brief 300ms result animation is removed with reduced motion.
- **Privacy** (`app/privacy/page.tsx`, `app/privacy/theme-preference.tsx`, `app/site-footer.tsx`). Accessible reading page and theme-reset action. Footer privacy link is present throughout the site.

## Do's and Don'ts

- Use shared CSS roles, focus treatment and controls across routes and themes.
- Give the stable introduction and evidence priority, with brief copy and progressive case detail.
- Caption exhibits, preserve attribution and keep project links and contact paths accessible.
- Verify rendered changes at 1440, 820, 390 and 320px, as well as affected breakpoints, keyboard navigation and reduced motion.
- Keep role-match descriptions transient in the browser, and explain precisely what the comparison measures.
- Avoid unrelated accent hues, ornamental badges, exaggerated shadows, decorative motion and dense mobile grids.
- Avoid unsupported public claims, altered recommendations and private or uncleared assets; follow the [approved plan](docs/PORTFOLIO_REDESIGN_PLAN.md).
