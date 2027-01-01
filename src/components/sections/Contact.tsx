"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Check, CheckCircle, Copy, Mail, Phone, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

const formSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(formSchema) });

  const copy = async (key: "email" | "phone", val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // ignore
    }
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setStatus("idle");

    let emailSent = false;
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (accessKey) {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: data.name,
            email: data.email,
            message: data.message,
            subject: `New Portfolio Contact from ${data.name}`,
          }),
        });
        const json = await res.json();
        if (res.ok && json.success) emailSent = true;
      } catch {
        // fall through
      }
    }

    let apiOk = false;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, web3FormsSuccess: emailSent }),
      });
      apiOk = res.ok;
    } catch {
      // ignore
    }

    if (emailSent || apiOk) {
      setStatus("success");
      reset();
      setTimeout(() => setStatus("idle"), 5000);
    } else {
      setStatus("error");
    }
    setIsSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="px-3 sm:px-6 pt-6 pb-14 bg-[#f5f5f2] text-[#0b0b0d]"
    >
      {/* Punchy Electric-Lime CTA Banner (EXACT Baskara Ref 5 + Elian Ross Ref 2 vibe!) */}
      <div className="mx-auto max-w-[1440px] rounded-[2.25rem] sm:rounded-[3rem] bg-[#d4f84a] px-6 sm:px-12 lg:px-16 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Callout */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#0b0b0d]/65 block">
              (Let&apos;s Talk)
            </span>
            <h2 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.045em] leading-[0.98] text-[#0b0b0d]">
              Let&apos;s Build Something{" "}
              <span className="font-serif-italic font-normal text-[1.12em]">
                Amazing.
              </span>
            </h2>
            <p className="text-base text-[#0b0b0d]/75 max-w-md leading-relaxed">
              Open to AI/ML Engineer, Full-Stack Developer roles, and freelance projects.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => copy("email", SITE_CONFIG.email)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0b0b0d] text-white text-xs sm:text-sm font-medium hover:bg-black/80 transition-colors cursor-pointer"
              >
                <Mail size={14} className="text-[#d4f84a]" />
                <span>{SITE_CONFIG.email}</span>
                {copied === "email" ? (
                  <Check size={13} className="text-[#d4f84a]" />
                ) : (
                  <Copy size={13} className="text-white/50" />
                )}
              </button>

              <button
                type="button"
                suppressHydrationWarning
                onClick={() => copy("phone", SITE_CONFIG.phone)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#0b0b0d] text-xs sm:text-sm font-medium hover:bg-white/85 transition-colors cursor-pointer"
              >
                <Phone size={14} />
                <span>{SITE_CONFIG.phone}</span>
                {copied === "phone" ? (
                  <Check size={13} className="text-emerald-600" />
                ) : (
                  <Copy size={13} className="text-black/40" />
                )}
              </button>
            </div>
          </div>

          {/* Right Crisp White Form Card */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-6 rounded-3xl bg-white p-7 sm:p-9 shadow-[0_24px_60px_rgba(11,11,13,0.12)] space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input
                  id="name"
                  type="text"
                  suppressHydrationWarning
                  placeholder="Your name"
                  aria-label="Name"
                  className="w-full rounded-2xl bg-[#f5f5f2] border border-black/[0.08] focus:border-[#0b0b0d] px-4 py-3.5 text-sm text-[#0b0b0d] placeholder:text-[#5c5c66]/70 outline-none transition-colors"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-xs text-red-600 mt-1.5 pl-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  id="email"
                  type="email"
                  suppressHydrationWarning
                  placeholder="Email address"
                  aria-label="Email"
                  className="w-full rounded-2xl bg-[#f5f5f2] border border-black/[0.08] focus:border-[#0b0b0d] px-4 py-3.5 text-sm text-[#0b0b0d] placeholder:text-[#5c5c66]/70 outline-none transition-colors"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-xs text-red-600 mt-1.5 pl-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <textarea
                id="message"
                suppressHydrationWarning
                placeholder="Tell me about your role or project..."
                aria-label="Message"
                className="w-full rounded-2xl bg-[#f5f5f2] border border-black/[0.08] focus:border-[#0b0b0d] px-4 py-3.5 text-sm text-[#0b0b0d] placeholder:text-[#5c5c66]/70 outline-none transition-colors h-28 resize-none"
                {...register("message")}
              />
              {errors.message && (
                <p className="text-xs text-red-600 mt-1.5 pl-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                suppressHydrationWarning
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0b0b0d] text-white text-sm font-semibold hover:bg-[#222228] transition-colors disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={14} />
              </button>

              {status === "success" && (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                  <CheckCircle size={16} /> Message sent!
                </span>
              )}
              {status === "error" && (
                <span className="text-xs text-red-600">
                  Could not send — please email directly.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
