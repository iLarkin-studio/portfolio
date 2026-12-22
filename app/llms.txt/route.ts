import { approach, availability, identity, intro, roles, sections } from "../profile";
import { publicUrl } from "../seo";
import { workCases } from "../work-cases";

export const dynamic = "force-static";

export function GET() {
  const contents = [
    `# ${identity.name} — ${intro.role}`,
    `> ${intro.summary}`,
    availability,
    "## Portfolio",
    `- [Professional profile](${publicUrl("/")}): ${intro.headline}`,
    ...approach.map(({ title, description }) => `- ${title}: ${description}`),
    "## Selected case studies",
    ...workCases.map(({ slug, title, summary, context, role, evidence }) =>
      `- [${title}](${publicUrl(`/work/${slug}`)}): ${summary} ${role} · ${context}. ${evidence}.`),
    "## Career journey",
    ...roles.map(({ title, period, company, summary }) => `- ${title} | ${period} | ${company}. ${summary}`),
    "## Optional",
    `- [Contact](${publicUrl("/#contact")}): ${sections.contact.lead}`,
    `- [Privacy & cookie preferences](${publicUrl("/privacy")})`,
  ].join("\n\n");
  return new Response(contents + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
