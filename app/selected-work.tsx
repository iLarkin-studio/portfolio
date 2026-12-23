import Image from "next/image";
import Link from "next/link";
import { workCases } from "./work-cases";

export default function SelectedWork() {
  return (
    <div className="work-summaries">
      {workCases.map((project, index) => (
        <article className={`case-card ${index < 2 ? "case-flagship" : "case-supporting"}`} key={project.slug} aria-labelledby={`${project.slug}-title`}>
          <div className="case-card-copy">
            <h3 id={`${project.slug}-title`}>{project.title}</h3>
            <p className="case-role">{project.role} · {project.context}</p>
            <p>{project.summary}</p>
            <p className="case-evidence">{project.evidence}</p>
            {project.status && <p className="case-role">{project.status}</p>}
            <Link className="case-link" href={`/work/${project.slug}`} aria-label={`Read case study: ${project.title}`}>Read case study</Link>
          </div>
          {project.image ? (
            <Image className="case-card-image" src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} sizes="(max-width: 760px) 90vw, 45vw" />
          ) : (
            <div className="team-evidence" aria-hidden="true">
              <div><strong>3</strong><span>Engineers</span></div>
              <span className="team-growth" aria-hidden="true">→</span>
              <div><strong>12</strong><span>Engineers</span></div>
              <p>Across three feature teams</p>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
