"use client";

import { useEffect, useRef, type ReactNode } from "react";

type GSAP = typeof import("gsap").gsap;
const counterDuration = 1.25;
const revealEasing = "power4.out";

function initializeWorkMotion(container: HTMLDivElement, gsap: GSAP) {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (preference.matches || document.hidden ||
      typeof IntersectionObserver === "undefined") {
    return;
  }

  // Keep content already in view at its final state. In particular, a restored
  // scroll position or a deep link must never flash back to its initial state.
  const pending = new Set(
    Array.from(container.querySelectorAll<HTMLElement>("[data-work-motion]"))
      .filter((element) => element.getBoundingClientRect().top >= window.innerHeight),
  );
  if (pending.size === 0) return;

  const animations = new Map<HTMLElement, ReturnType<GSAP["context"]>>();
  let stopped = false;

  function writeCounter(element: HTMLElement, value: number) {
    element.textContent = `${element.dataset.countPrefix ?? ""}${value}${element.dataset.countSuffix ?? ""}`;
  }

  function stopIfIdle() {
    if (pending.size === 0 && animations.size === 0) {
      stopListening();
    }
  }

  function complete(element: HTMLElement) {
    pending.delete(element);
    observer.unobserve(element);
    element.removeAttribute("data-motion-pending");
    const context = animations.get(element);
    animations.delete(element);
    // Revert releases the owned tweens and restores the original inline styles.
    // The pending state is already removed, so the final layout remains visible.
    context?.revert();

    if (element.dataset.workMotion === "count") {
      writeCounter(element, Number(element.dataset.countValue));
    }

    stopIfIdle();
  }

  function stopListening() {
    if (stopped) return;
    stopped = true;
    observer.disconnect();
    preference.removeEventListener("change", onPreferenceChange);
    document.removeEventListener("visibilitychange", onVisibilityChange);
  }

  function finishAll() {
    for (const element of new Set([...pending, ...animations.keys()])) {
      complete(element);
    }
    stopListening();
  }

  function onPreferenceChange() {
    if (preference.matches) finishAll();
  }

  function onVisibilityChange() {
    if (document.hidden) finishAll();
  }

  function startAnimation(element: HTMLElement) {
    element.removeAttribute("data-motion-pending");
    const onComplete = () => complete(element);
    // Use a short-lived context for each visible group. This allows its
    // tweens and styles to be released even while other groups remain pending.
    const context = gsap.context(() => {
      if (element.dataset.workMotion === "count") {
        const counter = { value: 1 };
        let previous = 1;
        gsap.to(counter, {
          value: Number(element.dataset.countValue),
          duration: counterDuration,
          ease: (progress: number) => 1 - Math.pow(1 - progress, 2.1),
          onUpdate: () => {
            const value = Math.floor(counter.value);
            if (value !== previous) {
              writeCounter(element, value);
              previous = value;
            }
          },
          onComplete,
        });
      } else if (element.dataset.workMotion === "connector") {
        const timeline = gsap.timeline({ defaults: { ease: revealEasing }, onComplete });
        for (const line of element.querySelectorAll<HTMLElement>("[data-flow-line]")) {
          const axis = line.dataset.flowLine === "horizontal" ? "scaleX" : "scaleY";
          gsap.set(line, { [axis]: 0 });
          timeline.to(line, {
            [axis]: 1,
            duration: Number(line.dataset.flowDuration ?? 360) / 1000,
          }, Number(line.dataset.flowDelay ?? 0) / 1000);
        }
      } else {
        // Move only node content so the diagram bounds and arrow endpoints
        // stay fixed and text remains fully opaque throughout the entrance.
        const content = element.querySelector<HTMLElement>("[data-flow-content]");
        gsap.fromTo(content ?? element, { y: content ? 8 : 12 }, {
          y: 0,
          duration: content ? 0.4 : 0.72,
          delay: Number(element.dataset.motionDelay ?? 0) / 1000,
          ease: revealEasing,
          onComplete,
        });
      }
    }, container);
    animations.set(element, context);
  }

  const observer = new IntersectionObserver((entries) => {
    if (stopped) return;
    for (const entry of entries) {
      const element = entry.target as HTMLElement;
      if (!entry.isIntersecting) {
        if (animations.has(element)) complete(element);
        continue;
      }
      const isCounter = element.dataset.workMotion === "count";
      const threshold = isCounter ? 0.5 : 0.22;
      if (!pending.has(element) || entry.intersectionRatio < threshold) continue;

      pending.delete(element);
      startAnimation(element);
    }
  }, { threshold: [0, 0.22, 0.5], rootMargin: "0px 0px -7% 0px" });

  preference.addEventListener("change", onPreferenceChange);
  document.addEventListener("visibilitychange", onVisibilityChange);
  for (const element of pending) {
    if (element.dataset.workMotion === "count") {
      writeCounter(element, 1);
    } else {
      element.setAttribute("data-motion-pending", "");
    }
    observer.observe(element);
  }

  return finishAll;
}

export default function WorkMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frameId: number | null = null;
    let dispose: (() => void) | undefined;
    let cancelled = false;

    // Defer the GSAP chunk until after the first page render. If motion cannot
    // initialize, the server-rendered final values and diagram remain visible.
    function afterLoad() {
      frameId = requestAnimationFrame(() => {
        frameId = requestAnimationFrame(() => {
          frameId = null;
          if (cancelled || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          void import("gsap").then(({ gsap }) => {
            if (!cancelled && root.current) dispose = initializeWorkMotion(root.current, gsap);
          }).catch(() => {
            // GSAP is progressive enhancement; the final content is usable.
          });
        });
      });
    }

    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", afterLoad);
      if (frameId !== null) cancelAnimationFrame(frameId);
      dispose?.();
    };
  }, []);

  return <div className="project-list" ref={root}>{children}</div>;
}
