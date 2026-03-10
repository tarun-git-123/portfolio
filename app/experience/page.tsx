import { experiences } from "@/data/experience"
import ExperienceCard from "@/components/Experience/ExperienceCard"

export default function ExperiencePage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20">

      <header className="mb-16 text-center">
        <h1 className="text-4xl font-bold">
          Experience
        </h1>

        <p className="text-gray-400 mt-4">
          My professional journey as a full-stack developer building scalable web applications.
        </p>
      </header>

      <div className="space-y-10">
        {experiences.map((exp, index) => (
          <ExperienceCard
            key={index}
            experience={exp}
          />
        ))}
      </div>

    </main>
  )
}