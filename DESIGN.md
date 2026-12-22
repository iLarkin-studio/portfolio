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

<!-- impeccable:design-map -->
Name: ILarkin Portfolio
Colors: primary: signal-light #d9480f; neutral: paper-light #f3f3f1; primary: signal-dark #ff7a3d; primary: accent-light #b53c0b; primary: accent-dark #ff7a3d; neutral: paper-dark #121316 (+14 more in the sidecar)
Spacing: chip-padding 4px 8px, detail-gap 8px, action-gap 12px, heading-gap 16px, content-gap 24px, section-gap 40px, section-gap-mobile 32px, section-padding 72px, section-padding-mobile 48px (+2 more in the frontmatter)
Radius: chip 4px, button 6px
North Star: Editorial engineering portfolio. Quiet, precise and evidence-led. The hierarchy helps hiring teams scan the role, delivery outcomes and leadership experience.
Don't:
- Don't introduce unrelated display fonts, new accent hues, pill-shaped cards, heavy shadows, gradient effects or decorative animations.
- Don't apply signal orange to normal light-theme link text, turn stack labels into decorative badges, or duplicate primary CTAs.
- Don't sacrifice legibility for exact Figma wrapping or reintroduce dense tablet columns.
- Don't publish unsupported achievements, altered testimonials, private client material or unapproved assets.
Do:
- Do use the existing shared CSS roles, container, heading hierarchy, section rhythm and native link/button states on future pages.
- Do design case studies around the problem, personal contribution, delivered scope, key decisions and supported outcomes.
- Do use approved project screenshots, diagrams or other artifacts when they illuminate evidence.
- Do keep neutral chips, underlined evidence links and a clear main action.
- Do compare local rendered changes at 390 and 1440 px and around the affected breakpoints, including 320 px.
Components (15): Sticky header, Actions and links, Selected work cases, Architecture diagram, Metric evidence, Experience, Recommendations, Contact and footer, Primary action, Outline action, Theme toggle, Section navigation, Stack chip, Featured recommendation, Capability group
Map: app/globals.css
Map: app/page.tsx
Map: app/selected-work.tsx
Map: app/selected-work.css
Map: app/work-motion.tsx
Map: app/site-header.tsx
Map: app/profile.ts
Map: docs/PORTFOLIO_PLAN.md
Map: .impeccable/design.json
Map: app/layout.tsx
Map: public/design/
Full: .impeccable/design-full.md (read a section when you need its detail)
