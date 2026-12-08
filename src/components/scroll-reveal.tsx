"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const scope = document.getElementById("portfolio-sections");
    if (!scope || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-revealed", "");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -7% 0px" },
    );

    for (const item of scope.querySelectorAll("[data-scroll-reveal]")) {
      observer.observe(item);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
