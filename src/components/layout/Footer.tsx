"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Facebook, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { icon: Github, href: SITE_CONFIG.socials.github, label: "GitHub" },
    { icon: Linkedin, href: SITE_CONFIG.socials.linkedin, label: "LinkedIn" },
    { icon: Twitter, href: SITE_CONFIG.socials.twitter, label: "Twitter" },
    { icon: Instagram, href: SITE_CONFIG.socials.instagram, label: "Instagram" },
    { icon: Facebook, href: SITE_CONFIG.socials.facebook, label: "Facebook" },
  ];

  return (
    <footer className="bg-[#0b0b0d] text-[#f5f5f2] pt-16 pb-8 px-5 sm:px-8 overflow-hidden">
      <div className="mx-auto max-w-[1440px]">
        {/* Clean Link Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-white/10">
          <div className="flex flex-wrap gap-6 text-sm text-[#9c9ca8]">
            {[
              { label: "Home", href: "#hero" },
              { label: "About", href: "#about" },
              { label: "Projects", href: "#projects" },
              { label: "Journey", href: "#journey" },
              { label: "Clients", href: "#freelancing" },
              { label: "Research", href: "#research" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#d4f84a] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#9c9ca8] hover:bg-[#d4f84a] hover:text-[#0b0b0d] hover:border-[#d4f84a] transition-all"
                >
                  <Icon size={15} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Monumental Edge-to-Edge Full Name Wordmark */}
        <div className="py-8 sm:py-12 select-none">
          <p className="w-full text-center font-extrabold tracking-[-0.05em] leading-[0.88] text-[#f5f5f2] text-[clamp(1.85rem,7.8vw,8.6rem)] whitespace-nowrap">
            MOHD <span className="font-serif-italic font-normal text-[#d4f84a]">Tauseef</span> ANSARI
          </p>
        </div>

        {/* Bottom Copyright & Utility */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs font-mono uppercase tracking-[0.15em] text-[#9c9ca8]">
          <span>© {year} {SITE_CONFIG.name}</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => {
                try {
                  sessionStorage.removeItem("mt-intro-v5");
                } catch {
                  // ignore
                }
                window.location.reload();
              }}
              className="hover:text-[#d4f84a] transition-colors cursor-pointer"
            >
              Replay Intro
            </button>
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 hover:text-[#d4f84a] transition-colors cursor-pointer"
            >
              Back to top <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
