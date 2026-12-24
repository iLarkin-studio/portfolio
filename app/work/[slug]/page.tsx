import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../site-header";
import { workCases } from "../../work-cases";
import { recommendations } from "../../recommendations";
import { projects } from "../../profile";
import { pageMetadata } from "../../seo";
import StructuredData from "../../structured-data";

function Architecture() {
  const { shared, branches, caption } = projects.atheel.architecture;
  return (
    <figure className="case-architecture">
      <div className="case-flow-source">
        <strong>{shared.title}</strong>
        <span>{shared.description}</span>
        <span>28 CMS block types · ~70 shared components</span>
      </div>
      <div className="case-flow-split" aria-hidden="true" />
      <div className="case-flow-branches">
        {branches.map(({ id, pipeline, output }) => (
          <div className="case-flow-column" key={id}>
            <div className="case-flow-node">
              <span>{pipeline.label}</span>
              <strong>{pipeline.title}</strong>
              <span>{pipeline.description.join(" · ")}</span>
            </div>
            <div className="case-flow-edge" aria-hidden="true" />
            <div className="case-flow-node">
              <span>{output.label}</span>
              <strong>{output.title}</strong>
              <span>{output.description.join(" · ")}</span>
            </div>
          </div>
        ))}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function LanguageExhibit() {
  const { delivery, website } = projects.atheel;
  return (
    <figure className="case-page-image case-language-exhibit">
      <div className="case-language-pair">
        {delivery.layouts.map(({ language, direction, src, alt }) => (
          <div key={language}>
            <p>{language} · {direction}</p>
            <Image src={src} alt={alt} width={1425} height={700} loading="eager" sizes="(max-width: 600px) 90vw, 380px" />
          </div>
        ))}
      </div>
      <figcaption>{delivery.caption} <a href={website.href}>{website.label}</a>.</figcaption>
    </figure>
  );
}

function TeamGrowth() {
  return (
    <figure className="case-architecture">
      <div className="case-team-growth">
        <div><strong>3</strong><span>Initial engineers</span></div>
        <span aria-hidden="true">→</span>
        <div><strong>12</strong><span>Engineers at peak</span></div>
      </div>
      <div className="case-team-groups">
        <div className="case-flow-node">Feature team</div>
        <div className="case-flow-node">Feature team</div>
        <div className="case-flow-node">Feature team</div>
      </div>
      <figcaption>One frontend team across three Scrum feature teams, supported by shared standards and developing sub-team leads. Individual team sizes are not represented.</figcaption>
    </figure>
  );
}

function Migration() {
  return (
    <figure className="case-architecture">
      <div className="case-flow-source">
        <strong>Micro-frontend architecture</strong>
        <span>Dependency injection</span>
      </div>
      <div className="case-flow-split" aria-hidden="true" />
      <div className="case-flow-branches">
        <div className="case-flow-node"><strong>Legacy modules</strong><span>Continue to run during migration</span></div>
        <div className="case-flow-node"><strong>Vue modules</strong><span>Introduced incrementally</span></div>
      </div>
      <div className="case-migration-result">
        <strong>Completed and stabilized</strong>
        <span>4 modules + embedded online store</span>
      </div>
      <figcaption>Conceptual view of coexistence during the transition. The migration proceeded module by module over about a year.</figcaption>
    </figure>
  );
}

export const dynamicParams = false;

export function generateStaticParams() {
  return workCases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!workCases.some((item) => item.slug === slug)) notFound();
  return pageMetadata(`/work/${slug}`);
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = workCases.find((item) => item.slug === slug);
  if (!project) notFound();
  const projectRecommendations = recommendations.filter(recommendation => recommendation.projectSlugs.includes(slug));

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <StructuredData path={`/work/${slug}`} />
      <SiteHeader casePage />
      <main id="main-content" className="container case-page" tabIndex={-1}>
        <nav className="case-return-links" aria-label="Work navigation">
          <Link className="case-link" href="/work">← All projects</Link>
          <Link className="case-link" href="/#work">Back to selected work</Link>
        </nav>
        <article>
          <header className="case-page-heading">
            <h1>{project.title}</h1>
            <p className="case-role">{project.role} · {project.context}</p>
            <p className="case-page-summary">{project.summary}</p>
            <p className="case-evidence">{project.evidence}</p>
            {project.status && <p className="case-role">{project.status}</p>}
          </header>
          {project.slug === "adeera" ? <LanguageExhibit /> : project.image && (
            <figure className="case-page-image">
              <Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} loading="eager" sizes="(max-width: 760px) 90vw, 850px" />
              <figcaption>{project.image.source ? <a href={project.image.source}>{project.image.caption}</a> : project.image.caption}</figcaption>
            </figure>
          )}
          {project.website && <p className="case-reading"><a className="case-link" href={project.website.href}>{project.website.label}</a></p>}
          <div className="case-reading">
            {project.sections.map(({ id, title, text, detail, exhibit, flow }) => (
              <section key={title} id={id}>
                <h2>{title}</h2>
                <p>{text}</p>
                {detail && <p>{detail}</p>}
                {exhibit === "architecture" && <Architecture />}
                {exhibit === "team" && <TeamGrowth />}
                {exhibit === "migration" && <Migration />}
                {flow && (
                  <figure className="case-architecture">
                    <ol className="case-process" role="list">
                      {flow.steps.map(step => <li className="case-flow-node" key={step.title}><strong>{step.title}</strong><span>{step.description}</span></li>)}
                    </ol>
                    <figcaption>{flow.caption}</figcaption>
                  </figure>
                )}
              </section>
            ))}
            {projectRecommendations.length > 0 && (
              <section>
                <h2>Related recommendations</h2>
                <ul className="career-project-links" role="list">
                  {projectRecommendations.map(recommendation => (
                    <li key={recommendation.id}><Link className="case-link" href={`/recommendations#${recommendation.id}`}>Read {recommendation.name}’s recommendation <span aria-hidden="true">→</span></Link></li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </article>
        <nav className="case-page-actions" aria-label="Case study navigation">
          <Link className="case-link" href="/work">← All projects</Link>
          <Link className="button button-primary" href="/#contact">Get in touch</Link>
        </nav>
      </main>
    </>
  );
}
