import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Journey from "@/components/sections/Journey";
import Freelancing from "@/components/sections/Freelancing";
import TechStack from "@/components/sections/TechStack";
import Research from "@/components/sections/Research";
import Contact from "@/components/sections/Contact";
import { SITE_CONFIG } from "@/data/portfolio";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.portfolioUrl,
    image: `${SITE_CONFIG.portfolioUrl}/mohd-tauseefansari.png`,
    email: `mailto:${SITE_CONFIG.email}`,
    telephone: SITE_CONFIG.phone,
    jobTitle: "AI/ML Engineer & Full-Stack Developer",
    worksFor: { "@type": "Organization", name: "Cirotechs" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Aligarh Muslim University" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressCountry: "India",
    },
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f5f5f2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <About />
      <Projects />
      <Journey />
      <Freelancing />
      <TechStack />
      <Research />
      <Contact />
    </div>
  );
}
