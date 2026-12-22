"use client";

import { useEffect, useRef, useState } from "react";
import { identity, sections } from "./profile";

const { contact, ...contentSections } = sections;
const navigation = Object.values(contentSections);

function toggleTheme() {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  const theme = (root.dataset.theme ?? systemTheme) === "dark" ? "light" : "dark";
  root.dataset.theme = theme;

  try {
    localStorage.setItem("ilarkin-theme", theme);
  } catch {
    // The theme can still change for this visit.
  }
}

export default function SiteHeader() {
  const header = useRef<HTMLElement>(null);
  const mobileLinks = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const headerElement = header.current;
    if (!headerElement) return;

    const targets = Object.values(sections)
      .map(({ id }) => document.getElementById(id))
      .filter((target) => target !== null);

    const updateNavigation = () => {
      const { scrollY, innerHeight } = window;
      const bottom = document.documentElement.scrollHeight;
      const anchorLine = headerElement.offsetHeight + 24;
      const current = targets.findLast(
        (target) => target.getBoundingClientRect().top <= anchorLine,
      );
      const atEnd = scrollY > 0 && scrollY + innerHeight >= bottom - 2;

      setScrolled(scrollY > 0);
      setActive(atEnd ? contact.id : (current?.id ?? "top"));
    };

    const headerSize = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--header-height", `${headerElement.offsetHeight}px`);
      updateNavigation();
    });
    headerSize.observe(headerElement);
    window.addEventListener("scroll", updateNavigation, { passive: true });
    window.addEventListener("resize", updateNavigation);
    updateNavigation();

    return () => {
      headerSize.disconnect();
      document.documentElement.style.removeProperty("--header-height");
      window.removeEventListener("scroll", updateNavigation);
      window.removeEventListener("resize", updateNavigation);
    };
  }, []);

  useEffect(() => {
    const links = mobileLinks.current;
    const currentLink = links?.querySelector("a[aria-current]");
    if (!links || !currentLink || links.contains(document.activeElement)) return;

    const viewport = links.getBoundingClientRect();
    const item = currentLink.getBoundingClientRect();
    if (item.left < viewport.left + 5) {
      links.scrollLeft += item.left - viewport.left - 5;
    } else if (item.right > viewport.right - 5) {
      links.scrollLeft += item.right - viewport.right + 5;
    }
  }, [active]);

  // Each layout exposes one link row in the same order as its visible controls.
  const sectionLinks = navigation.map(({ id, label }) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
      {label}
    </a>
  ));

  return (
    <header className="site-header" data-scrolled={scrolled} ref={header}>
      <nav className="container header-bar" aria-label="Portfolio sections">
        <a className="wordmark" href="#top" aria-label={`${identity.name}, introduction`}>
          {identity.name}
        </a>
        <div className="section-links section-links-desktop">{sectionLinks}</div>
        <div className="header-actions">
          <a
            className="button button-outline"
            href={`#${contact.id}`}
            aria-current={active === contact.id ? "location" : undefined}
          >
            {contact.label}
          </a>
          <button className="theme-toggle" type="button" onClick={toggleTheme}>
            <span className="dark-action">
              <span className="sr-only">Switch to dark theme</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.8 14.2A9 9 0 0 1 9.8 3.2a9 9 0 1 0 11 11Z" />
              </svg>
            </span>
            <span className="light-action">
              <span className="sr-only">Switch to light theme</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42" />
              </svg>
            </span>
          </button>
        </div>
        <div className="section-links section-links-mobile" ref={mobileLinks}>{sectionLinks}</div>
      </nav>
    </header>
  );
}
