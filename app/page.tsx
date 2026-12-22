import type { ReactNode } from "react";
import {
  availability,
  background,
  approach,
  email,
  featuredRecommendation,
  identity,
  intro,
  linkedIn,
  roles,
  sections,
} from "./profile";
import { Details, Testimonial } from "./profile-components";
import SelectedWork from "./selected-work";
import SiteHeader from "./site-header";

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
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section id="top" className="hero" aria-labelledby="intro-title" tabIndex={-1}>
          <div className="container">
            <div className="hero-content">
              <div className="hero-title">
                <p className="intro-line"><strong>Hi, I’m Igor.</strong> {intro.role} based in Bucharest.</p>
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
            </div>
          </div>
        </section>

        <Section id={sections.approach.id} title={sections.approach.title}>
          <div className="approach-grid">
            {approach.map(({ title, description }) => (
              <div className="approach-item" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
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
        </Section>

        <Section id={sections.experience.id} title={sections.experience.title}>
          <ol className="roles" role="list">
            {roles.map(({ id, title, period, company, summary, highlight, details }) => (
              <li className="role" id={id} key={period} tabIndex={id ? -1 : undefined}>
                <p className="role-period">{period}</p>
                <div className="role-description">
                  <div>
                    <h3>{title}</h3>
                    <p className="role-company">{company}</p>
                  </div>
                  {highlight && <p className="role-highlight">{highlight}</p>}
                  <p>{summary}</p>
                  {details && <Details items={details} />}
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
          <Testimonial {...featuredRecommendation} className="featured-quote" />
        </Section>

        <Section id={sections.exploring.id} title={sections.exploring.title}>
          <div className="approach-grid exploration-grid">
            <div className="approach-item">
              <h3>AI-assisted engineering</h3>
              <p>Exploring agent workflows and practical ways to integrate coding agents into development.</p>
            </div>
            <div className="approach-item">
              <h3>Job Radar</h3>
              <p>Building a personal project for job discovery, deduplication and analysis of opportunities.</p>
            </div>
          </div>
        </Section>

        <section id={sections.contact.id} className="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <div className="container contact-body">
            <div className="section-heading">
              <h2 id="contact-title">{sections.contact.title}</h2>
              <p>{availability}</p>
              <p>{sections.contact.lead}</p>
            </div>
            <div className="contact-links">
              <a className="contact-email" href={mailto}>{email}</a>
              <a className="contact-linkedin" href={linkedIn}>LinkedIn</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-bar">
          <p>© 2026 {identity.name}, Bucharest · ILarkin S.R.L.</p>
        </div>
      </footer>
    </>
  );
}
