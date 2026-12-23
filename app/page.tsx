import type { ReactNode } from "react";
import Link from "next/link";
import {
  availability,
  background,
  approach,
  email,
  engineeringPractice,
  identity,
  recommendations,
  intro,
  linkedIn,
  roles,
  sections,
} from "./profile";
import { Details, Testimonial } from "./profile-components";
import SelectedWork from "./selected-work";
import SiteHeader from "./site-header";
import HeroExperience from "./hero-experience";
import StructuredData from "./structured-data";
import RoleMatch from "./role-match";

const mailto = `mailto:${email}`;

function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="profile-section" aria-labelledby={`${id}-title`} tabIndex={-1}>
      <div className="container section-body">
        <div className="section-heading">
          <h2 id={`${id}-title`}>{title}</h2>
          {lead && <p>{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <StructuredData path="/" />
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section id="top" className="hero" aria-labelledby="intro-title" tabIndex={-1}>
          <HeroExperience>
            <div className="hero-title">
              <p className="intro-line"><strong>{identity.name}</strong> · {intro.role}</p>
              <h1 id="intro-title">{intro.headline}</h1>
            </div>
            <div className="hero-context">
              <p className="hero-lead">{intro.summary}</p>
              <div className="hero-actions">
                <a className="button button-primary" href={`#${sections.work.id}`}>{intro.workLabel}</a>
                <a className="button button-text" href="#contact">{intro.emailLabel}</a>
              </div>
              <p className="availability">{availability}</p>
            </div>
          </HeroExperience>
        </section>

        <Section id={sections.approach.id} title={sections.approach.title} lead={sections.approach.lead}>
          <div className="approach-grid">
            {approach.map(({ title, description, proof, link }) => (
              <div className="approach-item" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
                <p><strong>In practice</strong><br />{proof}</p>
                <Link className="case-link" href={link.href}>{link.label} <span aria-hidden="true">→</span></Link>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id={sections.work.id}
          title={sections.work.title}
          lead={sections.work.lead}
        >
          <SelectedWork />
          <RoleMatch />
        </Section>

        <Section id={sections.experience.id} title={sections.experience.title}>
          <ol className="roles" role="list">
            {roles.map(({ id, title, period, company, summary }) => (
              <li className="role" id={id} key={period} tabIndex={id ? -1 : undefined}>
                <p className="role-period">{period}</p>
                <div className="role-description">
                  <div>
                    <h3>{title}</h3>
                    <p className="role-company">{company}</p>
                  </div>
                  <p>{summary}</p>
                </div>
              </li>
            ))}
          </ol>
          <dl className="background">
            <div>
              <dt>Education</dt>
              <dd>{background.education}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>{background.languages}</dd>
            </div>
          </dl>
        </Section>

        <Section id={sections.recommendations.id} title={sections.recommendations.title}>
          <div className="recommendation-grid">
            {recommendations.map((recommendation) => (
              <Testimonial key={recommendation.name} {...recommendation} className="recommendation-quote" />
            ))}
          </div>
        </Section>

        <Section id={sections.exploring.id} title={sections.exploring.title}>
          <div className="exploration-grid">
            <div className="approach-item">
              <h3>{engineeringPractice.title}</h3>
              {engineeringPractice.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              <Details items={engineeringPractice.evidence} />
            </div>
            <article className="radar-showcase">
              <div className="approach-item">
                <h3>Job Radar</h3>
                <p>A private, independently developed dashboard for discovering, deduplicating and tracking job opportunities. Deterministic analysis is implemented; AI-powered analysis is a future exploration.</p>
              </div>
              <figure className="radar-example">
                <figcaption>Example opportunities · synthetic data</figcaption>
                <ul role="list">
                  <li><span>Frontend Platform Engineer</span><small>Discovered</small></li>
                  <li><span>Senior React Engineer</span><small>Reviewed</small></li>
                </ul>
                <p>Illustrative records from the discovery and review workflow.</p>
              </figure>
            </article>
          </div>
        </Section>

        <section id={sections.contact.id} className="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <div className="container contact-body">
            <div className="section-heading">
              <h2 id="contact-title">{sections.contact.title}</h2>
              <p>{sections.contact.lead}</p>
              <p>{sections.contact.opportunities}</p>
              <p>{availability}</p>
            </div>
            <div className="contact-links">
              <a className="contact-email" href={mailto}>{email}</a>
              <a className="contact-linkedin" href={linkedIn}>LinkedIn</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
