import { approach, availability, engineeringPractice, identity, intro, roles, sections } from "../profile";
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
    sections.approach.lead,
    ...approach.map(({ title, description, proof, link }) => `- ${title}: ${description} ${proof} [${link.label}](${publicUrl(link.href)}).`),
    "## Selected case studies",
    ...workCases.map(({ slug, title, summary, context, role, evidence, status }) =>
      `- [${title}](${publicUrl(`/work/${slug}`)}): ${summary} ${role} · ${context}. ${evidence}.${status ? ` ${status}` : ""}`),
    "## Career journey",
    ...roles.map(({ title, period, company, summary }) => `- ${title} | ${period} | ${company}. ${summary}`),
    `## ${engineeringPractice.title}`,
    ...engineeringPractice.paragraphs,
    ...engineeringPractice.evidence.map(item => `- ${item}`),
    "## Optional",
    `- [Contact](${publicUrl("/#contact")}): ${sections.contact.lead} ${sections.contact.opportunities}`,
    `- [Privacy & cookie preferences](${publicUrl("/privacy")})`,
  ].join("\n\n");
  return new Response(contents + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
