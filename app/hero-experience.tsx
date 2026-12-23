"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import HeroWave from "./hero-wave";

const focusItems = [
  { label: "Product growth", title: "From architecture to launch", description: "Led the bilingual Atheel KAFD launch, integrated direct booking and enabled independent brand builds." },
  { label: "Modernization", title: "Evolving established products", description: "Led the phased migration of four modules and an embedded store while feature delivery continued." },
  { label: "Leadership", title: "Developing engineering teams", description: "Grew a frontend team from 3 to 12 engineers across three feature teams." },
];

export default function HeroExperience({ children }: { children: ReactNode }) {
  const slider = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(preference.matches);
    sync();
    setReady(true);
    preference.addEventListener("change", sync);
    let intersecting = false;
    const updateVisibility = () => setVisible(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      updateVisibility();
    });
    if (slider.current) observer.observe(slider.current);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!ready || reduced || paused || hovered || focused || !visible) return;
    const interval = window.setInterval(() => setSelected(value => (value + 1) % focusItems.length), 5000);
    return () => window.clearInterval(interval);
  }, [ready, reduced, paused, hovered, focused, visible, selected]);

  return (
    <>
      <HeroWave animated={ready && !reduced && !paused} />
      <div className="container">
        <div className="hero-content">
          {children}
          <div
            className="hero-focus"
            ref={slider}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
            }}
          >
            <div className="hero-focus-controls">
              <div className="hero-focus-options" role="group" aria-label="Professional focus">
                {focusItems.map((item, index) => (
                  <button type="button" key={item.label} disabled={!ready} aria-pressed={selected === index} onClick={() => setSelected(index)}>
                    {item.label}
                  </button>
                ))}
              </div>
              <button
                className="hero-motion-control"
                type="button"
                disabled={!ready || reduced}
                aria-label={reduced ? "Static — reduced motion enabled" : paused ? "Resume automatic focus and wave" : "Pause automatic focus and wave"}
                onClick={() => setPaused(value => !value)}
              >
                {reduced ? "Static" : paused ? "Resume" : "Pause"}
              </button>
            </div>
            <div className="hero-focus-copy" aria-live={focused || paused || reduced ? "polite" : "off"}>
              {focusItems.map((item, index) => (
                <div key={item.label} className={selected === index ? "is-current" : ""} aria-hidden={selected !== index}>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
