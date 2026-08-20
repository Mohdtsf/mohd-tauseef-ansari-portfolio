import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Freelancing from "@/components/sections/Freelancing";
import Research from "@/components/sections/Research";
import Github from "@/components/sections/Github";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Mohd Tauseef Ansari",
    "url": "https://mohd-tauseef-ansari-portfolio.vercel.app",
    "image": "https://mohd-tauseef-ansari-portfolio.vercel.app/mohd-tauseefansari.png",
    "sameAs": [
      "https://github.com/Mohdtsf",
      "https://www.linkedin.com/in/mohd-tauseef-ansari/",
      "https://x.com/MoTauseefAnsari",
      "https://www.instagram.com/tauseefansari131484?igsh=MWR4Y285OTRucG50NQ=="
    ],
    "jobTitle": "Full-Stack Developer",
    "worksFor": {
      "@type": "Organization",
      "name": "Freelance"
    },
    "description": "Portfolio of Mohd Tauseef Ansari, a Full-Stack Developer, Cyber Security Researcher, and AI/ML Enthusiast based in New Delhi, India.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "New Delhi",
      "addressCountry": "India"
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Freelancing />
      <Research />
      <Github />
      <Contact />
    </div>
  );
}
