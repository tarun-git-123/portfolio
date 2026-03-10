import { Experience } from "@/types"

type Props = {
  experience: Experience
}

export default function ExperienceCard({ experience }: Props) {
  return (
    <div className="relative pl-8">

      {/* Timeline Line */}
      <div className="absolute left-1 top-0 bottom-0 w-[2px] bg-gray-300 dark:bg-gray-700"></div>

      {/* Timeline Dot */}
      <div className="absolute left-0 top-2 w-3 h-3 bg-blue-600 rounded-full"></div>

      <div className="bg-gray-300 dark:bg-neutral-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:shadow-lg transition">

        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          {experience.role}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          {experience.company} • {experience.duration}
        </p>

        {experience.location && (
          <p className="text-sm text-gray-500 dark:text-gray-500">
            {experience.location}
          </p>
        )}

        <ul className="mt-4 space-y-2 text-gray-700 dark:text-gray-300 text-sm">
          {experience.description.map((item, index) => (
            <li key={index}>• {item}</li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mt-4">
          {experience.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </div>
  )
}