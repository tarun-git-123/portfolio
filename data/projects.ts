import { Project } from "@/types"

export const projects: Project[] = [
  {
    id: 1,
    title: "File Explorer",
    slug: "file-explorer",
    description:
      "A browser based file explorer built using React and Node.js",
    tech: ["React", "Node.js", "TypeScript"],
    github: "#",
    live: "#",
  },
  {
    id: 2,
    title: "Ecommerce CRM Integration",
    slug: "crm-integration",
    description:
      "Integrated third-party CRM with ecommerce checkout system",
    tech: ["Laravel", "API Integration"],
    github: "#",
    live: "#",
  },
  {
    id: 3,
    title: "Dynamic Funnel Builder",
    slug: "funnel-builder",
    description:
      "System that generates landing pages and deploys automatically",
    tech: ["Next.js", "MongoDB", "Vercel API"],
    github: "#",
    live: "#",
  },
  {
    id: 4,
    title: "Ecommerce Using Laravel",
    slug: "ecommerce-laravel",
    description:
      "A full featured ecommerce website built with Laravel and MySQL",
    tech: ["Laravel", "MySQL", "Bootstrap"],
    github: "#",
    live: "#",
  },
]