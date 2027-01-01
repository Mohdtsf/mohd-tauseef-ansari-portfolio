import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Preloader from "@/components/ui/Preloader";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mohd-tauseef-ansari-portfolio.vercel.app"),
  title: "Mohd Tauseef Ansari — AI/ML & Full-Stack Engineer",
  description:
    "AI/ML Engineer & Full-Stack Developer specializing in RAG pipelines, LLM agents, modern web engineering, and cyber security.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://mohd-tauseef-ansari-portfolio.vercel.app",
    siteName: "Mohd Tauseef Ansari",
    title: "Mohd Tauseef Ansari — AI/ML & Full-Stack Engineer",
    description:
      "AI/ML Engineer & Full-Stack Developer building RAG pipelines, LLM agents, and secure modern web systems.",
    images: [{ url: "/mohd-tauseefansari.png", width: 640, height: 640 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#f5f5f2] text-[#0b0b0d] antialiased">
        <Preloader />
        <SmoothScroll>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
