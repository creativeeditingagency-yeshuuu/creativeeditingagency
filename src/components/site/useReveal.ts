import { useEffect } from "react";

/**
 * Adds .is-visible once to every .reveal / .reveal-img element as it enters the viewport.
 * .reveal-img is clipped while hidden, so its parent is observed instead.
 */
export function useReveal() {
  useEffect(() => {
    const targets = new Map<Element, HTMLElement>();
    document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => targets.set(el, el));
    document.querySelectorAll<HTMLElement>(".reveal-img").forEach((el) => targets.set(el.parentElement ?? el, el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          targets.get(e.target)?.classList.add("is-visible");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    targets.forEach((_, observed) => io.observe(observed));
    return () => io.disconnect();
  }, []);
}
