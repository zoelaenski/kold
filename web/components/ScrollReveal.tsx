"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target as HTMLElement;
          const sibs = el.parentElement
            ? Array.from(el.parentElement.children).filter((c) => c.classList.contains("sc"))
            : [];
          el.style.transitionDelay = Math.max(0, sibs.indexOf(el)) * 120 + "ms";
          el.classList.add("vis");
          io.unobserve(el);
          setTimeout(() => {
            el.style.transitionDelay = "";
          }, 1200);
        });
      },
      { threshold: 0.15 }
    );
    const watch = () => {
      document.querySelectorAll(".sc:not(.vis)").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    document.documentElement.classList.add("reveal-on");
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      document.documentElement.classList.remove("reveal-on");
    };
  }, []);
  return null;
}
