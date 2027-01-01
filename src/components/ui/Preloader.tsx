"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    try {
      sessionStorage.setItem("mt-intro-v5", "1");
    } catch {
      // ignore
    }

    const root = rootRef.current;
    if (!root) {
      setVisible(false);
      document.body.style.overflow = "";
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        document.body.style.overflow = "";
      },
    });

    tl.to(".pre-fade", {
      y: -24,
      opacity: 0,
      duration: 0.25,
      ease: "power3.in",
    }).to(
      root,
      {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.58,
        ease: "power4.inOut",
      },
      "-=0.05"
    );
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let seen = false;
    try {
      seen = sessionStorage.getItem("mt-intro-v5") === "1";
    } catch {
      seen = false;
    }

    if (prefersReduced || seen) {
      setVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";

    gsap.from(".pre-word-inner", {
      yPercent: 110,
      duration: 0.55,
      stagger: 0.06,
      ease: "power4.out",
    });

    const counter = { val: 0 };
    const tl = gsap.timeline();

    // Crisp ~1 second loading sequence
    tl.to(counter, {
      val: 100,
      duration: 1.0,
      ease: "power2.inOut",
      onUpdate: () => {
        const p = Math.round(counter.val);
        setPct(p);
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${p / 100})`;
        }
      },
      onComplete: () => {
        setTimeout(finish, 120);
      },
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      tl.kill();
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      onClick={finish}
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[200] bg-[#0b0b0d] text-[#f5f5f2] flex flex-col justify-between p-6 sm:p-10 cursor-pointer select-none overflow-hidden"
    >
      {/* Top Bar */}
      <div className="pre-fade flex items-center justify-between text-xs font-mono uppercase tracking-[0.18em] text-[#9c9ca8]">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#d4f84a]" />
          Mohd Tauseef Ansari
        </span>
        <span>Portfolio {new Date().getFullYear()}</span>
      </div>

      {/* Center Full Name */}
      <div className="pre-fade my-auto text-center space-y-3">
        <p className="font-serif-italic text-xl sm:text-3xl text-[#d4f84a]">
          Software Developer · AI/ML · Cyber Security
        </p>
        <div className="overflow-hidden">
          <h2 className="pre-word-inner text-[clamp(2.2rem,8.5vw,7.5rem)] font-extrabold tracking-[-0.045em] leading-[0.9] text-[#f5f5f2]">
            Mohd Tauseef
          </h2>
        </div>
        <div className="overflow-hidden">
          <p className="pre-word-inner text-[clamp(2.2rem,8.5vw,7.5rem)] font-extrabold tracking-[-0.045em] leading-[0.9] text-[#d4f84a]">
            Ansari<span className="text-[#f5f5f2]">.</span>
          </p>
        </div>
      </div>

      {/* Crisp 1s Progress */}
      <div className="pre-fade space-y-3">
        <div className="h-[2px] w-full bg-white/10 overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-[#d4f84a]"
          />
        </div>
        <div className="flex items-end justify-between">
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#9c9ca8]">
            New Delhi, India
          </span>
          <span className="text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] tabular-nums leading-none text-[#d4f84a]">
            {String(pct).padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}
