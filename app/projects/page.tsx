import { projects } from "@/data/projects"
import ProjectCard from "@/components/project/ProjectCard"

export default function ProjectsPage() {
  return (
    <section className="py-20">

      <h1 className="text-4xl font-bold mb-10">
        My Projects
      </h1>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>

    </section>
  )
}