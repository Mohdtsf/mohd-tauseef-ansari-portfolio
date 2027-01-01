"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCES } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 340);
    return () => clearTimeout(timer);
  }, [openIdx]);

  return (
    <section
      id="journey"
      className="bg-[#f5f5f2] text-[#0b0b0d] py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header inspired by Raviell Ref 6 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <p className="text-sm text-[#5c5c66] max-w-xs leading-relaxed">
            Production AI systems, full-stack web apps, and client platforms shipped across teams.
          </p>
          <div className="md:text-right">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#5c5c66] block mb-2">
              (Experience)
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06]">
              A Snapshot of My{" "}
              <span className="font-serif-italic font-normal text-[1.1em]">
                Engineering Growth
              </span>
            </h2>
          </div>
        </div>

        {/* Expandable Numbered Accordion Rows (EXACT Raviell Ref 6 pattern!) */}
        <div className="border-t border-black/12">
          {EXPERIENCES.map((exp, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={`${exp.company}-${exp.role}`}
                className="border-b border-black/12 transition-colors"
              >
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  className="w-full py-7 sm:py-8 grid grid-cols-12 items-center gap-4 text-left cursor-pointer group"
                >
                  <span className="col-span-2 sm:col-span-1 font-mono text-lg sm:text-xl font-bold text-[#0b0b0d]/40 group-hover:text-[#0b0b0d] transition-colors">
                    0{i + 1}
                  </span>

                  <div className="col-span-7 sm:col-span-5">
                    <p className="text-xs text-[#5c5c66] mb-1">{exp.period}</p>
                    <p className="text-lg sm:text-xl font-bold tracking-tight flex items-center gap-2">
                      {exp.role}
                      {exp.current && (
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      )}
                    </p>
                  </div>

                  <div className="hidden sm:block sm:col-span-4">
                    <p className="text-xs text-[#5c5c66] mb-1">Company</p>
                    <p className="text-base font-semibold">
                      {exp.company} ·{" "}
                      <span className="font-normal text-[#5c5c66]">
                        {exp.location}
                      </span>
                    </p>
                  </div>

                  <div className="col-span-3 sm:col-span-2 flex justify-end">
                    <span
                      className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        isOpen
                          ? "bg-[#d4f84a] text-[#0b0b0d]"
                          : "bg-white border border-black/12 text-[#0b0b0d] group-hover:border-black/35"
                      }`}
                    >
                      {isOpen ? "Hide" : "Show"}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 grid grid-cols-12 gap-4">
                        <div className="hidden sm:block sm:col-span-1" />
                        <div className="col-span-12 sm:col-span-11 rounded-2xl bg-white border border-black/[0.08] p-6 sm:p-7">
                          <p className="sm:hidden text-sm font-semibold mb-3">
                            {exp.company} · {exp.location}
                          </p>
                          <ul className="space-y-2.5 text-sm sm:text-base text-[#5c5c66] leading-relaxed">
                            {exp.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-3">
                                <span className="mt-2 w-2 h-2 rounded-full bg-[#d4f84a] border border-black/20 shrink-0" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
