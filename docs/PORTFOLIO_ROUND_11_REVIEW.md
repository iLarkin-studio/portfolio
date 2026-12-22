# Round 11 — Integrated review and release readiness

## Candidate and decision

The approved redesign is complete on the integration candidate. The opening explains Igor's role and value, the homepage gives a short evidence-led journey, and the four case routes support deeper technical reading. The native role-match dialog follows Selected work. The privacy page, consistent contact path and discovery resources apply across the candidate. The final design documentation records the accepted white/charcoal system, light default and opt-in dark theme, responsive hierarchy, case exhibits, restrained WebGL motion, and dialog controls.

The independent rendered review accepted the integrated experience at **9.5/10**. The first review identified one material accessibility defect: the visible `Static` reduced-motion control had an accessible name that omitted the visible label. The corrected label includes both the visible text and the reduced-motion explanation. The final independent audit passed. There are no outstanding material design findings for integration.

## Verification

| Area | Result |
| --- | --- |
| Build and static content | TypeScript passed; local Next.js production-mode fixture and simulated preview builds passed. Six HTML routes are prerendered, with robots, sitemap, llms.txt, favicon and generated social images. |
| Responsive navigation | All six routes at 1440, 820, 390 and 320 px in Chromium (24 visits), with HTTP 200, one H1, no horizontal overflow, invalid anchors, broken images or page errors. Independently installed Chrome passed navigation and interaction at all four widths (24 routes). Chrome mobile had two below-fold lazy images still unrequested during a bounded decoding check; Chromium decoded every image. |
| Accessibility | Final independent automated WCAG A/AA axe scans on all six routes at 1440 and 320 px (12 scans) returned zero violations. Keyboard/modal escape, restored focus, reduced motion and case/contact navigation passed the browser checks. Physical-device and assistive-technology testing remain open. |
| Privacy and theme | Fresh contexts use light theme. The theme toggle, persistence across routes and reset through privacy passed in both Chromium browser builds. No application cookies, session storage or local storage remain after reset. Job-description and assessment data are transient; no third-party transmission was observed. |
| Role match | Synthetic pasted descriptions, TXT, DOCX and text PDF passed. Blank/scanned PDF, malformed inputs, unsupported types, 5 MB/20,000-character limits, edit, insufficient evidence, clear, Escape, immediate reopen, navigation and history return were exercised. Four viewport contexts completed with no errors and only same-origin GET requests. The comparison count remains transparently lexical, with uncertainty and public evidence links. |
| Crawl and metadata | Reserved `https://portfolio.example.test` production fixture created six distinct titles/descriptions, six canonicals, six sitemap URLs, consistent person/page/case/breadcrumb JSON-LD, absolute llms.txt links and public crawl rules. Simulated preview using the same proposed origin produced noindex/nofollow metadata, no canonicals, an empty sitemap and relative llms.txt links. Both social images decoded as 1200×630 PNGs. |
| Links | Internal links and case journeys passed. The [Atheel site](https://www.atheelkafd.com/), [Kerzner case source](https://www.includeagency.com/experience/kerzner-sitecore), [accelerator demo](https://optimizely.includeagency.com/) (HTTP 200 after redirect to `/en`) and [Vercel privacy notice](https://vercel.com/legal/privacy-notice) were reachable during final checks. LinkedIn automated access remains unavailable; signed-in verification and actual email delivery remain open. |

Chromium and installed Chrome use the same browser engine. Firefox automation and native screenshot attempts were unsuccessful; Gecko, WebKit and physical-device behavior are unverified. Automated tests provide useful coverage but do not establish full WCAG conformance or live production Web Vitals.

## Performance and static rendering

Single-sample local production-build Chromium lab checks use fresh contexts at identical viewport dimensions and device scale. The archived Round 1 commit `d895ad4` was rebuilt with the same installed Next.js version and local dependencies; only its isolated Turbopack resolution root was configured for the linked dependency directory. The reduced-motion samples compare the static reference against the final candidate. All figures below are local measurements, not live service latency or field Web Vitals.

| Viewport | Round 1 → Round 11 document height | Round 1 → Round 11 first contentful paint | Round 11 normal-motion FCP | Final sampled CLS |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 7213 → 5416 px | 172 → 96 ms | 132 ms | 0.0013 |
| 820 × 1180 | 8583 → 5758 px | 128 → 204 ms | 284 ms | 0.0295 |
| 390 × 844 | 9630 → 7635 px | 116 → 232 ms | 124 ms | 0.0032 |
| 320 × 844 | 10528 → 8286 px | 128 → 76 ms | 100 ms | 0.0020 |

Initial JavaScript transfer in these samples increased from 146,829 to 162,199 bytes (about 10.5%), while the homepage shortened substantially. The role-match PDF worker did not load at startup. First-paint changes varied by viewport and single-sample timings cannot establish a durable regression or improvement. The final normal and reduced-motion layouts had identical heights. WebGL recorded 729–756 draw calls during the approximately 1.2-second active samples, equivalent to about 27–28 drawn frames using 27 draw calls per frame; there were zero further draws while offscreen and zero in reduced-motion contexts. All final sampled CLS values were below 0.03. Earlier Round 2 measured document-hidden, explicit pause, graphics context loss and cleanup behavior.

All six HTML routes rendered their heading and returned HTTP 200 with JavaScript disabled on the preview build; all returned `X-Robots-Tag: noindex, nofollow`. Evidence is in `performance-round1-reference.json`, `performance-and-static.json`, and the corresponding full-page captures. Recheck performance with repeated runs on the approved deployed host and physical devices.

## Content, assets and public eligibility

The final round introduced only the accessible control label, verification documentation and design-system records. The public homepage, case narratives, recommendations, synthetic showcase and discovery model retain the approved content checked in Rounds 4–10. Those reviews document the verified public-channel sources, the project/agency credit, date and metric qualifications, target career level, sanitized Provectus exhibits and the two existing attributed recommendations. The source register, private client identity, recruiter inputs/results and private project records are excluded from this change. Existing footer wording was specifically approved in the prior portfolio review. No new career claim or recommendation excerpt is included.

## Release package and outstanding decisions

| Decision or verification | Required before production release |
| --- | --- |
| Domain and indexing | Select the canonical HTTPS origin and configure `PORTFOLIO_SITE_URL`; verify `VERCEL_ENV=production` in the actual release build, deployed canonical/sitemap/robots/headers, social shares and search inspection; confirm protected preview exclusion. |
| AI crawler policy | Approve the proposed allowance for search and answer discovery and disallow rules for GPTBot, ClaudeBot and Google-Extended. Confirm the associated grounding preference. |
| Privacy | Verify actual hosting/controller arrangements, operational logging and retention, contact-data retention and production privacy notice. Confirm deployed network/storage behavior and Vercel analytics/preview behavior. |
| Recommendations and imagery | Obtain explicit clearance for republication of the two current excerpts and existing project visuals; review originals signed in. Additional recommendations and a portrait need separately verified sources and approval before inclusion. |
| Contact | Confirm the actual delivery of a test email and verify the signed-in LinkedIn destination. |
| Cross-engine and device | Complete Gecko/WebKit, actual screen-reader and physical-device checks; recheck deferred images and measured live performance on the approved host. |
| Release | Obtain Igor's separate approval before integrating into main, changing deployment settings or releasing publicly. |

## Evidence location

The local Round 11 visualization directory contains the independent scripts and results (`independent-round11-final-results.json`, `independent-round11-chrome-mobile-results.json`), final desktop/narrow screenshots, role-match regression (`round11-role-match-results.json`), and the build resource checks (`production-built-results.json`, `preview-built-results.json`). Prior round reviews preserve their own evidence and acceptance decisions.

Round 11 accepts the integration candidate for release review. Production publication remains pending explicit approval and the outstanding checks above.
