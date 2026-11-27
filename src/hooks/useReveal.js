import { useEffect } from "react";
export function useReveal(rootRef, route) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
    );
    const targets = root.querySelectorAll(
      ".reveal,.program-card,#our-world > .wrap > div,.stat-block,.activity-card",
    );
    targets.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty("--delay", `${(index % 3) * 65}ms`);
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [rootRef, route]);
}
