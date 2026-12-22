export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  role: string;
  company: string;
  year: number;
  image: string;
  images: string[];
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
};

export const workData: Project[] = [
  {
    slug: "ad-banner-inventory",
    title: "Ad Banner Inventory",
    subtitle: "Digital ad slot ratecard for Suara.com",
    description:
      "A ratecard landing page showcasing Suara.com's ad inventory by category, helping prospective advertisers explore banner formats and placements in one clean, easy-to-browse page.",
    category: "Landing Page",
    role: "Frontend Developer",
    company: "Suara.com",
    year: 2026,
    image: "/images/project/ads-inventory/mockup.webp",
    images: [
      "/images/project/ads-inventory/home.webp",
      "/images/project/ads-inventory/img2.webp",
      "/images/project/ads-inventory/img3.webp",
    ],
    techStack: ["HTML", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://inventory.arkadia.me/",
    repoUrl: "https://github.com/MaulanaHidayatulloh/Inventory-Iklan-Suara-V2",
  },

  {
    slug: "top-up-suara",
    title: "Top Up Suara",
    subtitle: "Online Top Up & Bill Payment Website",
    category: "Website",
    role: "Frontend Developer",
    description:
      "The front end of a multi-page top up and bill payment website for Suara.com, covering e-wallets (GoPay, DANA, OVO, and more), mobile credit, data packages, PLN, and BPJS. I built the interface for a six-step flow, from choosing a service and entering account details to selecting a payment method, confirming payment, and viewing the transaction summary. Built with HTML, Tailwind CSS, and JavaScript, with shared page templates driven by a service config, WebP images, and self-hosted fonts. The transaction and payment system is not part of my scope.",
    company: "Suara.com",
    year: 2026,
    image: "/images/project/topup-suara/mockup.webp",
    images: [
      "/images/project/topup-suara/img1.webp",
      "/images/project/topup-suara/img2.webp",
      "/images/project/topup-suara/img3.webp",
      "/images/project/topup-suara/img4.webp",
    ],
    techStack: ["HTML", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://topup.suara.com/",
    repoUrl: "https://github.com/kuncoro-0927/top-up-suara.com",
  },

  {
    slug: "suara-islam",
    title: "Suara Islam",
    subtitle: "Daily Islamic worship and reference portal",
    description:
      "An Islamic website that brings together the Quran, hadith, daily prayers, tahlil, Asmaul Husna, a calendar, and prayer times in one place. Built with Next.js, React, and Tailwind CSS, using data from the myQuran API.",
    category: "Website",
    role: "Frontend Developer",
    company: "Suara.com",
    year: 2026,
    image: "/images/project/suara-islam/mockup.webp",
    images: [
      "/images/project/suara-islam/img1.webp",
      "/images/project/suara-islam/img2.webp",
      "/images/project/suara-islam/img3.webp",
    ],
    techStack: ["Next.js", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://islam.suara.com/",
    repoUrl: "https://github.com/kuncoro-0927/suara-islam",
  },

  {
    slug: "geo-suara",
    title: "Generative Engine Optimization by Suara.com",
    subtitle:
      "Positioning Brand in the AI Search Era: From Citation to Conversion",
    description:
      "A GEO (Generative Engine Optimization) service presentation for Arkadia Digital Media, built to help brands get cited by AI search engines such as ChatGPT, Google AI, Perplexity, and Copilot. It covers the shift from SEO to GEO, a three-tier engagement model (Diagnostic, Implementation, AI Narrative), internal tools for content audit, content creation, and monitoring, and a KPI framework tracking citation rate, AI referral traffic, and conversion. A case study on AI narrative management shows how GEO-formatted Suara.com articles changed the way AI Overview describes a brand.",
    category: "Landing Page",
    role: "Frontend Developer",
    company: "Suara.com",
    year: 2026,
    image: "/images/project/GEO-suara/mockup.webp",
    images: [
      "/images/project/GEO-suara/img1.webp",
      "/images/project/GEO-suara/img2.webp",
      "/images/project/GEO-suara/img3.webp",
      "/images/project/GEO-suara/img4.webp",
    ],
    techStack: ["HTML", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://geo-suaracom.vercel.app/", // isi kalau ada
    repoUrl: "", // isi kalau ada
  },

  {
    slug: "gemi-ai",
    title: "Gemi AI",
    subtitle: "AI-powered personal finance app",
    description:
      'A personal finance app for keeping track of your budget, balance, and expenses, with AI assistance for smarter money habits. The name comes from the Javanese saying "gemi nastiti ngati ati", about being thrifty and careful. Built with Next.js, Supabase, and Tailwind CSS.',
    category: "Web App",
    role: "Fullstack Developer",
    company: "Personal Project",
    year: 2026,
    image: "/images/project/gemi-ai/mockup2.webp",
    images: [
      "/images/project/gemi-ai/img1.webp",
      "/images/project/gemi-ai/img2.webp",
      "/images/project/gemi-ai/img3.webp",
    ],
    techStack: ["Next.js", "Tailwind CSS", "Supabase", "TypeScript"],
    liveUrl: "https://gemi-ai-finance.vercel.app",
    repoUrl: "https://github.com/kuncoro-0927/spendly",
  },
  {
    slug: "kalmia-coffee",
    title: "Kalmia Coffee",
    subtitle: "Coffee Shop Landing Page with AI Chatbot",
    description:
      "Kalmia Coffee is a multi-section React and Tailwind CSS landing page built for a coffee shop brand, featuring smooth scroll-triggered animations powered by GSAP. The site includes an integrated AI chatbot widget backed by a Node.js/Express server connected to the Groq API, giving visitors an interactive way to ask questions directly on the page.",
    category: "Landing Page",
    role: "Frontend Developer",
    company: "Personal",
    year: 2026,
    image: "/images/project/kalmia/index.webp",
    images: [
      "/images/project/kalmia/img1.webp",
      "/images/project/kalmia/img2.webp",
      "/images/project/kalmia/img3.webp",
      "/images/project/kalmia/img4.webp",
    ],
    techStack: ["React", "Tailwind CSS", "GSAP"],
    liveUrl: "https://kalmiacoffee.netlify.app/",
    repoUrl: "https://github.com/username/kalmia-coffee",
  },
  {
    slug: "faza-frame",
    title: "Faza Frame",
    subtitle: "E-Commerce Platform for Art and Frames",
    description:
      "Faza Frame is an e-commerce website developed to digitize the sales process of Faza Frame. The platform enables product management, transaction handling, and online payments integrated with Midtrans, making the sales process more efficient and easily accessible for customers.",
    category: "E-Commerce",
    role: "Fullstack Developer",
    company: "Graduation Project",
    year: 2025,
    image: "/images/project/faza_frame/mockup.webp",
    images: [
      "/images/project/faza_frame/ff1.webp",
      "/images/project/faza_frame/ff2.webp",
      "/images/project/faza_frame/ff3.webp",
      "/images/project/faza_frame/ff4.webp",
    ],
    techStack: ["React", "Tailwind CSS"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/username/kalmia-coffee",
  },
  {
    slug: "cultivo",
    title: "Cultivo",
    subtitle: "Agrotourism Ticket Booking Platform",
    description:
      "Cultivo is a web platform that helps users discover and book nature tourism and agricultural destinations across Indonesia. The website showcases various attractions, enables online ticket booking, and delivers an educational and enjoyable experience.",
    category: "Web App",
    role: "Fullstack Developer",
    company: "Infinite Learning",
    year: 2024,
    image: "/images/project/cultivo/homepage.webp",
    images: [
      "/images/project/cultivo/cultivo1.webp",
      "/images/project/cultivo/cultivo2.webp",
      "/images/project/cultivo/cultivo3.webp",
      "/images/project/cultivo/cultivo4.webp",
    ],
    techStack: ["React", "Tailwind CSS", "React Router"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/username/kalmia-coffee",
  },
];
