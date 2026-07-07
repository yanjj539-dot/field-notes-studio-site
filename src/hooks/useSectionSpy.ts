import { useEffect, useState } from "react";

export function useSectionSpy() {
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section][id]"));

    if (sections.length === 0) {
      return undefined;
    }

    const visibility = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        const best = sections
          .map((section) => ({
            id: section.id,
            ratio: visibility.get(section.id) || 0,
            top: Math.abs(section.getBoundingClientRect().top),
          }))
          .sort((a, b) => b.ratio - a.ratio || a.top - b.top)[0];

        if (best?.id) {
          setActiveId(best.id);
        }
      },
      {
        rootMargin: "-18% 0px -58% 0px",
        threshold: [0.02, 0.16, 0.34, 0.52, 0.7],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return activeId;
}
