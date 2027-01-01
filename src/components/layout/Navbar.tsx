"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { SITE_CONFIG } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Journey", href: "#journey" },
  { name: "Clients", href: "#freelancing" },
  { name: "Stack", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("#hero");

  useEffect(() => {
    const sections = NAV_ITEMS.map((i) =>
      document.getElementById(i.href.slice(1))
    ).filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none flex justify-center">
      {/* Floating Centered Pill Nav — inspired by Baskara & Jim Carter */}
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center justify-between gap-2 sm:gap-4 rounded-full bg-white/88 backdrop-blur-xl border border-black/10 pl-3 pr-2 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.08)] max-w-fit w-full sm:w-auto"
      >
        <Link href="#hero" aria-label="Home" className="pr-2 shrink-0">
          <Logo />
        </Link>

        <ul className="hidden md:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200",
                  activeId === item.href
                    ? "bg-[#0b0b0d] text-[#d4f84a]"
                    : "text-[#5c5c66] hover:text-[#0b0b0d]"
                )}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={SITE_CONFIG.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          download={SITE_CONFIG.resumeFilename}
          className="hidden md:inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#d4f84a] text-[#0b0b0d] text-xs font-semibold hover:bg-[#b9e126] transition-colors shrink-0"
        >
          Resume <ArrowUpRight size={13} />
        </a>

        <button
          type="button"
          suppressHydrationWarning
          onClick={() => setMenuOpen((p) => !p)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="md:hidden p-2 rounded-full bg-[#0b0b0d] text-white"
        >
          {menuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={cn(
          "md:hidden fixed inset-0 z-40 bg-[#0b0b0d] text-white flex flex-col justify-between p-8 pt-28 transition-all duration-300 pointer-events-auto",
          menuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        )}
      >
        <ul className="space-y-5">
          {NAV_ITEMS.map((item) => (
            <li key={item.href} className="border-b border-white/10 pb-4">
              <Link
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-3xl font-bold tracking-tight hover:text-[#d4f84a] transition-colors"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={SITE_CONFIG.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          download={SITE_CONFIG.resumeFilename}
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#d4f84a] text-[#0b0b0d] font-bold text-sm"
        >
          Download Resume <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}
