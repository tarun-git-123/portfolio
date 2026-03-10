export interface Project {
  id: number
  title: string
  slug: string
  description: string
  tech: string[]
  github: string
  live: string
}

export interface SkillCategory {
  title: string
  skills: string[]
}