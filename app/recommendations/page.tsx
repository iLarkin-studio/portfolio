import Link from "next/link";
import SiteHeader from "../site-header";
import StructuredData from "../structured-data";
import { pageMetadata } from "../seo";
import { Testimonial } from "../profile-components";
import { recommendations } from "../recommendations";

export const metadata = pageMetadata("/recommendations");

export default function RecommendationsPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <StructuredData path="/recommendations" />
      <SiteHeader casePage />
      <main id="main-content" className="container case-page" tabIndex={-1}>
        <Link className="case-link" href="/#recommendations">← Back to homepage recommendations</Link>
        <header className="case-page-heading">
          <h1>Recommendations</h1>
          <p className="case-page-summary">Feedback from the managers, colleagues and clients I’ve worked with throughout my career.</p>
        </header>
        <div className="recommendation-list">
          {recommendations.map(recommendation => (
            <section id={recommendation.id} key={recommendation.id} className="recommendation-entry" aria-label={`Recommendation from ${recommendation.name}`}>
              {recommendation.excerptOnly && <p className="case-role">Excerpt</p>}
              <Testimonial {...recommendation} text={recommendation.paragraphs} className="full-recommendation" />
            </section>
          ))}
        </div>
        <nav className="case-page-actions" aria-label="Portfolio navigation">
          <Link className="case-link" href="/#recommendations">← Back to homepage recommendations</Link>
          <Link className="button button-primary" href="/#contact">Get in touch</Link>
        </nav>
      </main>
    </>
  );
}
