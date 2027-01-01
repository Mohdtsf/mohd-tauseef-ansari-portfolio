"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    const rafHandler = (time: number) => lenis?.raf(time * 1000);

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(rafHandler);
      gsap.ticker.lagSmoothing(0);
    }

    const handleAnchor = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href) as HTMLElement | null;
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -64, duration: 1.05 });
      else target.scrollIntoView({ behavior: "smooth" });
    };
    document.addEventListener("click", handleAnchor);

    const tween = progressRef.current
      ? gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        })
      : null;

    return () => {
      document.removeEventListener("click", handleAnchor);
      tween?.kill();
      if (lenis) {
        gsap.ticker.remove(rafHandler);
        lenis.destroy();
      }
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-[90] h-[3px] pointer-events-none"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-[#d4f84a]"
        />
      </div>
      {children}
    </>
  );
}
