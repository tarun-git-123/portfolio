import { projects } from "@/data/projects"
import { notFound } from "next/navigation"

export async function generateStaticParams(){
    return projects.map((project) => ({
        slug: project.slug
    }))
}

interface Props {
    params: Promise<{
        slug: string
    }>
}

export default async function ProjectDetail({ params }: Props) {

    const { slug } = await params;

    const project = projects.find(
        (p) => p.slug === slug
    )

    if (!project) {
        return notFound()
    }

    return (
        <section className="py-20 max-w-3xl">

            <h1 className="text-4xl font-bold mb-6">
                {project.title}
            </h1>

            <p className="text-gray-400 mb-6">
                {project.description}
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
                {project.tech.map((tech) => (
                    <span
                        key={tech}
                        className="border border-gray-700 px-3 py-1 rounded text-sm"
                    >
                        {tech}
                    </span>
                ))}
            </div>

            <div className="flex gap-6">
                <a
                    href={project.github}
                    className="underline"
                >
                    View Code
                </a>

                <a
                    href={project.live}
                    className="underline"
                >
                    Live Demo
                </a>
            </div>

        </section>
    )
}