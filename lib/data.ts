import type { StaticImageData } from "next/image";
import profilePhotoo from "@/app/assets/my photo/photo2.png";
import axioraLogo from "@/app/assets/projects/AxioraFx logo.png";
import gohikelyLogo from "@/app/assets/projects/gohikely logo.png";
import studsLogo from "@/app/assets/projects/studs logo.png";
import subhaLaxmiLogo from "@/app/assets/projects/subhalaxmijewellery logo.png";
import swarnaLogo from "@/app/assets/projects/Swarnа ERP logo.png";

export const site = {
  name: "Aman Verma",
  domain: "amanverma.com.np",
  url: "https://amanverma.com.np",
  title: "Aman Verma | Aman | Full Stack Developer & Software Engineer in Nepal",
  tagline: "Aman Verma portfolio for SaaS, ERP, and AI product engineering.",
  role: "Full Stack Developer · Software Engineer · UI/UX Designer · System Architect",
  location: "Nepal",
  status: "Bachelor's Student (IT) · Junior Software Developer",
  email: "hello@amanverma.com.np",
  github: "https://github.com/aman999ver",
  linkedin: "https://www.linkedin.com/in/aman-verma-97824236a/",
  photo: profilePhotoo,
  description:
    "Aman Verma is a Full Stack Developer and Software Engineer in Nepal. This portfolio showcases SaaS, ERP, and AI products like SwarnaERP, AxioraFX, and GoHikely, built with Next.js, NestJS, PostgreSQL, and cloud-native architecture.",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "4+", label: "Production-grade systems shipped" },
  { value: "15+", label: "Technologies in active use" },
  { value: "5", label: "Industries built for" },
  { value: "1", label: "Long-term goal: SaaS at scale" },
];

export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Interfaces that feel instant and inevitable.",
    items: [
      "React & Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Progressive Web Apps",
      "Component Architecture",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "APIs built to survive real traffic.",
    items: [
      "Node.js & NestJS",
      "Express.js",
      "REST API Design",
      "JWT & RBAC",
      "Webhooks",
      "API Security",
    ],
  },
  {
    id: "data",
    title: "Data & Infrastructure",
    blurb: "Storage and delivery that scale quietly.",
    items: [
      "PostgreSQL & MySQL",
      "MongoDB",
      "Prisma ORM",
      "Redis",
      "Docker & Docker Compose",
      "Linux & Nginx",
    ],
  },
  {
    id: "product",
    title: "Product & AI",
    blurb: "From wireframe to working model.",
    items: [
      "Figma & Design Systems",
      "OpenAI & Gemini APIs",
      "Prompt Engineering",
      "AI Workflow Automation",
      "React Native & Expo",
      "Multi-Tenant SaaS Architecture",
    ],
  },
];

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "NestJS",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Redis",
  "Docker",
  "Tailwind CSS",
  "MongoDB",
  "React Native",
  "WebSockets",
  "Nginx",
  "GitHub Actions",
  "Figma",
];

export const seoKeywords = [
  "Aman Verma",
  "Aman",
  "amanverma",
  "Aman Verma portfolio",
  "Full Stack Developer",
  "Full Stack Developer Nepal",
  "Software Engineer Nepal",
  "Next.js Developer",
  "SaaS Developer",
  "ERP Development",
  "React Developer Nepal",
  "NestJS Developer",
  "Web Developer Nepal",
  "Software Engineer",
  "Portfolio",
  "SwarnaERP",
  "AxioraFX",
  "GoHikely",
  "AI Developer",
];

export const experience = [
  {
    period: "Current",
    role: "Junior Software Developer",
    org: "Internship",
    description:
      "Building modern web applications end-to-end — from component architecture to API integration — inside a production React codebase.",
    points: [
      "Frontend development with React and reusable component systems",
      "API integration and state management for live product features",
      "Responsive, accessible UI implementation across devices",
      "Cross-functional collaboration with design and backend teams",
    ],
  },
  {
    period: "Ongoing",
    role: "Founder & Lead Engineer",
    org: "Independent SaaS Projects",
    description:
      "Designing and building SwarnaERP, AxioraFX, and other multi-tenant platforms end-to-end — architecture, backend, frontend, and deployment.",
    points: [
      "Multi-tenant SaaS architecture with role-based permissions",
      "Backend systems in NestJS with PostgreSQL and Redis",
      "Real-time features using WebSockets and event-driven design",
      "Full deployment pipeline: Docker, VPS, Nginx, CI/CD",
    ],
  },
  {
    period: "Education",
    role: "Bachelor's in Information Technology",
    org: "Nepal",
    description:
      "Coursework spanning software engineering, database systems, computer networks, and artificial intelligence.",
    points: [
      "Software Engineering & System Analysis",
      "Database Systems & Computer Networks",
      "Web Development & Artificial Intelligence",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  category: string;
  year: string;
  status: "Completed" | "In Progress";
  summary: string;
  description: string;
  features: string[];
  stack: string[];
  role: string;
  featured: boolean;
  logo: StaticImageData;
  github?: string;
  liveDemo?: string;
};

export const projects: Project[] = [
  {
    slug: "swarnaerp",
    name: "SwarnaERP",
    category: "Multi-Tenant SaaS · ERP",
    year: "2025",
    status: "Completed",
    summary: "A complete jewellery business management platform, built as a multi-tenant SaaS ERP.",
    description:
      "SwarnaERP helps jewellery businesses run every part of their operation — inventory, purchasing, sales, CRM, and billing — from one system. It's architected as a true multi-tenant SaaS product, not a single-store tool, with a monorepo structure designed to scale to thousands of organizations.",
    features: [
      "Multi-organization support with isolated tenant data",
      "Inventory, purchase, and warehouse management",
      "Built-in POS, barcode & QR code system",
      "Dynamic pricing engine and analytics dashboard",
      "Website builder and role-based permissions",
      "Branch management and detailed reporting",
    ],
    stack: ["Next.js 15", "NestJS", "PostgreSQL", "Prisma", "Redis", "Docker", "TurboRepo", "TypeScript"],
    role: "Solo architect & full-stack engineer",
    featured: true,
    logo: swarnaLogo,
  },
  {
    slug: "axiorafx",
    name: "AxioraFX",
    category: "FinTech · Trading Platform",
    year: "2025",
    status: "Completed",
    summary: "A modern trading platform for live forex and crypto markets with real-time data.",
    description:
      "AxioraFX brings live forex and crypto market data into a single trading dashboard — with a risk engine, portfolio tracking, and a full trading ledger. Real-time price feeds are streamed over WebSockets to keep charts and positions in sync with the market.",
    features: [
      "Live forex and crypto market data",
      "Real-time trading dashboard and portfolio management",
      "Risk engine with live charts",
      "WebSocket-powered data streaming",
      "Full trading ledger and history",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "Redis", "WebSockets", "Twelve Data API", "Binance API"],
    role: "Solo architect & full-stack engineer",
    featured: true,
    logo: axioraLogo,
  },
  {
    slug: "gohikely",
    name: "GoHikely",
    category: "AI · Outdoor Activity App",
    year: "2024",
    status: "Completed",
    summary: "An AI-powered outdoor app that recommends routes based on weather and user preferences.",
    description:
      "GoHikely helps people discover walking paths, hikes, treks, and city routes tailored to the day — combining live weather data, fitness preferences, and AI recommendations into a simple mobile experience.",
    features: [
      "Walking, hiking, trekking, and city route suggestions",
      "Weather-aware recommendations and planning",
      "Fitness-level and preference-based filtering",
      "Mobile-first route discovery experience",
    ],
    stack: ["React Native", "Expo", "AI APIs", "Weather APIs", "Maps Integration"],
    role: "Full-stack mobile developer",
    featured: true,
    logo: gohikelyLogo,
  },
  {
    slug: "subha-laxmi-jewellery",
    name: "Subha Laxmi Jewellery",
    category: "E-Commerce",
    year: "2024",
    status: "Completed",
    summary: "An SEO-optimized jewellery e-commerce platform built for the Nepali market.",
    description:
      "A production e-commerce platform for a real jewellery business, with live gold and silver pricing built directly into product listings, full checkout and payment integration, and an admin panel for day-to-day store management.",
    features: [
      "Dynamic gold and silver pricing engine",
      "Product and variant management",
      "Cart, checkout, and payment integration",
      "SEO-optimized storefront and admin panel",
    ],
    stack: ["Next.js", "Tailwind CSS", "Node.js", "SEO Optimization"],
    role: "Full-stack developer",
    featured: true,
    logo: subhaLaxmiLogo,
  },
  {
    slug: "studs-social-media",
    name: "Studs Social Media",
    category: "Social Platform",
    year: "2024",
    status: "In Progress",
    summary: "A student-focused social platform for sharing updates, collaborating, and building networks.",
    description:
      "Studs is a social media platform built specifically for students. It helps them connect, share updates, collaborate on projects, discuss academic topics, join communities, and build a safe educational network.",
    features: [
      "Student-focused communities and networking",
      "Project collaboration and academic discussion spaces",
      "Safe social sharing and profile-based identity",
      "Designed for educational and professional growth",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    role: "Full-stack developer",
    featured: false,
    logo: studsLogo,
  },
];

export const services = [
  {
    title: "Full Stack Web Development",
    description: "End-to-end web applications built on Next.js and Node — from database schema to deployed UI.",
  },
  {
    title: "SaaS & ERP Development",
    description: "Multi-tenant architecture, role-based access, and billing designed to support real businesses.",
  },
  {
    title: "REST API Development",
    description: "Secure, documented APIs with authentication, authorization, and rate limiting built in.",
  },
  {
    title: "UI/UX Design",
    description: "Wireframes, design systems, and interfaces in Figma that hold up in production.",
  },
  {
    title: "AI Integration",
    description: "OpenAI and Gemini-powered features — from chat interfaces to workflow automation.",
  },
  {
    title: "Cloud Deployment & DevOps",
    description: "Dockerized, CI/CD-ready deployments on VPS or Vercel, with Nginx and Linux server management.",
  },
];
