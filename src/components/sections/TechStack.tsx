"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  SiPython,
  SiOpenai,
  SiGooglegemini,
  SiHuggingface,
  SiLangchain,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiRedux,
  SiFramer,
  SiGreensock,
  SiFastapi,
  SiDjango,
  SiNodedotjs,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiSqlite,
  SiDocker,
  SiAmazonwebservices,
  SiGit,
  SiGithub,
  SiLinux,
  SiVercel,
  SiPostman,
} from "react-icons/si";
import { Brain, Code2, Database, ShieldCheck, Layers, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type StackTool = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
};

const AI_TOOLS: StackTool[] = [
  { name: "Python", icon: SiPython },
  { name: "LangChain", icon: SiLangchain },
  { name: "OpenAI API", icon: SiOpenai },
  { name: "Gemini API", icon: SiGooglegemini },
  { name: "Hugging Face", icon: SiHuggingface },
  { name: "Scikit-learn", icon: SiScikitlearn },
  { name: "Pandas", icon: SiPandas },
  { name: "NumPy", icon: SiNumpy },
  { name: "RAG & Qdrant", icon: Layers },
  { name: "NLP & Embeddings", icon: Sparkles },
];

const FRONTEND_TOOLS: StackTool[] = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Redux Toolkit", icon: SiRedux },
  { name: "GSAP", icon: SiGreensock },
  { name: "Framer Motion", icon: SiFramer },
];

const BACKEND_TOOLS: StackTool[] = [
  { name: "FastAPI", icon: SiFastapi },
  { name: "Django / DRF", icon: SiDjango },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "MySQL", icon: SiMysql },
  { name: "Redis", icon: SiRedis },
  { name: "SQLite", icon: SiSqlite },
];

const CLOUD_TOOLS: StackTool[] = [
  { name: "Docker", icon: SiDocker },
  { name: "AWS", icon: SiAmazonwebservices },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "Linux", icon: SiLinux },
  { name: "Vercel", icon: SiVercel },
  { name: "Postman", icon: SiPostman },
  { name: "OAuth · RBAC", icon: ShieldCheck },
];

const TICKER_ITEMS: StackTool[] = [
  { name: "Python", icon: SiPython },
  { name: "LangChain", icon: SiLangchain },
  { name: "OpenAI", icon: SiOpenai },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "FastAPI", icon: SiFastapi },
  { name: "Django", icon: SiDjango },
  { name: "Docker", icon: SiDocker },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Scikit-learn", icon: SiScikitlearn },
  { name: "Tailwind CSS", icon: SiTailwindcss },
];

export default function TechStack() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      gsap.fromTo(
        q(".ts-card"),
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
    <section
      id="skills"
      ref={ref}
      className="bg-[#f5f5f2] text-[#0b0b0d] py-20 sm:py-28 px-5 sm:px-8 border-t border-black/[0.06] overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl">
        {/* Editorial Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#5c5c66] block mb-3">
              (Tech Stack)
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[1.03]">
              Tools behind{" "}
              <span className="font-serif-italic font-normal text-[1.1em]">
                every build
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5c5c66] max-w-sm leading-relaxed">
            Production AI workflows, fast web interfaces, scalable APIs, and hardened cloud infrastructure.
          </p>
        </div>

        {/* High-Contrast Bento Grid (inspired by Portfon Ref 7 + Baskara Ref 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 01 — AI & ML (Dark Featured Card) */}
          <div className="ts-card lg:col-span-7 rounded-[2rem] bg-[#0b0b0d] text-white p-7 sm:p-9 flex flex-col justify-between gap-8 relative overflow-hidden">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 right-7 text-[7rem] sm:text-[9rem] font-extrabold leading-none text-white/[0.04] select-none"
            >
              01
            </span>

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#d4f84a] text-[#0b0b0d] flex items-center justify-center mb-5">
                  <Brain size={20} strokeWidth={2.2} />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  AI &amp; Machine Learning
                </h3>
                <p className="text-sm text-[#9c9ca8] mt-1.5 max-w-md">
                  LLM agents, end-to-end RAG pipelines, vector retrieval &amp; anomaly detection.
                </p>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap gap-2.5">
              {AI_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.name}
                    className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/[0.06] border border-white/10 text-sm font-medium text-white hover:bg-[#d4f84a] hover:text-[#0b0b0d] hover:border-[#d4f84a] transition-all duration-200 cursor-default"
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tool.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 02 — Frontend Engineering (Crisp White Card) */}
          <div className="ts-card lg:col-span-5 rounded-[2rem] bg-white border border-black/[0.08] p-7 sm:p-9 flex flex-col justify-between gap-8 relative overflow-hidden">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 right-6 text-[7rem] font-extrabold leading-none text-black/[0.04] select-none"
            >
              02
            </span>

            <div className="relative z-10">
              <div className="w-11 h-11 rounded-2xl bg-[#0b0b0d] text-[#d4f84a] flex items-center justify-center mb-5">
                <Code2 size={20} strokeWidth={2.2} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Frontend
              </h3>
              <p className="text-sm text-[#5c5c66] mt-1.5">
                Component-driven UIs with smooth motion &amp; accessibility.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-2.5">
              {FRONTEND_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.name}
                    className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#f5f5f2] border border-black/[0.06] text-xs sm:text-sm font-medium hover:bg-[#0b0b0d] hover:text-white transition-all duration-200 cursor-default"
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{tool.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 03 — Backend & Databases (Crisp White Card) */}
          <div className="ts-card lg:col-span-6 rounded-[2rem] bg-white border border-black/[0.08] p-7 sm:p-9 flex flex-col justify-between gap-8 relative overflow-hidden">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 right-6 text-[7rem] font-extrabold leading-none text-black/[0.04] select-none"
            >
              03
            </span>

            <div className="relative z-10">
              <div className="w-11 h-11 rounded-2xl bg-[#2548f5] text-white flex items-center justify-center mb-5">
                <Database size={20} strokeWidth={2.2} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Backend &amp; Databases
              </h3>
              <p className="text-sm text-[#5c5c66] mt-1.5">
                High-reliability APIs paired with relational, document &amp; in-memory stores.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {BACKEND_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.name}
                    className="flex flex-col items-start gap-2.5 p-3.5 rounded-2xl bg-[#f5f5f2] border border-black/[0.06] hover:bg-[#2548f5] hover:text-white transition-all duration-200 cursor-default group"
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span className="text-xs font-semibold leading-tight">
                      {tool.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 04 — Cloud, DevOps & Security (Electric Lime Accent Card!) */}
          <div className="ts-card lg:col-span-6 rounded-[2rem] bg-[#d4f84a] text-[#0b0b0d] p-7 sm:p-9 flex flex-col justify-between gap-8 relative overflow-hidden">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 right-6 text-[7rem] font-extrabold leading-none text-black/[0.06] select-none"
            >
              04
            </span>

            <div className="relative z-10">
              <div className="w-11 h-11 rounded-2xl bg-[#0b0b0d] text-[#d4f84a] flex items-center justify-center mb-5">
                <ShieldCheck size={20} strokeWidth={2.2} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Cloud, DevOps &amp; Security
              </h3>
              <p className="text-sm text-[#0b0b0d]/70 mt-1.5">
                Containerized delivery, cloud hosting &amp; security-first engineering.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {CLOUD_TOOLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.name}
                    className="flex flex-col items-start gap-2.5 p-3.5 rounded-2xl bg-white/85 border border-black/[0.08] hover:bg-[#0b0b0d] hover:text-white transition-all duration-200 cursor-default"
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span className="text-xs font-semibold leading-tight">
                      {tool.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean Logo Ticker Strip (EXACT Elian Ross Ref 2 vibe!) */}
        <div className="mt-10 rounded-full bg-white border border-black/[0.08] py-4 overflow-hidden">
          <div className="stack-marquee-track items-center">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => {
              const Icon = item.icon;
              return (
                <span
                  key={`${item.name}-${idx}`}
                  className="inline-flex items-center gap-2.5 px-7 text-sm font-semibold text-[#5c5c66] hover:text-[#0b0b0d] transition-colors whitespace-nowrap"
                >
                  <Icon className="w-4 h-4 text-[#0b0b0d]/70" />
                  <span>{item.name}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
