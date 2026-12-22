# Portfolio redesign — Round 8 review

## Inventory and decision

| Data or service | Observed behavior and purpose |
| --- | --- |
| `ilarkin-theme` | One first-party local-storage key, written after deliberate theme selection. Values are `light` and `dark`. Restored at page startup and retained until cleared. No application transmission of the value. |
| Cookies and session storage | No application writes or observed values in clean Chromium contexts. |
| Tracking and embeds | No analytics, advertising, session recording, embedded third-party media or tracking code in the application or its direct dependencies. Fonts and exhibits are served locally. The Vercel project API reported Web Analytics with no enablement date on 22 December 2026. |
| External links | Ordinary navigation to LinkedIn, project sites and the host's privacy notice. No third-party requests were observed during normal local portfolio and privacy navigation. |
| Hosting | Vercel serves the portfolio. Request information and operational logs are possible independently of client-side cookies. Actual production retention, access, processor terms and any preview-specific cookies require deployment configuration review before website release. |
| Contact | Existing direct email and LinkedIn links. The portfolio has no contact form or backend submission route. |
| Recruiter role match | No input, attachment or processing feature exists at this round. Round 10 must update the privacy notice and verify transient local input handling against its actual implementation. |

The proportional implementation uses a shared footer link on the homepage and all four case pages, a static `/privacy` page, and a keyboard-operable control that removes the saved theme and restores the default light appearance. It reports success or the browser-settings fallback if storage is unavailable. No optional tracking categories exist, so no consent banner or consent-state cookie was introduced. A visitor can read every page with no storage or JavaScript.

Reference material reviewed on 22 December 2026 includes the [European Commission's cookie guidance](https://europa.eu/youreurope/business/growing/digitalising/online-privacy/), [EDPB cookie banner taskforce report](https://www.edpb.europa.eu/system/files/documents/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf), [Vercel Web Analytics setup](https://vercel.com/docs/analytics/quickstart), [Vercel runtime logs](https://vercel.com/docs/logs/runtime) and [Vercel privacy notice](https://vercel.com/legal/privacy-notice). The privacy page describes the actual application configuration and hosting context. Confirm controller details, legal basis, applicable national rules, retention and any deployment-specific processing before publication. Review the notice again when the recruiter tool is added.

## Rendered and functional review

Evidence is recorded in the Round 8 visualization directory `C:/Users/zhavo/.codex/visualizations/2026/12/22/01a29ef0-0802-7dc2-aed7-19a04ba9f7f4/`. The before capture verified the integration baseline. `capture-round8.cjs` and `round8-results.json` record the 1440, 820, 390 and 320 px viewport captures and storage/network checks.

At all four widths, the clean visit began with empty local storage, session storage and cookies. Selecting dark theme stored only the theme key and persisted across reload. Reset restored light, removed the key and preserved the empty state across reload. All 16 case route visits returned HTTP 200, linked to the privacy route and had zero horizontal overflow. There were no external or tracking requests or uncaught browser errors. Optional tracking acceptance, refusal and category changes are inapplicable because no such services or categories exist.

The independent actual Chromium reviewer scored Round 8 **10/10** across accurate inventory and proportionality, storage enforcement, network boundaries, accessible responsive presentation and route coverage. Their 20 clean homepage and case visits returned HTTP 200 and each footer led to privacy. The independent checks additionally verified no Set-Cookie headers, visible keyboard focus, reset status feedback, blocked-storage fallback and core notice/navigation availability with JavaScript disabled. Evidence is stored as `independent-round8.cjs`, `independent-round8-results.json` and viewport screenshots. There were no material defects.

Typecheck and production build passed. Next generated the privacy route as static HTML. No new facts, private register content, credentials, personal contact details or case assets were introduced. The notice reuses the already-public contact path. The round review accepts integration. Actual production privacy configuration, notice/controller confirmation, public asset and recommendation permissions, actual email delivery and website release approval remain open.
