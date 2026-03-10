export interface Project {
  id: number
  title: string
  slug: string
  description: string
  tech: string[]
  github: string
  live: string
}

export type Experience = {
  company: string
  role: string
  duration: string
  location?: string
  description: string[]
  technologies: string[]
}

export interface SkillCategory {
  title: string
  skills: string[]
}
