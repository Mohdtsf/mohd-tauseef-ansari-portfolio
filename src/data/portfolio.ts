export const SITE_CONFIG = {
  name: "Mohd Tauseef Ansari",
  shortName: "Tauseef",
  role: "AI/ML Engineer & Full-Stack Developer",
  tagline:
    "Building RAG pipelines, LLM agents, and secure modern web applications.",
  location: "New Delhi, India",
  availability: "Available for opportunities",
  email: "mohdtauseefansari34@gmail.com",
  phone: "+91 8090270580",
  phoneHref: "tel:+918090270580",
  portfolioUrl: "https://mohd-tauseef-ansari-portfolio.vercel.app",
  resumeUrl: "/Mohd_Tauseef_Ansari_Resume.pdf",
  resumeFilename: "Mohd_Tauseef_Ansari_Resume.pdf",
  languages: "English (Conversational) · Hindi (Fluent)",
  socials: {
    github: "https://github.com/Mohdtsf",
    linkedin: "https://www.linkedin.com/in/mohd-tauseef-ansari/",
    twitter: "https://x.com/MoTauseefAnsari",
    instagram:
      "https://www.instagram.com/mohd_tauseef.ansari?hvrq=NGp4b2wzNWFhdmFz",
    facebook: "https://www.facebook.com/share/1GSurZNmir/",
  },
  summary:
    "AI/ML Engineer with a full-stack background, specializing in Python, LangChain, RAG pipelines, vector databases, and modern Next.js applications — backed by an M.Sc. in Cyber Security & Digital Forensics.",
};

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Software Development Engineer I",
    company: "Cirotechs",
    location: "New Delhi",
    period: "Jan 2026 – Present",
    current: true,
    bullets: [
      "Built AI agents and end-to-end RAG pipelines using Python, LangChain, GPT-4.1 Mini, Qdrant, and OpenAI text-embedding-3-large.",
      "Developed CRM features across 10+ modules, 20+ reusable React/TypeScript components (-40% duplicate code), and 15+ REST API endpoints.",
    ],
  },
  {
    role: "Front-End Developer Intern",
    company: "Scan0 Software",
    location: "Bangalore",
    period: "Feb 2025 – Aug 2025",
    bullets: [
      "Engineered 15+ reusable UI components in Next.js, React, TypeScript, and Tailwind CSS, cutting dev time by ~30%.",
      "Shipped 8+ accessible, API-driven pages with real-time state management.",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "RD ECom.",
    location: "Mumbai",
    period: "Sept 2022 – Mar 2023",
    bullets: [
      "Built responsive interfaces with HTML, CSS, and JavaScript to improve mobile usability.",
      "Maintained the WordPress platform at 99% uptime.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "M.Sc. Cyber Security & Digital Forensics",
    institution: "Aligarh Muslim University",
    period: "2023 – 2025",
    score: "CGPA 8.04",
  },
  {
    degree: "B.Sc. (Hons) Physics",
    institution: "Aligarh Muslim University",
    period: "2019 – 2022",
    score: "CGPA 7.771",
  },
];

export type SkillCategory = {
  title: string;
  items: string[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "AI & Machine Learning",
    items: [
      "RAG Pipelines",
      "LangChain",
      "OpenAI API",
      "Gemini API",
      "Hugging Face",
      "Qdrant",
      "Scikit-learn",
      "NLP & Embeddings",
      "Pandas & NumPy",
    ],
  },
  {
    title: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "GSAP",
      "Framer Motion",
    ],
  },
  {
    title: "Backend & Databases",
    items: [
      "Python",
      "FastAPI",
      "Django / DRF",
      "Node.js",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "SQLite",
    ],
  },
  {
    title: "Cloud, DevOps & Security",
    items: [
      "Docker",
      "AWS",
      "Azure",
      "Git & GitHub",
      "Linux",
      "Vercel",
      "OAuth 2.0 / RBAC",
      "Cyber Security",
    ],
  },
];

export type ProjectItem = {
  id: string;
  title: string;
  subtitle: string;
  category: "AI & ML" | "Security" | "Full-Stack";
  featured?: boolean;
  year: string;
  shortDesc: string;
  fullDesc: string;
  techStack: string[];
  features: string[];
  github: string;
  demo?: string;
  image: string;
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "resumematch",
    title: "ResumeMatch",
    subtitle: "AI Resume Analyzer",
    category: "AI & ML",
    featured: true,
    year: "2025",
    shortDesc:
      "Compares resumes against job descriptions to return real-time ATS scores and actionable improvements.",
    fullDesc:
      "Independently conceived, built, and shipped an AI-powered analyzer that parses PDF resumes, compares them against target job descriptions using LLM APIs, and returns ATS compatibility scores, keyword gaps, and section-by-section rewrite suggestions.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "LLM API"],
    features: [
      "Real-time semantic ATS compatibility scoring",
      "Automated PDF parsing and section breakdown",
      "Actionable keyword gap & improvement feedback",
    ],
    github: "https://github.com/Mohdtsf/resumatch",
    demo: "https://resumatch-kappa.vercel.app/",
    image: "/ResuMatch.png",
  },
  {
    id: "netwatch-ai",
    title: "NetWatch AI",
    subtitle: "Self-Hosted Network Security",
    category: "Security",
    featured: true,
    year: "2025",
    shortDesc:
      "Open-source platform combining device fingerprinting, DNS blocking, VPN routing, and ML anomaly detection in 600 MB RAM.",
    fullDesc:
      "Engineered from a blank slate with no predefined spec. Ingests mDNS, SSDP, DHCP, and TCP fingerprint signals enriched via the Fingerbank API into a self-learning SQLite database, detects anomalies using scikit-learn Isolation Forest, and runs full-stack via Docker Compose within a 600 MB RAM footprint.",
    techStack: ["Python", "FastAPI", "Next.js", "Docker", "SQLite"],
    features: [
      "Multi-protocol device fingerprinting + Fingerbank enrichment",
      "ML anomaly detection using scikit-learn Isolation Forest",
      "DNS-level ad blocking, VPN routing & 600 MB Docker stack",
    ],
    github: "https://github.com/Mohdtsf/netwatch-ai",
    demo: "",
    image: "/AI-Driven Network Traffic Analysis And Visualization Tool.png",
  },
  {
    id: "pickabook",
    title: "Pickabook",
    subtitle: "AI Book Personalization",
    category: "AI & ML",
    year: "2025",
    shortDesc:
      "Personalizes children's book illustrations from a photo using MediaPipe face detection and Replicate img2img.",
    fullDesc:
      "Detects and crops faces with MediaPipe, stylizes them via Replicate img2img models, and composites them cleanly into book illustration templates using Pillow and OpenCV behind a FastAPI backend and Next.js frontend.",
    techStack: ["Next.js", "FastAPI", "MediaPipe", "OpenCV"],
    features: [
      "Automated face detection & alignment with MediaPipe",
      "AI stylization via Replicate img2img models",
      "Seamless template compositing with OpenCV & Pillow",
    ],
    github: "https://github.com/Mohdtsf/pickabook-prototype-assignment",
    demo: "https://pickabook-prototype-assignment.vercel.app/",
    image: "/Pickabook - AI Children's Book Personalization.png",
  },
  {
    id: "aes-encrypt",
    title: "Image Crypt",
    subtitle: "AES Image Encryption",
    category: "Security",
    year: "2024",
    shortDesc:
      "Secure Flask utility to encrypt and decrypt images using symmetric AES and SHA-256 derived keys.",
    fullDesc:
      "Demonstrates safe local image cryptography with AES symmetric encryption and SHA-256 passphrase hashing without storing plaintext files on disk.",
    techStack: ["Python", "Flask", "AES", "SHA-256"],
    features: [
      "Symmetric AES encryption for image payloads",
      "SHA-256 hashed passphrase key derivation",
      "Zero plaintext disk persistence",
    ],
    github: "https://github.com/Mohdtsf",
    demo: "https://image-encrypt-decrypt-using-aes-with-flask.vercel.app/",
    image: "/Image Encrypt-Decrypt Using AES With Flask.png",
  },
  {
    id: "django-chat",
    title: "Django Real-Time Chat",
    subtitle: "WebSocket Messaging",
    category: "Full-Stack",
    year: "2024",
    shortDesc:
      "Authenticated real-time messaging built with Django Channels, WebSockets, and persistent SQL storage.",
    fullDesc:
      "A concurrent real-time chat platform featuring user auth, WebSocket messaging via Django Channels, and persistent SQL conversation history in a clean responsive layout.",
    techStack: ["Django", "WebSockets", "Python", "SQL"],
    features: [
      "User authentication & session handling",
      "Instant messaging via Django Channels & WebSockets",
      "Persistent SQL chat history",
    ],
    github: "https://github.com/Mohdtsf/Chatting-App-Using-Django",
    demo: "",
    image: "/Django Real-Time Chat Application.png",
  },
];

export type FreelanceProject = {
  id: string;
  title: string;
  location: string;
  category: string;
  shortDesc: string;
  demo: string;
  image: string;
  techStack: string[];
};

export const FREELANCE_PROJECTS: FreelanceProject[] = [
  {
    id: "luxe-enhance",
    title: "Luxe Enhance",
    location: "Dehradun, India",
    category: "Medical Aesthetics Clinic",
    shortDesc:
      "Clinical editorial website for Dr. Ankita Purohit's hair & skin clinic with booking, results, and 4.7/5 Google Reviews.",
    demo: "https://www.theluxeenhance.com/",
    image: "/luxe-enhance.jpg",
    techStack: ["Editorial UI", "Consultation Flow", "SEO"],
  },
  {
    id: "zr-impex",
    title: "ZR Impex",
    location: "India (Pan-India)",
    category: "Industrial B2B Website",
    shortDesc:
      "B2B catalogue for an ISO 9001:2015 CNC router and fiber laser manufacturer (1,450+ units installed) with quote requests & WhatsApp enquiries.",
    demo: "https://www.zrimpex.com/",
    image: "/zr-impex.jpg",
    techStack: ["B2B Catalogue", "WhatsApp Enquiry", "SEO"],
  },
  {
    id: "green-world",
    title: "Green World Solution",
    location: "Bangkok, Thailand",
    category: "Corporate 3D Website",
    shortDesc:
      "Bilingual EN/TH environmental engineering site featuring Three.js 3D visuals and smooth scroll storytelling.",
    demo: "https://green-world-solution-technology.vercel.app",
    image: "/green-world-solution-technology.png",
    techStack: ["Next.js", "Three.js", "i18n"],
  },
  {
    id: "arabisk",
    title: "Arabisk",
    location: "Kannauj / Mumbai",
    category: "Shopify E-commerce",
    shortDesc:
      "Custom Shopify Liquid storefront for a heritage Indian attar and fine fragrance house.",
    demo: "https://arabisk.co.in",
    image: "/Arabisk.png",
    techStack: ["Shopify", "Liquid", "SEO"],
  },
  {
    id: "aesthec",
    title: "Aesthec",
    location: "London, UK",
    category: "WooCommerce Store",
    shortDesc:
      "Luxury leather goods and fragrance storefront with multi-currency checkout and GDPR compliance.",
    demo: "https://aesthec.com",
    image: "/Aesthec.png",
    techStack: ["WordPress", "WooCommerce", "Elementor"],
  },
  {
    id: "usmania",
    title: "Usmania Helping Hands",
    location: "Aligarh, India",
    category: "NGO Platform",
    shortDesc:
      "Charitable platform with validated donation workflows and instant PDF receipts via jsPDF.",
    demo: "https://usmania-helping-hands-society.vercel.app",
    image: "/usmania-helping-hands-society.png",
    techStack: ["Next.js", "TypeScript", "jsPDF"],
  },
  {
    id: "top-antique",
    title: "Top Antique",
    location: "Moradabad, India",
    category: "Brand Landing Page",
    shortDesc:
      "Fast hand-crafted landing page with a cinematic video hero and curated home decor galleries.",
    demo: "https://top-antique.vercel.app",
    image: "/top-antique.png",
    techStack: ["HTML5", "CSS3", "JavaScript"],
  },
];

export const RESEARCH_PUBLICATION = {
  journal: "Journal of Information Systems Engineering and Management",
  badge: "Scopus Indexed",
  title:
    "A Hybrid Encryption Framework Combining AES S-Box Substitution with Modified ChaCha Stream Cipher",
  summary:
    "A lightweight hybrid scheme pairing AES S-box confusion with a reduced-round ChaCha20 stream cipher to secure medical images in resource-constrained Internet of Health Systems (IoHS).",
  url: "https://www.jisem-journal.com/index.php/journal/article/view/12619",
  metrics: [
    { value: "~7.997", label: "Information Entropy" },
    { value: ">99.5%", label: "NPCR Score" },
  ],
};
