import { skillsData, type Skill } from "@/data/skills";
import Reveal from "./reveal";
import { SectionHeader } from "./sections";

const isDesign = (s: Skill) => s.category === "Graphic Design";

const groups = [
  { title: "Graphic Design", skills: skillsData.filter(isDesign) },
  { title: "Web Development", skills: skillsData.filter((s) => !isDesign(s)) },
];

export default function Skills() {
  return (
    <section id="skills" className="zone zone-skills py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Professional Skills"
          title="Equal depth in design and development."
        />

        <div className="grid gap-16 md:grid-cols-2">
          {groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.15}>
              <p className="mb-10 font-serif text-2xl text-gold">{group.title}</p>

              <ul className="space-y-6">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="flex items-center justify-between gap-4 text-sm">
                      <span className="text-ink/90">{skill.name}</span>
                      <span className="text-xs text-mist">{skill.category}</span>
                    </div>

                    <div className="mt-3 h-[2px] w-full bg-white/10">
                      <div
                        className="h-[2px] bg-gold"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}