import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../site-header";
import { workCases } from "../../work-cases";

export const dynamicParams = false;

export function generateStaticParams() {
  return workCases.map(({ slug }) => ({ slug }));
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = workCases.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader casePage />
      <main id="main-content" className="container case-page" tabIndex={-1}>
        <Link className="case-link" href="/#work">← Back to selected work</Link>
        <article>
          <header className="case-page-heading">
            <h1>{project.title}</h1>
            <p className="case-role">{project.role} · {project.context}</p>
            <p className="case-page-summary">{project.summary}</p>
            <p className="case-evidence">{project.evidence}</p>
          </header>
          {project.image && (
            <figure className="case-page-image">
              <Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} loading="eager" sizes="(max-width: 760px) 90vw, 850px" />
              <figcaption>{project.image.source ? <a href={project.image.source}>{project.image.caption}</a> : project.image.caption}</figcaption>
            </figure>
          )}
          <div className="case-reading">
            {project.sections.map(({ title, text }) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </section>
            ))}
          </div>
        </article>
        <nav className="case-page-actions" aria-label="Case study navigation">
          <Link className="case-link" href="/#work">← Back to selected work</Link>
          <Link className="button button-primary" href="/#contact">Get in touch</Link>
        </nav>
      </main>
    </>
  );
}
