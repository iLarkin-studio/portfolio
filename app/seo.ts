import type { Metadata } from "next";
import { identity, intro, linkedIn } from "./profile";
import { getPublicOrigin } from "./site-origin";
import { workCases } from "./work-cases";

export const origin = getPublicOrigin();
export const siteTitle = `${identity.name} | ${intro.role}`;
export const privacyTitle = "Privacy & cookie preferences";
export const privacyDescription = "How this portfolio uses browser storage, handles visits and contact, and lets you clear your theme preference.";

export function publicUrl(path: string) {
  return origin ? new URL(path, origin).href : path;
}

export const publicPages = [
  { path: "/", title: siteTitle, description: intro.summary },
  ...workCases.map((project) => ({
    path: `/work/${project.slug}`,
    title: `${project.title} | ${identity.name}`,
    description: project.summary,
  })),
  { path: "/privacy", title: `${privacyTitle} | ${identity.name}`, description: privacyDescription },
];

export function pageMetadata(path: string): Metadata {
  const page = publicPages.find((item) => item.path === path);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    ...(origin ? { alternates: { canonical: publicUrl(path) } } : {}),
    robots: origin ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "website",
      title: page.title,
      description: page.description,
      siteName: identity.name,
      locale: "en_US",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${identity.name} — ${intro.role}` }],
      ...(origin ? { url: publicUrl(path) } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [{ url: "/twitter-image", alt: `${identity.name} — ${intro.role}` }],
    },
  };
}

const person = {
  "@type": "Person",
  "@id": publicUrl("/#person"),
  name: identity.name,
  jobTitle: intro.role,
  description: intro.summary,
  url: publicUrl("/"),
  sameAs: [linkedIn],
};
const website = {
  "@type": "WebSite",
  "@id": publicUrl("/#website"),
  name: siteTitle,
  url: publicUrl("/"),
  inLanguage: "en",
  publisher: { "@id": person["@id"] },
};

export function pageSchema(path: string) {
  const page = publicPages.find((item) => item.path === path);
  if (!page) throw new Error("Unknown portfolio route");
  const url = publicUrl(path);
  const project = workCases.find((item) => path === `/work/${item.slug}`);
  const webPage = {
    "@type": path === "/" ? "ProfilePage" : "WebPage",
    "@id": publicUrl(`${path}#webpage`),
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en",
    isPartOf: { "@id": website["@id"] },
    ...(path === "/" ? { mainEntity: { "@id": person["@id"] } } : {}),
    ...(project ? { mainEntity: { "@id": publicUrl(`${path}#article`) }, breadcrumb: { "@id": publicUrl(`${path}#breadcrumbs`) } } : {}),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      person, website, webPage,
      ...(project ? [{
        "@type": "Article",
        "@id": publicUrl(`${path}#article`),
        headline: project.title,
        description: project.summary,
        author: { "@id": person["@id"] },
        mainEntityOfPage: { "@id": webPage["@id"] },
        inLanguage: "en",
        ...(project.image ? { image: publicUrl(project.image.src) } : {}),
      }, {
        "@type": "BreadcrumbList",
        "@id": publicUrl(`${path}#breadcrumbs`),
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Selected work", item: publicUrl("/#work") },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      }] : []),
    ],
  };
}
