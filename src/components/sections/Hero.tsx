"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Download, Facebook, Github, Instagram, Linkedin, Twitter } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import MagneticButton from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-word", {
          yPercent: 40,
          opacity: 0,
          duration: 1.0,
          ease: "power4.out",
          delay: 0.1,
        });
        gsap.from(".hero-portrait", {
          y: 55,
          scale: 0.94,
          opacity: 0,
          duration: 1.05,
          ease: "power3.out",
          delay: 0.22,
        });
        gsap.from(".hero-meta", {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.35,
          clearProps: "transform",
        });

        // Subtle scroll parallax
        gsap.to(".hero-word", {
          yPercent: -24,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(".hero-portrait", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[100svh] bg-[#f5f5f2] text-[#0b0b0d] pt-28 sm:pt-32 pb-12 px-5 sm:px-8 flex flex-col justify-between overflow-hidden"
    >
      {/* Signature soft lime radial wash (inspired by Elian Ross + Baskara) */}
      <div
        aria-hidden="true"
        className="hero-glow-lime pointer-events-none absolute inset-0 z-0"
      />

      {/* Top Tagline */}
      <div className="hero-meta relative z-20 mx-auto max-w-7xl w-full flex flex-wrap items-center justify-between gap-3 pt-4 mb-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 border border-black/10 text-xs font-medium shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{SITE_CONFIG.availability}</span>
        </div>
        <p className="font-serif-italic text-lg sm:text-xl text-[#0b0b0d]">
          AI/ML · Full-Stack · Cyber Security
        </p>
      </div>

      {/* Monumental Full Name Wordmark + Centered Portrait */}
      <div className="relative z-10 mx-auto max-w-[1440px] w-full flex flex-col items-center justify-center my-auto py-4 sm:py-6">
        {/* Background Edge-to-Edge Full Name */}
        <h1 className="hero-word w-full text-center font-extrabold tracking-[-0.055em] leading-[0.86] text-[#0b0b0d] select-none">
          <span className="block text-[clamp(2.35rem,9.8vw,9.8rem)] whitespace-nowrap">
            MOHD TAUSEEF
          </span>
          <span className="block font-serif-italic font-normal text-[clamp(3.1rem,11vw,10.5rem)] leading-[0.8] text-[#0b0b0d]/90">
            Ansari
          </span>
        </h1>

        {/* Portrait Overlapping Center of Wordmark */}
        <div className="hero-portrait relative -mt-8 sm:-mt-16 md:-mt-24 lg:-mt-28 w-[240px] sm:w-[290px] md:w-[325px] aspect-[4/5] rounded-[2rem] overflow-hidden border-[5px] border-[#f5f5f2] shadow-[0_32px_80px_rgba(11,11,13,0.22)] bg-[#141418] z-20 group">
          <img
            src="/mohd-tauseefansari.png"
            alt={SITE_CONFIG.name}
            draggable="false"
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#d4f84a]">
                SDE I · Cirotechs
              </p>
              <p className="text-sm font-semibold">Mohd Tauseef Ansari</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Flanking Editorial Row (inspired by Jim Carter + Baskara) */}
      <div className="hero-meta relative z-20 mx-auto max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 items-end gap-6 pt-8 border-t border-black/10">
        <p className="text-sm sm:text-base text-[#5c5c66] max-w-sm leading-relaxed">
          Building production <strong className="text-[#0b0b0d]">RAG pipelines</strong>,{" "}
          <strong className="text-[#0b0b0d]">LLM agents</strong>, and secure{" "}
          <strong className="text-[#0b0b0d]">full-stack web software</strong>.
        </p>

        <div className="flex flex-col items-center gap-3">
          <span className="hidden md:inline text-xs font-mono uppercase tracking-[0.2em] text-[#5c5c66]">
            {SITE_CONFIG.location} · Scroll ↓
          </span>
          <div className="flex items-center gap-2">
            {[
              { icon: Github, href: SITE_CONFIG.socials.github, label: "GitHub" },
              { icon: Linkedin, href: SITE_CONFIG.socials.linkedin, label: "LinkedIn" },
              { icon: Twitter, href: SITE_CONFIG.socials.twitter, label: "X / Twitter" },
              { icon: Instagram, href: SITE_CONFIG.socials.instagram, label: "Instagram" },
              { icon: Facebook, href: SITE_CONFIG.socials.facebook, label: "Facebook" },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#0b0b0d] hover:bg-[#0b0b0d] hover:text-[#d4f84a] hover:border-[#0b0b0d] transition-all duration-200 shadow-sm"
                >
                  <Icon size={15} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap md:justify-end items-center gap-3">
          <MagneticButton>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0b0b0d] text-white text-sm font-semibold hover:bg-[#222228] transition-colors"
            >
              Get in Touch <ArrowRight size={15} />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={SITE_CONFIG.resumeFilename}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-black/12 text-[#0b0b0d] text-sm font-medium hover:border-black/35 transition-colors"
            >
              <Download size={15} /> Resume
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
