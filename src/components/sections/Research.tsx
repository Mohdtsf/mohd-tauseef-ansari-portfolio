"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Award } from "lucide-react";
import { RESEARCH_PUBLICATION } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Research() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.fromTo(
        q(".cb-card"),
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,transform",
          immediateRender: false,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <section id="research" ref={ref} className="px-3 sm:px-6 py-8 bg-[#f5f5f2]">
      {/* Focused Cobalt-Blue Showcase Panel (Portfon Ref 7 inspiration!) */}
      <div className="mx-auto max-w-[1440px] rounded-[2.25rem] sm:rounded-[3rem] cobalt-panel text-white px-5 sm:px-10 lg:px-14 py-16 sm:py-22">
        <div className="mx-auto max-w-6xl">
          <div className="cb-card grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur text-xs font-semibold uppercase tracking-wider text-[#d4f84a]">
                <Award size={13} />
                {RESEARCH_PUBLICATION.badge} · JISEM
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.1]">
                {RESEARCH_PUBLICATION.title}
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
                {RESEARCH_PUBLICATION.summary}
              </p>
              <div className="pt-2">
                <a
                  href={RESEARCH_PUBLICATION.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0b0b0d] text-sm font-bold hover:bg-[#d4f84a] transition-colors"
                >
                  Read Full Paper <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
              {RESEARCH_PUBLICATION.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-3xl bg-white/12 backdrop-blur-xl border border-white/20 p-6 sm:p-7"
                >
                  <p className="text-3xl sm:text-4xl font-extrabold text-[#d4f84a] tracking-tight">
                    {m.value}
                  </p>
                  <p className="text-xs sm:text-sm text-white/85 mt-1.5 font-medium">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
