"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { FREELANCE_PROJECTS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Freelancing() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.fromTo(
        q(".fl-card"),
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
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
    <section
      id="freelancing"
      ref={ref}
      className="bg-[#f5f5f2] text-[#0b0b0d] py-20 sm:py-28 px-5 sm:px-8 border-t border-black/[0.06]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#5c5c66] block mb-3">
              (Client Work)
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em]">
              Selected{" "}
              <span className="font-serif-italic font-normal text-[1.12em]">
                Client Websites
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#5c5c66] max-w-xs">
            {FREELANCE_PROJECTS.length} live builds shipped across India, Thailand, and the United Kingdom.
          </p>
        </div>

        {/* Featured latest build (horizontal) + balanced 3x2 grid (zero orphans) */}
        {(() => {
          const hasOdd = FREELANCE_PROJECTS.length % 3 === 1;
          const featured = hasOdd ? FREELANCE_PROJECTS[0] : null;
          const gridItems = hasOdd ? FREELANCE_PROJECTS.slice(1) : FREELANCE_PROJECTS;

          return (
            <div className="space-y-6">
              {featured && (
                <a
                  href={featured.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="fl-card group rounded-3xl bg-white border border-black/[0.08] p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.08)] transition-all duration-300"
                >
                  <div className="lg:col-span-7 aspect-[16/10] rounded-2xl overflow-hidden bg-[#ecece8]">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                  <div className="lg:col-span-5 px-2 lg:pr-4 flex flex-col gap-4">
                    <span className="inline-block w-fit text-[11px] font-mono uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-[#d4f84a] text-[#0b0b0d] font-semibold">
                      Latest · {featured.category}
                    </span>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                        {featured.title}
                      </h3>
                      <p className="text-xs text-[#5c5c66] mt-1">
                        {featured.location}
                      </p>
                    </div>
                    <p className="text-sm sm:text-base text-[#5c5c66] leading-relaxed">
                      {featured.shortDesc}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {featured.techStack.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-2.5 py-1 rounded-full bg-[#f5f5f2] border border-black/[0.06] font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="pt-1">
                      <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0b0b0d] text-white text-xs font-semibold group-hover:bg-[#d4f84a] group-hover:text-[#0b0b0d] transition-colors">
                        Visit Live Site <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </a>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {gridItems.map((proj) => (
                  <a
                    key={proj.id}
                    href={proj.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="fl-card group rounded-3xl bg-white border border-black/[0.08] p-3.5 flex flex-col hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.08)] transition-all duration-300"
                  >
                    <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#ecece8] mb-4">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>

                    <div className="px-2 pb-2 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold tracking-tight">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-[#5c5c66] mt-0.5">
                          {proj.category} · {proj.location}
                        </p>
                      </div>
                      <span className="w-8 h-8 rounded-full bg-[#f5f5f2] border border-black/10 flex items-center justify-center shrink-0 group-hover:bg-[#d4f84a] group-hover:border-[#d4f84a] transition-colors">
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
}
