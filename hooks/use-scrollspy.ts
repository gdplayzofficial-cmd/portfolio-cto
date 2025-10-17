"use client";

import { useEffect, useState } from "react";

const DEFAULT_OPTIONS: IntersectionObserverInit = {
  root: null,
  rootMargin: "-40% 0px -40% 0px",
  threshold: [0.25, 0.6, 0.9],
};

export const useScrollSpy = (
  ids: string[],
  options: IntersectionObserverInit = DEFAULT_OPTIONS,
) => {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const observer = new IntersectionObserver((entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => (a.boundingClientRect.top > b.boundingClientRect.top ? 1 : -1));

      if (visibleSections.length > 0) {
        const firstVisible = visibleSections[0];
        if (firstVisible.target.id) {
          setActiveId(firstVisible.target.id);
        }
      }
    }, options);

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [ids, options]);

  return activeId;
};
