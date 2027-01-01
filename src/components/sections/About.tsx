"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Brain, Code2, ShieldCheck, Cloud } from "lucide-react";
import { EDUCATION, SITE_CONFIG } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EXPERTISE = [
  {
    icon: Brain,
    title: "AI & RAG Systems",
    desc: "LangChain agents, GPT-4.1 Mini, Qdrant vector search & scikit-learn anomaly detection.",
  },
  {
    icon: Code2,
    title: "Full-Stack Apps",
    desc: "Production Next.js, React, TypeScript, FastAPI, Django & scalable REST APIs.",
  },
  {
    icon: ShieldCheck,
    title: "Cyber Security",
    desc: "M.Sc. forensics foundation, Scopus-indexed AES+ChaCha20 research & network security.",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    desc: "Docker Compose stacks, PostgreSQL, MongoDB, Redis, AWS, Azure & Vercel.",
  },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.fromTo(
        q(".ab-reveal"),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.07,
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
      id="about"
      ref={ref}
      className="bg-[#f5f5f2] text-[#0b0b0d] py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top About Split (inspired by Portfon Ref 7 + Baskara Ref 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-20">
          <div className="ab-reveal lg:col-span-5">
            <span className="inline-block text-xs font-mono uppercase tracking-[0.2em] text-[#5c5c66] mb-4">
              (About Me)
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] text-[#0b0b0d]">
              Engineering{" "}
              <span className="font-serif-italic font-normal text-[1.12em]">
                intelligent
              </span>{" "}
              systems with clarity &amp; security.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="ab-reveal text-base sm:text-lg text-[#5c5c66] leading-relaxed">
              {SITE_CONFIG.summary}
            </p>

            {/* Clean Bento Metrics Grid */}
            <div className="ab-reveal grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
              <div className="rounded-2xl bg-white border border-black/[0.08] p-5 shadow-sm">
                <p className="text-2xl font-extrabold tracking-tight">SDE I</p>
                <p className="text-xs text-[#5c5c66] mt-1">Cirotechs · Delhi</p>
              </div>
              <div className="rounded-2xl bg-white border border-black/[0.08] p-5 shadow-sm">
                <p className="text-2xl font-extrabold tracking-tight">
                  {EDUCATION[0].score.replace("CGPA ", "")}
                </p>
                <p className="text-xs text-[#5c5c66] mt-1">M.Sc. Cyber Security</p>
              </div>
              <div className="rounded-2xl bg-white border border-black/[0.08] p-5 shadow-sm">
                <p className="text-2xl font-extrabold tracking-tight">
                  {EDUCATION[1].score.replace("CGPA ", "")}
                </p>
                <p className="text-xs text-[#5c5c66] mt-1">B.Sc. (Hons) Physics</p>
              </div>
              <div className="rounded-2xl bg-[#0b0b0d] text-white p-5 shadow-sm">
                <p className="text-2xl font-extrabold tracking-tight text-[#d4f84a]">
                  7+
                </p>
                <p className="text-xs text-[#9c9ca8] mt-1">Global Client Builds</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Expertise Cards with punchy Lime Icon Squares (EXACT Baskara Ref 5 style!) */}
        <div>
          <div className="ab-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em]">
              Expertise to tackle complex builds
            </h3>
            <p className="text-sm text-[#5c5c66] max-w-sm">
              Aligarh Muslim University alumnus · Published Scopus researcher.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EXPERTISE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="ab-reveal rounded-3xl bg-white border border-black/[0.08] p-7 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#d4f84a] text-[#0b0b0d] flex items-center justify-center mb-6">
                    <Icon size={20} strokeWidth={2.2} />
                  </div>
                  <h4 className="text-lg font-bold tracking-tight mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#5c5c66] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
