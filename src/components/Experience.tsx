import Section from './Section'
import { experience } from '../data/resume'

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've built production software."
      subtitle="A track record of shipping enterprise features end-to-end, from first commit to production."
    >
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-2 top-2 bottom-2 w-px bg-border" />
        <div className="space-y-10">
          {experience.map((job) => (
            <div key={job.company} className="relative pl-10">
              <span className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-bg" />
              <div className="rounded-xl border border-border bg-surface p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent-soft">
                  {job.range} · {job.location}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-text">{job.title}</h3>
                <p className="text-sm text-text-muted">{job.company}</p>

                <ul className="mt-4 space-y-2 text-sm text-text-muted">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-muted" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-bg px-3 py-1 text-xs text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
