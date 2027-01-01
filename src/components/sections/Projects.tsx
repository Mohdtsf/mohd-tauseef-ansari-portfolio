"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { PROJECTS, SITE_CONFIG, type ProjectItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const featured = PROJECTS.slice(0, 2);
  const secondary = PROJECTS.slice(2);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.fromTo(
        q(".proj-card"),
        { y: 28, opacity: 0 },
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
    <section id="projects" ref={ref} className="px-3 sm:px-6 py-8 bg-[#f5f5f2]">
      {/* Monumental Rounded Dark Band — EXACT Baskara Ref 5 centerpiece! */}
      <div className="mx-auto max-w-[1440px] rounded-[2.25rem] sm:rounded-[3rem] bg-[#0b0b0d] text-white px-5 sm:px-10 lg:px-14 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4f84a] mb-3 block">
                (Selected Work)
              </span>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.045em] leading-[0.98]">
                My Best{" "}
                <span className="font-serif-italic font-normal text-[#d4f84a] text-[1.08em]">
                  Projects
                </span>
              </h2>
            </div>

            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-sm text-white hover:bg-[#d4f84a] hover:text-[#0b0b0d] hover:border-[#d4f84a] transition-all self-start md:self-auto"
            >
              See All on GitHub <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Featured Spotlight Cards with giant watermark index (Portfon Ref 7!) */}
          <div className="space-y-6 mb-6">
            {featured.map((proj, i) => (
              <article
                key={proj.id}
                onClick={() => setSelected(proj)}
                className="proj-card group relative rounded-3xl bg-white text-[#0b0b0d] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden cursor-pointer hover:shadow-[0_24px_70px_rgba(212,248,74,0.12)] transition-shadow"
              >
                {/* Giant subtle watermark number */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 right-8 text-[8rem] sm:text-[11rem] font-extrabold leading-none text-black/[0.045] select-none"
                >
                  0{i + 1}
                </span>

                <div className="lg:col-span-5 relative z-10 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#5c5c66] mb-2">
                      {proj.category} · {proj.year}
                    </p>
                    <h3 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] mb-2">
                      {proj.title}
                    </h3>
                    <p className="text-sm font-medium text-[#0b0b0d]/75 mb-4">
                      {proj.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-[#5c5c66] leading-relaxed">
                      {proj.shortDesc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {proj.techStack.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 rounded-full bg-[#f5f5f2] border border-black/[0.07] font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0b0b0d] text-white text-xs font-semibold group-hover:bg-[#d4f84a] group-hover:text-[#0b0b0d] transition-colors">
                      Explore Project <ArrowUpRight size={14} />
                    </span>
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${proj.title} GitHub`}
                      className="w-9 h-9 rounded-full border border-black/15 flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                    >
                      <Github size={15} />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 relative z-10 aspect-[16/10] rounded-2xl overflow-hidden bg-[#f5f5f2] border border-black/10">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-700"
                  />
                </div>
              </article>
            ))}
          </div>

          {/* Balanced 3-Column Secondary Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {secondary.map((proj) => (
              <article
                key={proj.id}
                onClick={() => setSelected(proj)}
                className="proj-card group rounded-3xl bg-[#16161b] border border-white/10 p-4 flex flex-col cursor-pointer hover:border-[#d4f84a]/60 transition-colors"
              >
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-black mb-5">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="px-2 pb-2 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h3 className="text-lg font-bold tracking-tight text-white group-hover:text-[#d4f84a] transition-colors">
                        {proj.title}
                      </h3>
                      <ArrowUpRight
                        size={16}
                        className="text-white/40 group-hover:text-[#d4f84a] shrink-0 mt-0.5 transition-colors"
                      />
                    </div>
                    <p className="text-xs text-[#9c9ca8] mb-3">
                      {proj.category} · {proj.year}
                    </p>
                    <p className="text-sm text-[#9c9ca8] leading-relaxed mb-4 line-clamp-2">
                      {proj.shortDesc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {proj.techStack.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.06] text-white/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white text-[#0b0b0d] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:bg-[#d4f84a] hover:text-black transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>

              <div className="aspect-[16/9] overflow-hidden border-b border-black/10">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-7 sm:p-9 space-y-5">
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-[#5c5c66] mb-1">
                    {selected.category} · {selected.year}
                  </p>
                  <h2 className="text-3xl font-extrabold tracking-tight">
                    {selected.title}
                  </h2>
                  <p className="text-sm text-[#5c5c66] mt-1">
                    {selected.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#5c5c66] leading-relaxed">
                  {selected.fullDesc}
                </p>

                <ul className="space-y-2 text-sm text-[#0b0b0d]">
                  {selected.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-[#d4f84a] border border-black/20 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {selected.techStack.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-full bg-[#f5f5f2] border border-black/10 font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-4 border-t border-black/10">
                  {selected.demo && (
                    <a
                      href={selected.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#d4f84a] text-[#0b0b0d] text-sm font-bold"
                    >
                      Live Site <ArrowUpRight size={15} />
                    </a>
                  )}
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0b0b0d] text-white text-sm font-semibold"
                  >
                    <Github size={15} /> Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
