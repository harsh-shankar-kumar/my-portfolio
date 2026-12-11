import { Layers } from 'lucide-react'
import Section from './Section'
import { projects } from '../data/resume'

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work, end-to-end."
      subtitle="Selected modules from production platforms — spanning frontend architecture to backend services."
    >
      <div className="space-y-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="grid overflow-hidden rounded-xl border border-border bg-surface md:grid-cols-[220px_1fr]"
          >
            <div className="flex items-center justify-center bg-gradient-to-br from-accent/20 to-surface p-8">
              <Layers size={40} className="text-accent-soft" />
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-text">
                  {project.title}
                  {project.subtitle && (
                    <span className="ml-2 text-sm font-normal text-text-muted">
                      ({project.subtitle})
                    </span>
                  )}
                </h3>
                <span className="text-xs uppercase tracking-wide text-accent-soft">
                  {project.company}
                </span>
              </div>

              <p className="mt-2 text-sm text-text-muted">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-bg px-3 py-1 text-xs text-text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="mt-4 space-y-1.5 text-sm text-text-muted">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-muted" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
