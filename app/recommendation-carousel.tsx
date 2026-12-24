"use client";

import Link from "next/link";
import { Children, type ReactNode, useCallback, useEffect, useRef, useState } from "react";

export default function RecommendationCarousel({ children }: { children: ReactNode }) {
  const count = Children.count(children);
  const railRef = useRef<HTMLUListElement>(null);
  const [range, setRange] = useState({ start: 0, visible: 2 });
  const [ready, setReady] = useState(false);

  const measure = useCallback(() => {
    const rail = railRef.current;
    const first = rail?.children.item(0) as HTMLElement | null;
    const second = rail?.children.item(1) as HTMLElement | null;
    if (!rail || !first || !second) return;
    const step = second.offsetLeft - first.offsetLeft;
    if (step <= 0) return;
    const visible = Math.max(1, Math.round((rail.clientWidth + step - first.offsetWidth) / step));
    const start = Math.min(count - visible, Math.max(0, Math.round(rail.scrollLeft / step)));
    setRange(previous => previous.start === start && previous.visible === visible ? previous : { start, visible });
  }, [count]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    measure();
    setReady(true);
    return () => observer.disconnect();
  }, [measure]);

  const atStart = !ready || range.start === 0;
  const atEnd = !ready || range.start + range.visible >= count;

  function move(direction: -1 | 1) {
    if (direction === -1 ? atStart : atEnd) return;
    const rail = railRef.current;
    const first = rail?.children.item(0) as HTMLElement | null;
    const second = rail?.children.item(1) as HTMLElement | null;
    if (!rail || !first || !second) return;
    const step = second.offsetLeft - first.offsetLeft;
    const next = Math.max(0, Math.min(count - range.visible, range.start + direction * range.visible));
    rail.scrollTo({ left: next * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <div className="recommendation-carousel">
      <ul className="recommendation-rail" ref={railRef} onScroll={measure} aria-label="Received recommendations" tabIndex={0} role="list" id="recommendation-slides">
        {children}
      </ul>
      <div className="recommendation-controls">
        <div className="recommendation-pagination">
          <button type="button" className="button button-outline" aria-label="Previous recommendations" aria-controls="recommendation-slides" disabled={!ready} aria-disabled={atStart} onClick={() => move(-1)}>‹</button>
          <p aria-live="polite" className="recommendation-position">{ready ? `${range.start + 1}${range.visible > 1 ? `–${Math.min(range.start + range.visible, count)}` : ""} of ${count}` : `${count} recommendations`}</p>
          <button type="button" className="button button-outline" aria-label="Next recommendations" aria-controls="recommendation-slides" disabled={!ready} aria-disabled={atEnd} onClick={() => move(1)}>›</button>
        </div>
        <Link className="case-link" href="/recommendations" prefetch={false}>Read all recommendations <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  );
}
