import React from "react";
import { cn } from "@/lib/utils";

export const Logo = ({ className, dark = false }: { className?: string; dark?: boolean }) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-bold text-sm tracking-[-0.03em]",
        dark ? "text-[#f5f5f2]" : "text-[#0b0b0d]",
        className
      )}
    >
      <span className="w-6 h-6 rounded-full bg-[#0b0b0d] text-[#d4f84a] flex items-center justify-center text-[11px] font-extrabold">
        T
      </span>
      <span className="hidden sm:inline">Mohd Tauseef Ansari</span>
      <span className="sm:hidden">Tauseef Ansari</span>
    </span>
  );
};
