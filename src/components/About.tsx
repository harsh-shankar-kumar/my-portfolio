import { GraduationCap } from 'lucide-react'
import Section from './Section'
import { education, highlights, profile } from '../data/resume'

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="An engineer who ships, not just code."
      subtitle="A closer look at how I approach building enterprise software."
    >
      <div className="grid gap-10 md:grid-cols-[280px_1fr] md:items-start">
        <div className="mx-auto flex w-full max-w-[280px] flex-col gap-4">
          <div className="flex aspect-square w-full items-center justify-center rounded-2xl border border-border bg-surface">
            <span className="text-6xl font-bold text-accent-soft">{profile.initials}</span>
          </div>
          <div className="rounded-xl border border-border bg-surface p-4 text-center">
            <p className="text-lg font-semibold text-text">{profile.yearsExperience}</p>
            <p className="text-sm text-text-muted">{profile.location}</p>
          </div>
        </div>

        <div>
          <p className="text-text-muted">{profile.summary}</p>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
            <GraduationCap className="mt-0.5 shrink-0 text-accent-soft" size={20} />
            <div>
              <p className="font-medium text-text">{education.degree}</p>
              <p className="text-sm text-text-muted">
                {education.school} · {education.year}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-surface p-5 transition-colors hover:bg-surface-hover"
              >
                <p className="font-semibold text-text">{item.title}</p>
                <p className="mt-2 text-sm text-text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
