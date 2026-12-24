import Link from "next/link";
import SiteHeader from "../site-header";
import StructuredData from "../structured-data";
import { pageMetadata } from "../seo";
import { CaseCardCopy } from "../selected-work";
import { workCases, workGroups } from "../work-cases";

export const metadata = pageMetadata("/work");

export default function WorkPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <StructuredData path="/work" />
      <SiteHeader casePage />
      <main id="main-content" className="container work-index" tabIndex={-1}>
        <Link className="case-link" href="/#work">← Back to selected work</Link>
        <header className="case-page-heading">
          <h1>All projects</h1>
          <p className="case-page-summary">Frontend product launches, platform modernization, engineering practices and earlier product work across my career.</p>
        </header>
        {workGroups.map(group => (
          <section className="work-catalogue-group" key={group.title}>
            <h2>{group.title}</h2>
            <div className="work-catalogue-grid">
              {group.slugs.map(slug => {
                const project = workCases.find(item => item.slug === slug)!;
                return (
                  <article key={slug} className="case-card catalogue-card" aria-labelledby={`${slug}-title`}>
                    <CaseCardCopy project={project} catalogue />
                  </article>
                );
              })}
            </div>
          </section>
        ))}
        <nav className="case-page-actions" aria-label="Portfolio navigation">
          <Link className="case-link" href="/#work">← Back to selected work</Link>
          <Link className="button button-primary" href="/#contact">Get in touch</Link>
        </nav>
      </main>
    </>
  );
}
