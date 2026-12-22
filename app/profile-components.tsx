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
        {sourceUrl && (
          <a className="accent-link" href={sourceUrl} aria-label={`View Igor’s LinkedIn profile — source for ${name}’s recommendation`}>
            View Igor’s LinkedIn profile
          </a>
        )}
      </figcaption>
    </figure>
  );
}
