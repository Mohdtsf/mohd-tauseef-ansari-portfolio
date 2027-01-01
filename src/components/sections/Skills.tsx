"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Skills() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.from(q(".sk-card"), {
        y: 26,
        opacity: 0,
        filter: "blur(5px)",
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,filter",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="skills"
      ref={ref}
      className="py-24 sm:py-32 px-6 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-medium text-[#7c8cff] mb-3">Skills</p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] text-white">
            Core stack
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map((group) => (
            <div key={group.title} className="sk-card glass-card rounded-3xl p-7">
              <h3 className="text-base font-semibold text-white mb-5">
                {group.title}
              </h3>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
