"use client";

import { useEffect } from "react";

export function ScrollReveal({ scopeId = "portfolio-sections" }: { scopeId?: string }) {
  useEffect(() => {
    const scope = document.getElementById(scopeId);
    if (!scope || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.removeAttribute("data-reveal-pending");
          target.setAttribute("data-revealed", "");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -32px 0px" },
    );

    const items = scope.querySelectorAll("[data-scroll-reveal]");
    for (const item of items) {
      if (item.getAttribute("data-scroll-reveal") === "card") {
        const { top, bottom } = item.getBoundingClientRect();
        if (top < window.innerHeight && bottom > 0) continue;
        if (top >= window.innerHeight) item.setAttribute("data-reveal-pending", "");
      }
      observer.observe(item);
    }
    return () => {
      observer.disconnect();
      items.forEach((item) => item.removeAttribute("data-reveal-pending"));
    };
  }, [scopeId]);

  return null;
}
