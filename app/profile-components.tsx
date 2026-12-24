export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="chips" role="list">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function Details({ items }: { items: string[] }) {
  return (
    <ul className="details" role="list">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function Testimonial({
  name,
  attribution,
  text,
  date,
  sourceUrl,
  className,
}: {
  name: string;
  attribution: string;
  text: string | string[];
  date?: string;
  sourceUrl?: string;
  className: string;
}) {
  return (
    <figure className={`testimonial ${className ?? ""}`}>
      <blockquote cite={sourceUrl}>
        {(Array.isArray(text) ? text : [text]).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </blockquote>
      <figcaption className="attribution">
        <strong>{name}</strong>
        <span>{attribution}</span>
        {date && <span>{date}</span>}
        {sourceUrl && (
          <a className="accent-link" href={sourceUrl} aria-label={`View on LinkedIn — ${name}’s recommendation`}>
            View on LinkedIn
          </a>
        )}
      </figcaption>
    </figure>
  );
}
