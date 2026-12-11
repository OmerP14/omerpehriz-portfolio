"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Quiet entrance motion: hero text and device rise in, sections reveal as they enter,
 * and the hero background drifts slower than the page. Only runs when the visitor allows motion.
 */
export function ScrollReveal() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero-text] > *", { y: 24, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.08 });
      gsap.from("[data-hero-device]", { y: 70, opacity: 0, duration: 1.5, ease: "expo.out", delay: 0.25 });

      const bg = document.querySelector<HTMLElement>("[data-hero-bg]");
      if (bg) {
        gsap.to(bg, {
          yPercent: 16,
          scale: 1.06,
          ease: "none",
          scrollTrigger: { trigger: bg.parentElement, start: "top top", end: "bottom top", scrub: true },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 48,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    });
    return () => mm.revert();
  });
  return null;
}
