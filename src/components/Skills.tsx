import { Code2, Layers, Server, Wrench } from 'lucide-react'
import Section from './Section'
import { skillGroups } from '../data/resume'

const icons = [Code2, Layers, Server, Wrench]

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Tech Stack"
      title="A full-stack toolkit, built for scale."
      subtitle="Technologies I use daily to design, build, and ship production software."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, i) => {
          const Icon = icons[i % icons.length]
          return (
            <div key={group.title} className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-4 flex items-center gap-2">
                <Icon size={18} className="text-accent-soft" />
                <p className="font-semibold text-text">{group.title}</p>
              </div>
              <ul className="space-y-2 text-sm text-text-muted">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
