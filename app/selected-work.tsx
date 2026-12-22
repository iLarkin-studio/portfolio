import Image from "next/image";
import { projects, type Metric, type ProjectInfo } from "./profile";
import { Chips, Details, Testimonial } from "./profile-components";
import WorkMotion from "./work-motion";

function ProjectHeading({ project }: { project: ProjectInfo }) {
  return (
    <div className="project-lead">
      <h3 id={`${project.id}-title`}>{project.title}</h3>
      <p className="project-context">{project.context}</p>
      <p className="project-role">{project.role}</p>
    </div>
  );
}

function ProjectLink({ website }: { website: NonNullable<ProjectInfo["website"]> }) {
  return <a className="accent-link project-website" href={website.href}>{website.label}</a>;
}

function Metrics({ items }: { items: Metric[] }) {
  return (
    <dl className="project-metrics">
      {items.map(({ value, label, prefix = "", suffix = "" }) => {
        const display = `${prefix}${value}${suffix}`;
        return (
          <div className="project-metric" key={label}>
            <dt>{label}</dt>
            <dd className="metric-value">
              <span className="sr-only">{display}</span>
              <span className="metric-reserve" aria-hidden="true">{display}</span>
              <span className="metric-ticker" aria-hidden="true" data-work-motion="count" data-count-value={value} data-count-prefix={prefix} data-count-suffix={suffix}>
                {display}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function FlowNode({
  node,
  className,
  delay,
}: {
  node: { label: string; title: string; description: string[] };
  className: string;
  delay: number;
}) {
  return (
    <div className={`flow-node ${className}`} data-work-motion="reveal" data-motion-delay={delay}>
      <div className="flow-node-content" data-flow-content>
        <span className="diagram-label">{node.label}</span>
        <strong>{node.title}</strong>
        <p className="node-meta">
          {node.description.map((line) => <span key={line}>{line}</span>)}
        </p>
      </div>
    </div>
  );
}

function Architecture() {
  const { title, subtitle, shared, branches, caption } = projects.atheel.architecture;
  return (
    <figure className="architecture" aria-labelledby="architecture-title">
      <div className="architecture-heading">
        <h4 id="architecture-title">{title}</h4>
        <p className="diagram-label">{subtitle}</p>
      </div>
      <div className="flow-map">
        <div className="flow-node flow-source" data-work-motion="reveal">
          <div className="source-heading" data-flow-content>
            <span className="diagram-label">{shared.label}</span>
            <strong>{shared.title}</strong>
            <span className="node-meta">{shared.description}</span>
          </div>
          <Metrics items={shared.metrics} />
        </div>
        <div className="branch-connector" aria-hidden="true" data-work-motion="connector">
          <span className="branch-stem" data-flow-line="vertical" data-flow-duration="220" />
          <span className="branch-arm branch-arm-live" data-flow-line="horizontal" data-flow-delay="160" data-flow-duration="240" />
          <span className="branch-arm branch-arm-repeat" data-flow-line="horizontal" data-flow-delay="160" data-flow-duration="240" />
          <span className="branch-drop branch-drop-live" data-flow-line="vertical" data-flow-delay="340" data-flow-duration="220" />
          <span className="branch-drop branch-drop-repeat" data-flow-line="vertical" data-flow-delay="340" data-flow-duration="220" />
        </div>
        <div className="flow-branches">
          {branches.map(({ id, pipeline, output }) => (
            <div className={`flow-column flow-${id}`} key={id}>
              <FlowNode node={pipeline} className="pipeline-node" delay={300} />
              <div className="flow-edge" aria-hidden="true" data-work-motion="connector">
                <span data-flow-line="vertical" data-flow-delay="580" data-flow-duration="300" />
              </div>
              <FlowNode node={output} className="output-node" delay={880} />
            </div>
          ))}
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function DeliveryScope() {
  const { delivery, website } = projects.atheel;
  return (
    <div className="delivery-scope" data-work-motion="reveal">
      <p className="diagram-label">{delivery.label}</p>
      <h4>{delivery.title}</h4>
      <figure className="language-evidence">
        <div className="language-visual">
          {delivery.layouts.map(({ language, direction, src, alt }) => (
            <div key={language}>
              <span>{language} · {direction}</span>
              <Image
                src={src}
                alt={alt}
                width={1425}
                height={700}
                sizes="(max-width: 760px) calc(100vw - 74px), (max-width: 1296px) calc(45vw - 34px), 565px"
              />
            </div>
          ))}
        </div>
        <figcaption>{delivery.caption}</figcaption>
      </figure>
      <div className="booking-evidence">
        <div>
          <h4>{delivery.bookingTitle}</h4>
          <p>{delivery.bookingDescription}</p>
        </div>
        <ProjectLink website={website} />
      </div>
    </div>
  );
}

function ProjectExhibit({ image }: {
  image: { src: string; width: number; height: number; alt: string; caption: string; source?: string };
}) {
  return (
    <figure className="project-exhibit">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(max-width: 960px) 90vw, (max-width: 1296px) 45vw, 608px"
      />
      <figcaption>
        {image.source ? <a className="accent-link" href={image.source}>{image.caption}</a> : image.caption}
      </figcaption>
    </figure>
  );
}

function AcceleratorWorkflow() {
  const { title, steps } = projects.accelerator.workflow;
  return (
    <figure className="type-evidence" data-work-motion="reveal">
      <figcaption>{title}</figcaption>
      <ol className="type-track" role="list">
        {steps.map(({ title, description }) => (
          <li key={title}>
            <span className="type-mark" aria-hidden="true" />
            <strong>{title}</strong>
            <span className="type-description">{description}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export default function SelectedWork() {
  const { atheel, kerzner, accelerator } = projects;
  return (
    <WorkMotion>
      <article className="project flagship" id={atheel.id} aria-labelledby={`${atheel.id}-title`} tabIndex={-1}>
        <header className="flagship-heading">
          <ProjectHeading project={atheel} />
          <p className="project-summary">{atheel.summary}</p>
        </header>
        <div className="flagship-evidence">
          <DeliveryScope />
          <Architecture />
        </div>
        <div className="project-ownership">
          <h4>My contributions</h4>
          <div className="project-contributions">
            {atheel.contributions.map(({ title, description }) => (
              <div key={title}>
                <h5>{title}</h5>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="project-footer"><Chips items={atheel.stack} /></div>
      </article>
      <div className="paired-projects">
        <article className="project paired-project" id={kerzner.id} aria-labelledby={`${kerzner.id}-title`} tabIndex={-1}>
          <ProjectHeading project={kerzner} />
          <p className="project-summary">{kerzner.summary}</p>
          <div className="project-proof" data-work-motion="reveal"><Metrics items={kerzner.metrics} /></div>
          <ProjectExhibit image={kerzner.image} />
          <Details items={kerzner.details} />
          <Chips items={kerzner.stack} />
          <Testimonial {...kerzner.quote} className="project-quote" />
        </article>
        <article className="project paired-project" id={accelerator.id} aria-labelledby={`${accelerator.id}-title`} tabIndex={-1}>
          <ProjectHeading project={accelerator} />
          <p className="project-summary">{accelerator.summary}</p>
          <div className="project-proof" data-work-motion="reveal"><Metrics items={accelerator.metrics} /></div>
          <ProjectExhibit image={accelerator.image} />
          <AcceleratorWorkflow />
          <Details items={accelerator.details} />
          <Chips items={accelerator.stack} />
          <ProjectLink website={accelerator.website} />
        </article>
      </div>
    </WorkMotion>
  );
}
