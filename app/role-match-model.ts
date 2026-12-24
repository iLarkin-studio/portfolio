import { workCases } from "./work-cases";

// Evidence comes from public case summaries or sections. Aliases identify topics only.
const topics = [
  { label: "Next.js", terms: /\bnext(?:\.js|js)\b/i, slug: "adeera", section: 2 },
  { label: "React", terms: /\breact(?:\.js|js)?\b(?!\s+server\s+components?\b)/i, slug: "optimizely-accelerator", section: 1 },
  { label: "Vue", terms: /\bvue(?:\.js|js)?\b/i, slug: "provectus", section: 1 },
  { label: "TypeScript", terms: /\btypescript\b/i, slug: "provectus", section: 2 },
  { label: "Micro-frontends", terms: /\bmicro[ -]?frontends?\b/i, slug: "provectus", section: 1 },
  { label: "Component libraries and design systems", terms: /\b(?:component librar(?:y|ies)|design systems?|design tokens?)\b/i, slug: "adeera", section: 1 },
  { label: "CMS", terms: /\b(?:headless cms|content model(?:ing|ling)?|optimizely)\b/i, slug: "adeera", section: 1 },
  { label: "Sitecore / Contentstack", terms: /\b(?:sitecore|contentstack)\b/i, slug: "kerzner", section: 1 },
  { label: "GraphQL", terms: /\bgraphql\b/i, slug: "optimizely-accelerator", section: 1 },
  { label: "API contracts", terms: /\b(?:openapi|rest api|api contracts?)\b/i, slug: "provectus", section: 2 },
  { label: "Accessibility", terms: /\b(?:accessibility|wcag|a11y)\b/i, slug: "kerzner", section: 2 },
  { label: "Localization", terms: /\b(?:locali[sz]ation|multilingual|rtl|internationali[sz]ation|i18n)\b/i, slug: "adeera", section: 3 },
  { label: "Performance", terms: /\b(?:web performance|frontend performance|lighthouse|core web vitals)\b/i, slug: "adeera", section: 4 },
  { label: "Storybook and Vitest", terms: /\b(?:storybook|vitest)\b/i, slug: "optimizely-accelerator", section: 2 },
  { label: "CI and engineering standards", terms: /\b(?:ci(?:\/cd)?|github actions|code reviews?|jest)\b/i, slug: "provectus", section: 4 },
  { label: "Mentoring and hiring", terms: /\b(?:mentor(?:ing|ship)?|hiring|team lead(?:ership)?|coaching)\b/i, slug: "provectus", section: 3 },
  { label: "Product and delivery planning", terms: /\b(?:estimat(?:es|ion|ing)|product managers?|delivery planning)\b/i, slug: "provectus", section: 2 },
  { label: "Technical SEO and AI discoverability", terms: /\b(?:seo|geo|structured data|schema\.org|json-ld|llms\.txt|sitemaps?|datocms)\b/i, slug: "search-discoverability", section: 1 },
  { label: "Technical presales and AI workflows", terms: /\b(?:presales|pre-sales|rfp|rfi|codex|ai.assisted presales)\b/i, slug: "ai-assisted-rfp", section: "summary" },
  { label: "React Server Components", terms: /\b(?:react\s+server\s+components?|rsc)\b/i, slug: "sitecore-accelerator", section: 1 },
  { label: "SitecoreAI upgrades", terms: /\b(?:sitecoreai|xm cloud|content sdk)\b/i, slug: "sitecore-accelerator", section: "summary" },
  { label: "Embedded and automotive interfaces", terms: /\b(?:hmi|infotainment|automotive|qnx|webkit|websocket|embedded interfaces?)\b/i, slug: "automotive-infotainment", section: 0 },
  { label: "Advertising product workflows", terms: /\b(?:digital advertising|adtech|campaign (?:dashboards?|management|setup|forecasting))\b/i, slug: "enterprise-advertising-platform", section: "summary" },
] as const;

type Priority = "Required" | "Preferred" | "Unspecified";
export function assessRole(text: string) {
  let priority: Priority = "Unspecified";
  const lines = [...new Set(text.split(/\n|;|[.!?]\s+/).map(line => line.trim().replace(/^[-•*]\s*/, "")).filter(Boolean))];
  const criteria = lines.flatMap(line => {
    if (/^(?:requirements|required|must.haves?|essential)(?:\s*[:.]?)$/i.test(line)) { priority = "Required"; return []; }
    if (/^(?:preferred|nice.to.haves?|desirable|bonus|preferred qualifications)(?:\s*[:.]?)$/i.test(line)) { priority = "Preferred"; return []; }
    if (/^(?:qualifications|responsibilities|about us|benefits|about the role)(?:\s*[:.]?)$/i.test(line)) { priority = "Unspecified"; return []; }
    const kind = /\b(?:preferred|nice to have|desirable|bonus)\b/i.test(line) ? "Preferred" : /\b(?:required|must|essential|mandatory)\b|^requirements\s*:/i.test(line) ? "Required" : priority;
    const matched = /\b(?:no|not|without|unnecessary|excluded)\b/i.test(line) ? [] : topics.filter(topic => topic.terms.test(line));
    return [{ line, kind, matched }];
  });
  const evidence = topics.filter(topic => criteria.some(criterion => criterion.matched.includes(topic))).map(topic => {
    const work = workCases.find(item => item.slug === topic.slug)!;
    const source = { label: topic.label, title: work.title, href: `/work/${work.slug}` };
    if (topic.section === "summary") return { ...source, text: work.summary };
    const section = work.sections[topic.section];
    const sentences = [section.text, section.detail ?? ""].flatMap(value => value.split(/(?<=[.!?])\s+/));
    const excerpt = sentences.find(sentence => topic.terms.test(sentence)) ?? section.text;
    return { ...source, text: excerpt };
  });
  const covered = criteria.filter(criterion => criterion.matched.length).length;
  return { criteria, evidence, covered, meaningful: criteria.length >= 2 && text.trim().length >= 40 };
}
