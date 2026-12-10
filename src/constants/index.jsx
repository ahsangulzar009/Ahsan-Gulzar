import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";
import project4 from "../assets/project4.png";
import project5 from "../assets/project5.png";
import project6 from "../assets/project6.png";
import project7 from "../assets/project7.png";
import project8 from "../assets/project8.png";
import project9 from "../assets/project9.png";
import personImage from "../assets/testimonial.jpg";


import { RiJavascriptLine, RiReactjsLine, RiNextjsFill } from "react-icons/ri";
import { DiNodejs } from "react-icons/di";
import { SiMongodb, SiTailwindcss, SiTypescript, SiRedis, SiGithubactions, SiExpress, SiRabbitmq, SiPython, SiFastapi, SiLangchain } from "react-icons/si";
import { FaAws, FaDocker } from "react-icons/fa6";

export const NAVIGATION_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Work Experience", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const PROFILE = {
  name: "Ahsan Gulzar",
  role: "FullStack AI Developer",
  subheading:` I.m Full-Stack AI Developer with 1.5+ year of experience building SaaS, e-commerce, and AI-powered applications with Next.js, TypeScript, Node.js, Python, FastAPI, and PostgreSQL. From multi-tenant platforms to LangChain and LangGraph agents, I focus on fast, reliable products that solve real business problems.`,
};

export const PROJECTS = [
  {
    id: 9,
    title: "InvoiceFlow AI",
    description:
      "An AI-powered invoice generator that helps freelancers and small businesses create, manage, and export professional invoices. Users can simply describe an invoice in plain language, and AI converts it into structured invoice data, including client details, line items, taxes, and totals. It also provides business profile management, complete invoice CRUD, live calculations, PDF export, and a dashboard with currency-wise financial statistics. Built from scratch with a clean architecture, organized project structure, and modern UI/UX.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Prisma 7",
      "Neon PostgreSQL",
      "Zod",
      "React Hook Form",
      "LangChain",
      "Google Gemini",
    ],
    imgSrc: project9,
    link: "https://invoiceflow-aiinvoice.vercel.app",
  }, ,
  {
    id: 7,
    title: "TripMate AI",
    description:
      "An AI travel assistant that plans trips from simple chat messages. Users describe what they want, and the assistant suggests destinations, finds flights, and builds a complete itinerary. It uses Tavily for live web search and Aviationstack for flight data. Conversations are saved in PostgreSQL using LangGraph checkpoints, so users can continue their trip planning anytime without losing context.",
    techStack: ["FastAPI", "LangChain", "LangGraph", "Groq", "PostgreSQL", "Tavily", "Aviationstack"],
    imgSrc: project7,
    link: "https://github.com/ahsangulzar009/TripMate-AI---A-Multi-Agent-Travel-Planner",
  },
  {
    id: 8,
    title: "Airbnb Clone",
    description:
      "A full-stack property rental platform featuring listing creation, search and filtering, booking management, and user authentication. Containerized with Docker and deployed on AWS EC2, with a GitHub Actions CI/CD pipeline for automated builds and deployments.",
    techStack: ["Next.js", "PostgreSQL", "Docker", "AWS EC2", "GitHub Actions"],
    imgSrc: project8,
    link: "http://47.130.181.141/",
  },
  {
    id: 6,
    title: "Venfox",
    description:
      "Contributed to a production-grade full-stack platform during internship. Built and integrated REST API endpoints, fixed UI performance issues, and connected frontend components with backend systems. Worked closely with senior developers in an agile environment to deliver real features used in production.",
    techStack: ["Next.js", "TypeScript", "Hono.js", "REST APIs", "TailwindCSS", "Primsa ORM", "PostgreSQL", "Zod"],
    imgSrc: project6,
    link: "https://admin.venfox.com",
  },
  {
    id: 4,
    title: "B-Docs – Real-time Collaborative Document",
    description:
      "A collaborative document editing platform that allows multiple users to edit in real-time. It features live cursors, version history, and user authentication for secure collaboration.",
    techStack: ["NextJS", "Shadcn UI", "Convex Database", "Live blocks", "TipTap editor", "Clerk", "Tailwind CSS", "Zustand"],
    imgSrc: project4,
    link: "https://b-docx.vercel.app/",
  },
  {
    id: 3,
    title: "Companies Review System",
    description: "Company Reviews System lets users share honest experiences and explore genuine company ratings. It helps people make informed decisions through real customer feedback, building a clear picture of company performance.",
    techStack: ["React", "TailwindCSS", "ShadcnUI", "NextJs", "TypeScript", "JavaScript", "NodeJs",],
    imgSrc: project3,
    link: "https://companies-review-system.vercel.app/"
  },
];

export const SKILLS = [
  {
    name: "JavaScript",
    icon: <RiJavascriptLine className="text-yellow-500 size-9" />,
  },
  {
    name: "TypeScript",
    icon: <SiTypescript className="text-[#3178C6] size-9" />,
  },
  {
    name: "NextJS",
    icon: <RiNextjsFill className="size-9" />
  },
  {
    name: "ReactJS",
    icon: <RiReactjsLine className="text-blue-400 size-9" />,
  },
  {
    name: "ExpressJS",
    icon: <SiExpress className="text-green-500 size-10 -mb-2" />,
  },
  {
    name: "NodeJS",
    icon: <DiNodejs className="text-green-500 size-20 -mt-7 -mb-6" />,
  },
  {
    name: "Python",
    icon: <SiPython className="text-[#3776AB] size-9" />,
  },
  {
    name: "FastAPI",
    icon: <SiFastapi className="text-[#009688] size-9" />,
  },
  {
    name: "LangChain",
    icon: <SiLangchain className="text-[#1C3C3C] dark:text-white size-10 -mb-1" />,
  },
  {
    name: "MongoDB",
    icon: <SiMongodb className="text-green-600 size-9" />,
  },
  {
    name: "PostgresSQL",
    icon: (
      <img src="/postgres.svg" alt="PostgresSQL" className="size-12 -mb-2" />
    )
  },
  {
    name: "Redis",
    icon: <SiRedis className="text-[#D82C20] size-10 -mb-2" />
  },
  {
    name: "GitHub Actions",
    icon: <SiGithubactions className="text-[#2088FF] size-10 -mb-2" />
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-teal-400 size-9" />,
  },
  {
    name: "HonoJs",
    icon: (
      <img src="/honojs.svg" alt="HonoJS" className="size-12 -mb-2" />
    )
  },
  {
    name: "NestJs",
    icon: (
      <img src="/nestjs.svg" alt="NestJS" className="size-12 -mb-2" />
    )
  },
  {
    name: "GraphQL",
    icon: (
      <img src="/graphql.svg" alt="GraphQL" className="size-12 -mb-2" />
    )
  },
  {
    name: "Docker",
    icon: <FaDocker className="text-[#3498db] size-9" />,
  },
  {
    name: "AWS (S3, EC2)",
    icon: <FaAws className="size-12 -mb-3" />,
  },
  {
    name: "RabbitMQ",
    icon: <SiRabbitmq className="text-[#FF6600] size-9 " />,
  }
];

export const EXPERIENCES = [
  {
    yearRange: "Fab 2026 - Nov 2026",
    role: "FullStack Developer",
    company: "Venofox",
    description:
      "Developed and maintained a full-stack eCommerce platform inspired by Shopify, implementing core marketplace features including product management, inventory handling, and order workflows while contributing to scalable application development and system optimization.",
    techStack: ["TypeScript", "ReactJS", "NextJS", "HonoJS", "PostgresSQL", "Zod", "Zustand"],
  },
  {
    yearRange: "2026",
    role: "Full-Stack Developer",
    company: "Fiverr Client",
    description:
      "Designed and developed InvoiceFlow, an AI-powered invoice generator from scratch. Implemented secure authentication, business profile management, complete invoice CRUD, AI-powered invoice generation using LangChain and Google Gemini, live tax calculations, PDF export, and an analytics dashboard. Focused on clean architecture, reusable components, responsive UI, and a well-structured codebase.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Prisma 7",
      "PostgreSQL",
      "LangChain",
      "Google Gemini",
      "Zod",
    ],
  },
  {
    yearRange: "2025 - 2026",
    role: "Full Stack Developer",
    company: "Personal Project",
    description:
      "Led a team in developing and maintaining web applications using JavaScript, React.js, and Node.js. Implemented RESTful APIs and integrated with MongoDB databases. Collaborated with stakeholders to define project requirements and timelines.",
    techStack: ["TypeScript", "React.js", "Nextjs", "MongoDB"],
  },
  {
    yearRange: "2025 - 2026",
    role: "Full Stack Developer",
    company: "Personal Project",
    description:
      "Built AI-powered and full-stack applications including TripMate AI (FastAPI, LangGraph, Groq) and an Airbnb clone deployed on AWS EC2 with Docker and GitHub Actions CI/CD.",
    techStack: ["Python", "FastAPI", "LangGraph", "Next.js", "PostgreSQL", "Docker"],
  },
];

export const EDUCATION = [
  {
    id: 1,
    degree: "Bachelor of Information Technology",
    institution: "Quaid-I-Azam University, Islamabad",
    duration: "2021 - 2025",
    description:
      "Graduated with honors in Information Technology, focusing on algorithms, data structures, and Full Stack development. Completed a \"Financial Advisor\"  project on scalable cloud architectures.",
  }
];

export const TESTIMONIAL = {
  name: "Ali Zain",
  title: "CEO, TechCorp",
  quote:
    "Working with \"Ahsan Gulzar\" was a game-changer. His expertise in full-stack development helped us scale our product with ease. His attention to detail and passion for quality are unmatched.",
  image: personImage,
};
