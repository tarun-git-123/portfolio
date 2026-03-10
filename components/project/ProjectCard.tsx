import { Project } from "@/types"
import Link from "next/link"
interface Props {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  return (
    <div className="border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition">

      <h3 className="text-xl font-semibold mb-2">
        <Link href={`/projects/${project.slug}`}>
    {project.title}
  </Link>
      </h3>

      <p className="text-gray-400 mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="text-xs border border-gray-700 px-2 py-1 rounded"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-4 text-sm">
        <a
          href={project.github}
          className="underline"
        >
          GitHub
        </a>

        <a
          href={project.live}
          className="underline"
        >
          Live
        </a>
      </div>

    </div>
  )
}