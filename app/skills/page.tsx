import { skills } from "@/data/skills"
import SkillCard from "@/components/skills/SkillCard"

export default function SkillsPage() {
  return (
    <section className="py-20">

      <h1 className="text-4xl font-bold mb-10">
        My Skills
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {skills.map((category) => (
          <SkillCard
            key={category.title}
            category={category}
          />
        ))}
      </div>

    </section>
  )
}