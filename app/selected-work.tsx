import Image from "next/image";
import Link from "next/link";
import { selectedWorkSlugs, workCases, type WorkCase } from "./work-cases";

export function CaseCardCopy({ project, catalogue = false }: { project: WorkCase; catalogue?: boolean }) {
  return (
    <div className="case-card-copy">
      <h3 id={`${project.slug}-title`}>{project.title}</h3>
      <p className="case-role">{project.role} · {project.context}</p>
      <p>{project.summary}</p>
      <p className="case-evidence">{project.evidence}</p>
      {project.status && <p className="case-role">{project.status}</p>}
      <Link className="case-link" href={`/work/${project.slug}`} aria-label={`Read case study: ${project.title}`}>Read case study</Link>
      {catalogue && project.slug === "kerzner" && <Link className="case-link" href="/work/kerzner#accessibility">Portfolio accessibility program</Link>}
    </div>
  );
}

export default function SelectedWork() {
  return (
    <div className="work-summaries">
      {selectedWorkSlugs.map((slug, index) => {
        const project = workCases.find(item => item.slug === slug)!;
        return (
          <article className={`case-card ${index < 2 ? "case-flagship" : "case-supporting"}`} key={project.slug} aria-labelledby={`${project.slug}-title`}>
            <CaseCardCopy project={project} />
            {project.image ? (
              <Image className="case-card-image" src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} sizes="(max-width: 760px) 90vw, 45vw" />
            ) : project.slug === "provectus" && (
              <div className="team-evidence" aria-hidden="true">
                <div><strong>3</strong><span>Engineers</span></div>
                <span className="team-growth" aria-hidden="true">→</span>
                <div><strong>12</strong><span>Engineers</span></div>
                <p>Across three feature teams</p>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
