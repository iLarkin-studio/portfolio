# Round 10 — Recruiter role-match interaction

## Implementation

The contextual entry after Selected work opens a native modal dialog. It supports pasted descriptions and TXT, text-based PDF and DOCX attachments, with a 5 MB file limit, 20,000-character description limit and 30-page PDF limit. Document parsers load on demand. No application endpoint, external AI service, OCR, tracking or persistence is involved. Reset, closing, navigation and unmount discard the input and assessment; pending PDF parsing is cancelled and stale asynchronous completion is ignored.

The local model uses topic aliases and the existing verified public `workCases` sections. It identifies related evidence, distinguishes explicitly marked required and preferred lines, and surfaces unrecognized or uncertain lines for discussion. The count measures distinct description lines mentioning related public topics. It does not evaluate depth, years, seniority, the entirety of a compound requirement or hiring suitability. The result offers three initial evidence excerpts, up to two discussion points, expandable additional evidence and all description lines, plus project and contact links. The input can be edited or replaced. The privacy notice describes the local processing and parser-code download.

## Verification

- TypeScript and production build passed. Existing preview-origin metadata warning remains the same as Round 9.
- Actual built Chromium run covered the six HTML routes at 1440, 820, 390 and 320 px (24 route checks), no horizontal overflow or page errors. Native dialog opening, initial focus, Escape, focus restoration, reduced motion, result visibility, editing, insufficient input, contact and case navigation, immediate reopen and history return passed.
- Synthetic TXT, DOCX and PDF extraction worked. Blank/scanned PDF, malformed PDF and DOCX, unsupported extension, oversized file and oversized text produced actionable recovery messages. The test contexts recorded only same-origin GET requests and no application cookies, local or session storage entries. No description contents were transmitted in URLs or request bodies.
- Independent rendered review initially scored 8/10. The review identified excessive result length, poor initial result visibility and classification ambiguity. After compacting the result, separating the form, correcting heading classification and ensuring visible score and persistent close, the independent reviewer accepted the implementation at 9.5/10 at all four widths. The subsequent complete regression found and corrected a rapid close/reopen race; the final build and browser run passed.
- Evaluation remains deliberately lexical and local. The method disclosure and unassessed states reflect that limit. The final cross-browser integrated review, hosting/controller/retention notice, representation and recommendation permissions, signed-in recommendation review, actual email delivery, public domain and AI crawler choice remain release checks.

Evidence is retained in the local Round 10 visualization directory, including the final responsive screenshots, `round10-results.json`, `independent-verified-round10-results.json` and attachment checks. Test fixtures and recruiter input/results are excluded from the repository.

## Public evidence and integration decision

The matching topics and linked excerpts reuse existing public case sections already reviewed in Rounds 4–6. No new career facts, client identifiers, recommendation text or private data were introduced. The new dependencies are browser document parser libraries; the lockfile contains their package metadata. The privacy and interaction text describe the actual candidate behavior. This round is accepted into the redesign integration branch, subject to normal draft PR checks. Production release remains separately authorized.
