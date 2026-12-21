import type { ReactNode } from "react";
import {
  availability,
  background,
  capabilities,
  email,
  featuredRecommendation,
  identity,
  intro,
  linkedIn,
  projects,
  roles,
  sections,
} from "./profile";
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

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="chips" role="list">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function Details({ items }: { items: string[] }) {
  return (
    <ul className="details" role="list">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function Testimonial({
  name,
  attribution,
  text,
  sourceUrl,
  className,
}: {
  name: string;
  attribution: string;
  text: string;
  sourceUrl?: string;
  className: string;
}) {
  return (
    <figure className={`testimonial ${className}`}>
      <blockquote cite={sourceUrl}>
        <p>{text}</p>
      </blockquote>
      <figcaption className="attribution">
        <strong>{name}</strong>
        <span>{attribution}</span>
        {sourceUrl && <a className="accent-link" href={sourceUrl}>Read the recommendation on LinkedIn</a>}
      </figcaption>
    </figure>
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
              <div>
                <p className="eyebrow">{intro.role}</p>
                <h1 id="intro-title">{intro.headline}</h1>
                <p className="hero-lead">{intro.summary}</p>
              </div>
              <div className="hero-actions">
                <a className="button button-primary" href={mailto}>{intro.emailLabel}</a>
                <a className="button button-outline" href={`#${sections.work.id}`}>{intro.workLabel}</a>
              </div>
              <p className="availability">{availability}</p>
            </div>
          </div>
        </section>

        <Section
          id={sections.work.id}
          title={sections.work.title}
          lead={sections.work.lead}
        >
          <div className="project-list">
            {projects.map(({ title, context, role, website, summary, details, stack, quote }) => (
              <article className="project" key={title}>
                <div className="project-lead">
                  <h3>{title}</h3>
                  <p className="project-context">{context}</p>
                  <p className="project-role">{role}</p>
                  {website && <a className="accent-link" href={website.href}>{website.label}</a>}
                </div>
                <div className="project-details">
                  <p>{summary}</p>
                  <Details items={details} />
                  <Chips items={stack} />
                </div>
                {quote && <Testimonial {...quote} className="project-quote" />}
              </article>
            ))}
          </div>
        </Section>

        <Section id={sections.experience.id} title={sections.experience.title}>
          <ol className="roles" role="list">
            {roles.map(({ title, period, company, summary, details }) => (
              <li className="role" key={period}>
                <p className="role-period">{period}</p>
                <div className="role-description">
                  <div>
                    <h3>{title}</h3>
                    <p className="role-company">{company}</p>
                  </div>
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

        <Section id={sections.capabilities.id} title={sections.capabilities.title}>
          <div className="capability-grid">
            {capabilities.map(({ title, proof, stack }) => (
              <div className="capability" key={title}>
                <h3>{title}</h3>
                <p>{proof}</p>
                <Chips items={stack} />
              </div>
            ))}
          </div>
        </Section>

        <section id={sections.contact.id} className="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <div className="container contact-body">
            <div className="section-heading">
              <h2 id="contact-title">{sections.contact.title}</h2>
              <p>{availability}</p>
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
