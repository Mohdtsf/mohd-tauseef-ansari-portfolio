"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Globe,
  Building2,
  CheckCircle2,
  Star,
  MapPin,
  Clock,
  ArrowUpRight,
  Factory,
  Gem,
  HeartHandshake,
  ShoppingBag,
  Crown,
} from "lucide-react";

type FreelanceProject = {
  id: number;
  title: string;
  brand: string;
  client: string;
  location: string;
  category: string;
  icon: React.ReactNode;
  shortDesc: string;
  fullDesc: string;
  techStack: string[];
  features: string[];
  demo: string;
  image: string;
  color: string;
  accent: string;
  clientType: string;
  duration: string;
  durationWeeks: number;
  rating: number;
  highlight?: string;
};

const freelanceProjects: FreelanceProject[] = [
  {
    id: 1,
    title: "Green World Solution Technology",
    brand: "Green World Solution Technology",
    client: "Green World Solution Technology",
    location: "Bangkok, Thailand",
    category: "Corporate Business Website",
    icon: <Factory className="text-electric-green w-6 h-6" />,
    shortDesc:
      "Immersive corporate website for a Bangkok-based wastewater treatment & environmental engineering company, featuring 3D visuals and full English/Thai support.",
    fullDesc:
      "A complete corporate website for Green World Solution Technology, a Bangkok-based company specializing in wastewater treatment plants and environmental engineering. Built with Next.js, React Three Fiber and Three.js, the site delivers immersive 3D landscapes, interactive particle effects, animated case studies, product showcases and smooth scroll storytelling. A complete i18n setup provides full English and Thai content for regional clients, and the whole build was optimized for SEO, performance and an engaging premium experience.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Three.js",
      "React Three Fiber",
      "tsparticles",
      "Framer Motion",
      "shadcn/ui",
      "i18n (EN/TH)",
    ],
    features: [
      "Immersive 3D scenes built with Three.js & React Three Fiber",
      "Full English / Thai multilingual content",
      "Case studies, project references & product showcases",
      "Animated particle effects & scroll-driven storytelling",
      "Contact system, legal pages & SEO optimization",
    ],

    demo: "https://green-world-solution-technology.vercel.app",
    image: "/green-world-solution-technology.png",
    color: "from-emerald-400 to-teal-600",
    accent: "emerald",
    clientType: "B2B Company",
    duration: "4 weeks",
    durationWeeks: 4,
    rating: 5,
    highlight:
      "Immersive 3D corporate site · Bilingual EN/TH · Wastewater & environmental engineering",
  },
  {
    id: 2,
    title: "Arabisk — Premium Attar & Perfume Store",
    brand: "Arabisk",
    client: "Arabisk Fragrances",
    location: "Kannauj / Mumbai, India",
    category: "Shopify E-commerce",
    icon: <ShoppingBag className="text-gold-400 w-6 h-6" />,
    shortDesc:
      "Custom Shopify storefront for a heritage Kannauj attar & perfume brand, with a premium luxury design, product catalog and fully integrated checkout.",
    fullDesc:
      "A fully customized Shopify e-commerce website for Arabisk, a heritage perfume and attar brand rooted in Kannauj, India with operations in Mumbai. Built on the Shopify platform with extensive Dawn-theme customization using Shopify Liquid, custom HTML/CSS/JS and third-party apps. Includes a curated product catalog with collections, secure Shopify checkout, account handling, brand storytelling sections, SEO meta data and a smooth mobile-first shopping experience that matches the premium luxury positioning of the brand.",
    techStack: [
      "Shopify",
      "Liquid",
      "Dawn Theme 15.2",
      "Custom HTML/CSS/JS",
      "E-commerce",
      "SEO",
    ],
    features: [
      "Full Shopify store setup & launch",
      "Custom Liquid theme development",
      "Product catalog, collections & variants",
      "Secure native Shopify checkout",
      "Luxury brand storytelling & premium layout",
      "SEO meta tags, analytics & search optimization",
    ],
    demo: "https://arabisk.co.in",
    image: "/Arabisk.png",
    color: "from-luxury-gold to-amber-600",
    accent: "gold",
    clientType: "E-commerce Brand",
    duration: "3 weeks",
    durationWeeks: 3,
    rating: 5,
    highlight:
      "Shopify + Liquid · Luxury attar e-commerce · Kannauj heritage brand",
  },
  {
    id: 3,
    title: "Usmania Helping Hands Society",
    brand: "Usmania Helping Hands Society",
    client: "Usmania Helping Hands Society",
    location: "Aligarh, India",
    category: "NGO / Donation Website",
    icon: <HeartHandshake className="text-rose-400 w-6 h-6" />,
    shortDesc:
      "Modern NGO website for an Aligarh-based charitable society with donation forms, PDF receipts and campaign storytelling.",
    fullDesc:
      "A complete website for Usmania Helping Hands Society, an NGO based in Aligarh, India. The platform lets supporters donate directly, generate professional PDF donation receipts with jsPDF, and explore the society's campaigns, programs and impact stories. Built with Next.js 16, TypeScript and Tailwind CSS 4, it uses React Hook Form + Zod for robust form validation and is structured with next-intl for future multilingual support — all packed into a clean, accessible and trustworthy modern design.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "React Hook Form",
      "Zod",
      "jsPDF",
      "next-intl",
    ],
    features: [
      "Direct donation system with PDF receipts",
      "Campaign, program & impact showcase",
      "Robust form validation (React Hook Form + Zod)",
      "Multilingual-ready architecture (next-intl)",
      "Clean, accessible & mobile-first UI",
    ],
    demo: "https://usmania-helping-hands-society.vercel.app",
    image: "/usmania-helping-hands-society.png",
    color: "from-rose-400 to-pink-600",
    accent: "rose",
    clientType: "Non-Profit",
    duration: "2 weeks",
    durationWeeks: 2,
    rating: 5,
    highlight: "Donations + PDF receipts · Aligarh NGO · Next.js full build",
  },
  {
    id: 4,
    title: "Top Antique — Premium Home Decor",
    brand: "Top Antique",
    client: "Top Antique",
    location: "Muradabad, India",
    category: "Business Landing Page",
    icon: <Gem className="text-amber-400 w-6 h-6" />,
    shortDesc:
      "Premium business landing page for a Moradabad-based luxury home decor & antique furniture brand, hand-crafted with pure HTML/CSS/JS.",
    fullDesc:
      "A stunning business landing page for Top Antique, a premium home decor and antique furniture brand based in Muradabad (Moradabad), India. Hand-crafted from scratch with semantic HTML5, modern CSS3 and vanilla JavaScript, the page features a cinematic video hero, curated product galleries, smooth scroll animations and a fully mobile-first responsive layout. Assets are preloaded and optimized for fast loading, and the final site was deployed live on Vercel.",
    techStack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "Web Performance",
      "Vercel",
    ],
    features: [
      "Cinematic video hero section",
      "Curated product & collection galleries",
      "Smooth scroll & hover animations",
      "Mobile-first responsive layout",
      "Optimized asset loading & preloading",
      "Deployed to production on Vercel",
    ],
    demo: "https://top-antique.vercel.app",
    image: "/top-antique.png",
    color: "from-amber-400 to-orange-600",
    accent: "amber",
    clientType: "Home Decor Brand",
    duration: "1 week",
    durationWeeks: 1,
    rating: 5,
    highlight: "Pure HTML/CSS/JS · Muradabad brand · Fast & responsive",
  },
  {
    id: 5,
    title: "Aesthec — Luxury Leather & Fragrance House",
    brand: "Aesthec",
    client: "Aesthec",
    location: "London, United Kingdom",
    category: "WordPress & WooCommerce E-commerce",
    icon: <Crown className="text-violet-400 w-6 h-6" />,
    shortDesc:
      "Custom WordPress & WooCommerce luxury store for a London-based leather goods and fine fragrance house — full-grain leather bags, attars and premium scent.",
    fullDesc:
      "A complete luxury e-commerce website for Aesthec, a London-based house crafting heirloom full-grain leather goods and fine fragrances. Built on WordPress with WooCommerce and heavily customized with Elementor, the site delivers a refined artisan shopping experience — reusable Elementor layouts, a rich product catalog for luxury bags and fragrances, a secure WooCommerce checkout with multi-currency switching, GDPR compliance via Complianz, Instagram integration, and Rank Math SEO across every page.",
    techStack: [
      "WordPress",
      "WooCommerce",
      "Elementor",
      "PHP",
      "Rank Math SEO",
      "Complianz GDPR",
      "Multi-Currency",
      "Custom Plugins",
    ],
    features: [
      "Custom WordPress build with WooCommerce e-commerce",
      "Elementor-driven luxury product pages & layouts",
      "Multi-currency support for international buyers",
      "Luxury leather bags & fine fragrance catalog",
      "Secure checkout & GDPR (Complianz) compliance",
      "Rank Math SEO & Instagram feed integration",
    ],
    demo: "https://aesthec.com",
    image: "/Aesthec.png",
    color: "from-violet-400 to-purple-600",
    accent: "violet",
    clientType: "Luxury E-commerce",
    duration: "4 weeks",
    durationWeeks: 4,
    rating: 5,
    highlight:
      "WordPress + WooCommerce · London luxury house · Leather bags & fragrances",
  },
];

const STATS = [
  {
    label: "Projects Delivered",
    value: freelanceProjects.length,
    icon: <CheckCircle2 size={20} className="text-electric-green" />,
  },
  {
    label: "Client Satisfaction",
    value: "100%",
    icon: <Star size={20} className="text-amber-400 fill-amber-400" />,
  },
  {
    label: "Avg. Delivery Time",
    value: `${(
      freelanceProjects.reduce((sum, p) => sum + p.durationWeeks, 0) /
      freelanceProjects.length
    ).toFixed(1)} weeks`,
    icon: <Clock size={20} className="text-neon-blue" />,
  },
  {
    label: "Countries Served",
    value: "3",
    icon: <Building2 size={20} className="text-electric-purple" />,
  },
];

const accentText: Record<string, string> = {
  emerald: "text-emerald-400",
  gold: "text-amber-400",
  rose: "text-rose-400",
  amber: "text-amber-400",
  violet: "text-violet-400",
};

const accentBorder: Record<string, string> = {
  emerald: "border-emerald-400/30",
  gold: "border-amber-400/30",
  rose: "border-rose-400/30",
  amber: "border-amber-400/30",
  violet: "border-violet-400/30",
};

export default function Freelancing() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const featured = freelanceProjects[0];
  const featuredMain = featured.demo.replace("https://", "");
  const featuredMaiinWithoutDotVercel = featuredMain.replace(".vercel.app", "");
  const rest = freelanceProjects.slice(1);

  const project = selectedProject
    ? freelanceProjects.find((p) => p.id === selectedProject)
    : null;

  return (
    <section id="freelancing" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-emerald-400/5 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-amber-400/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Header */}
        <div className="mb-16 md:mb-20 flex flex-col items-center md:items-start tracking-tight">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 text-xs font-mono uppercase tracking-wider"
          >
            <Star size={12} className="fill-emerald-400" />
            Client Work · Real Production Projects
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 flex items-center gap-4"
          >
            Freelance Work
            <span className="px-3 py-1 text-sm font-mono bg-neon-blue/10 border border-neon-blue/30 text-neon-blue rounded-full hidden sm:inline-block">
              For Paying Clients
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full h-px bg-glass-border relative"
          >
            <div className="absolute top-0 left-0 h-full w-32 bg-gradient-to-r from-emerald-400 to-amber-400"></div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-gray-400 max-w-2xl text-lg leading-relaxed"
          >
            Selected client projects I&apos;ve designed, built and shipped
            end-to-end for clients worldwide — from immersive corporate
            websites and luxury e-commerce stores to NGO platforms and brand
            landing pages, serving businesses across three countries.
          </motion.p>
        </div>

        {/* Featured project — browser-frame mockup card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="group relative cursor-pointer mb-8"
          onClick={() => setSelectedProject(featured.id)}
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-400/25 via-transparent to-teal-400/25 rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-700"></div>

          <div className="relative bg-black/80 backdrop-blur-xl border border-glass-border rounded-2xl overflow-hidden transition-all duration-300 group-hover:border-emerald-400/40 grid lg:grid-cols-2">
            {/* Browser mockup */}
            <div className="relative overflow-hidden border-b lg:border-b-0 lg:border-r border-glass-border/30">
              <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-glass-border/30">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/70"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70"></span>
                <div className="ml-3 flex-1 max-w-xs px-3 py-1 rounded-md bg-white/5 text-[11px] font-mono text-gray-400 truncate">
                  {featured.demo.replace("https://", "")}
                </div>
              </div>
              <div className="relative h-64 sm:h-80 lg:h-[420px] overflow-hidden">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500 z-10" />
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
                  <span
                    className={`px-3 py-1 text-xs font-mono bg-black/80 border ${accentBorder[featured.accent]} ${accentText[featured.accent]} rounded-md`}
                  >
                    {featured.category}
                  </span>
                  <span className="px-3 py-1 text-xs font-mono bg-black/80 text-white border border-white/10 rounded-md flex items-center gap-1">
                    <Clock size={12} /> {featured.duration}
                  </span>
                </div>
              </div>
            </div>

            {/* Featured content */}
            <div className="p-8 lg:p-10 flex flex-col relative overflow-hidden">
              <div
                className={`absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br ${featured.color} rounded-full opacity-10 blur-[60px] group-hover:opacity-25 transition-opacity duration-500`}
              ></div>

              <div className="flex justify-between items-start mb-5 relative z-10">
                <div className="p-3 glass rounded-xl inline-block">
                  {featured.icon}
                </div>
                <a
                  href={featured.demo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5 text-sm font-mono text-emerald-400 border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 rounded-md hover:bg-emerald-400/20 transition-colors"
                >
                  Visit Site <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="relative z-10">
                <span
                  className={`text-xs font-mono ${accentText[featured.accent]} mb-2 block`}
                >
                  ★ Featured Project
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                  {featured.title}
                </h3>
                <p className={`text-emerald-400/90 text-sm font-mono mb-4`}>
                  {featured.highlight}
                </p>
                <p className="text-gray-400 leading-relaxed mb-5 line-clamp-3">
                  {featured.shortDesc}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-6">
                  <span className="flex items-center gap-1.5">
                    <Building2 size={14} className="text-emerald-400" />
                    {featured.clientType}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-emerald-400" />
                    {featured.location}
                  </span>
                  <span className="flex items-center gap-1">
                    {Array.from({ length: featured.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="text-amber-400 fill-amber-400"
                      />
                    ))}
                  </span>
                </div>

                <a
                  href={featured.demo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-emerald-400 to-teal-500 text-black font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  <Globe size={16} /> {featuredMaiinWithoutDotVercel}
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Grid layout for the rest */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12 }}
              className="group relative cursor-pointer"
              onClick={() => setSelectedProject(proj.id)}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-br from-emerald-400/20 to-amber-400/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-700"></div>

              <div className="relative h-full min-h-[440px] bg-black/80 backdrop-blur-xl border border-glass-border rounded-2xl flex flex-col overflow-hidden transition-all duration-300 group-hover:border-emerald-400/30">
                {proj.image && (
                  <div className="h-52 w-full overflow-hidden relative border-b border-glass-border/30 shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-3 py-1 text-xs font-mono bg-black/80 backdrop-blur text-white border border-white/10 rounded-md">
                        {proj.category}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 z-20 flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={
                            i < proj.rating
                              ? "text-amber-400 fill-amber-400"
                              : "text-gray-600"
                          }
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-6 flex flex-col flex-grow relative overflow-hidden">
                  <div
                    className={`absolute -right-16 -top-16 w-48 h-48 bg-gradient-to-br ${proj.color} rounded-full opacity-5 blur-[50px] group-hover:opacity-15 transition-opacity duration-500`}
                  ></div>

                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <div className="p-2.5 glass rounded-lg inline-block">
                      {proj.icon}
                    </div>
                    <div className="flex gap-2">
                      {proj.demo && (
                        <a
                          href={proj.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="text-gray-400 hover:text-emerald-400 transition-colors p-2 glass rounded-lg hover:bg-emerald-400/10"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Globe size={16} />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="relative z-10 flex-grow">
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors line-clamp-2">
                      {proj.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-3 line-clamp-2">
                      {proj.shortDesc}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400 mb-4">
                      <span className="flex items-center gap-1">
                        <MapPin size={12} className="text-emerald-400" />
                        {proj.location}
                      </span>
                      <span className="text-gray-600">·</span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} className="text-neon-blue" />
                        {proj.duration}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto relative z-10 pt-5 border-t border-glass-border/50">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {proj.techStack.slice(0, 4).map((tech, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-mono text-gray-400 bg-white/5 px-2 py-0.5 rounded border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                      {proj.techStack.length > 4 && (
                        <span className="text-[11px] font-mono text-gray-500 px-2 py-0.5">
                          +{proj.techStack.length - 4}
                        </span>
                      )}
                    </div>

                    <p className="text-[11px] font-mono text-gray-500 line-clamp-2">
                      {proj.highlight}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-6 rounded-2xl text-center border-glass-border/50 hover:border-emerald-400/30 transition-colors"
            >
              <div className="flex justify-center mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-white font-mono">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedProject && project && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            ></motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel rounded-2xl border-emerald-400/30 p-6 sm:p-10 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full glass hover:bg-white/10 text-gray-400 hover:text-white transition-colors z-20"
              >
                <X size={24} />
              </button>

              {project.image && (
                <div className="w-full h-56 sm:h-80 mb-8 rounded-xl overflow-hidden relative border border-glass-border/30 mt-12 sm:mt-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}

              <div className="mb-6">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-400 border border-emerald-400/30 text-xs font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="text-gray-400 text-sm font-mono border-l border-glass-border pl-4">
                    {project.clientType} · {project.duration}
                  </span>
                  <span className="flex items-center gap-1 text-gray-400 text-sm font-mono border-l border-glass-border pl-4">
                    <MapPin size={12} className="text-emerald-400" />
                    {project.location}
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-2">
                  {project.title}
                </h2>
                <p className="text-emerald-400 font-medium">
                  Client: {project.client}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 mb-8 border-b border-glass-border pb-6">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-white hover:bg-emerald-400/20 transition-colors border border-emerald-400/30 px-4 py-2 rounded-md"
                  >
                    <Globe size={18} /> Live Website
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                <div className="sm:col-span-2">
                  <h3 className="text-xl font-semibold mb-3 text-white flex items-center gap-2">
                    <CheckCircle2 size={20} className="text-electric-green" />{" "}
                    Project Overview
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {project.fullDesc}
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-white flex items-center gap-2">
                    <Globe size={20} className="text-neon-blue" /> Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-sm font-mono text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded border border-emerald-400/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
                  <Star size={20} className="text-amber-400 fill-amber-400" />{" "}
                  Key Features
                </h3>
                <ul className="space-y-3">
                  {project.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></div>
                      <span className="leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
