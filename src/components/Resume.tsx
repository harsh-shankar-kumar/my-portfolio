
import {
  Download,
  ExternalLink,
  FileText,
  BriefcaseBusiness,
  Code2,
  Server,
  Database,
  CheckCircle2,
} from 'lucide-react'

import Section from './Section'
import { profile, resumeFile, experience, projects, skillGroups } from '../data/resume'

const highlights = [
  {
    icon: BriefcaseBusiness,
    title: '3+ Years Experience',
    description: 'Professional Full Stack Development',
  },
  {
    icon: Code2,
    title: 'Frontend Development',
    description: 'React.js, Next.js, TypeScript',
  },
  {
    icon: Server,
    title: 'Backend Development',
    description: 'Python, FastAPI, REST APIs',
  },
  {
    icon: Database,
    title: 'Database & DevOps',
    description: 'MongoDB, Docker, CI/CD',
  },
]

export default function Resume() {

  return (
    <Section
      id="resume"
      eyebrow="MY RESUME"
      title="My experience, skills and journey."
      subtitle="Explore my professional experience, technical expertise, and projects. Download my resume for a complete overview."
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-8">

        {/* RESUME INTRODUCTION */}

        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 md:p-8">

          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div className="max-w-2xl">

              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15">
                  <FileText size={25} className="text-accent-soft" />
                </div>

                <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-text-muted">
                  Professional Resume
                </span>
              </div>

              <h3 className="text-2xl font-bold text-text md:text-3xl">
                {profile.name}
              </h3>

              <p className="mt-2 text-sm font-medium text-accent-soft">
                {profile.role}
              </p>

              <p className="mt-4 text-sm leading-7 text-text-muted">
                {profile.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {['React.js', 'Next.js', 'TypeScript', 'Python', 'FastAPI'].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border bg-bg px-3 py-1.5 text-xs font-medium text-text-muted"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* RESUME ACTIONS */}

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">

              <a
                href={resumeFile}
                download="Harsh_Shankar_Kumar_Resume.pdf"
                className="flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-soft hover:shadow-lg"
              >
                <Download size={17} />
                Download Resume
              </a>

              <a
                href={resumeFile}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border border-border bg-bg px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-accent-soft"
              >
                <ExternalLink size={17} />
                View Full Resume
              </a>

            </div>
          </div>
        </div>

        {/* PROFESSIONAL HIGHLIGHTS */}

        <div>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-text">
              Professional Highlights
            </h3>
            <p className="mt-1 text-sm text-text-muted">
              A quick overview of my professional capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {highlights.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <Icon size={20} className="text-accent-soft" />
                  </div>

                  <h4 className="text-sm font-semibold text-text">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-xs leading-6 text-text-muted">
                    {item.description}
                  </p>
                </div>
              )
            })}

          </div>
        </div>

        {/* EXPERIENCE SUMMARY */}

        <div className="rounded-xl border border-border bg-surface p-6">

          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-text">
                Professional Experience
              </h3>
              <p className="mt-1 text-sm text-text-muted">
                My professional journey so far.
              </p>
            </div>

            <BriefcaseBusiness
              size={22}
              className="text-accent-soft"
            />
          </div>

          <div className="flex flex-col gap-6">

            {experience.map((item) => (
              <div
                key={item.company}
                className="relative border-l border-border pl-5"
              >
                <div className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-accent" />

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">

                  <div>
                    <h4 className="font-semibold text-text">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-sm text-accent-soft">
                      {item.company}
                    </p>
                  </div>

                  <span className="text-xs text-text-muted">
                    {item.range}
                  </span>

                </div>

                <ul className="mt-3 space-y-2">
                  {item.points.slice(0, 3).map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm leading-6 text-text-muted"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-1 shrink-0 text-accent-soft"
                      />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-bg px-2.5 py-1 text-xs text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* TECHNICAL SKILLS */}

        <div className="rounded-xl border border-border bg-surface p-6">

          <div className="mb-5">
            <h3 className="text-lg font-semibold text-text">
              Technical Expertise
            </h3>
            <p className="mt-1 text-sm text-text-muted">
              Technologies and tools I work with.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            {skillGroups.map((group) => (
              <div key={group.title}>
                <h4 className="mb-3 text-sm font-semibold text-text">
                  {group.title}
                </h4>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border bg-bg px-3 py-2 text-xs text-text-muted transition-colors hover:border-accent hover:text-text"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* PROJECT SUMMARY */}

        <div className="rounded-xl border border-border bg-surface p-6">

          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-text">
                Featured Projects
              </h3>
              <p className="mt-1 text-sm text-text-muted">
                Selected projects from my professional experience.
              </p>
            </div>

            <Code2 size={22} className="text-accent-soft" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            {projects.map((project) => (
              <div
                key={project.title}
                className="rounded-lg border border-border bg-bg p-4 transition-colors hover:border-accent"
              >
                <h4 className="font-semibold text-text">
                  {project.title}
                </h4>

                <p className="mt-1 text-xs text-text-muted">
                  {project.company}
                </p>

                <p className="mt-3 text-sm leading-6 text-text-muted">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-surface px-2 py-1 text-xs text-text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* FINAL DOWNLOAD CTA */}

        <div className="rounded-xl border border-border bg-surface p-6 text-center">

          <h3 className="text-xl font-bold text-text">
            Interested in working together?
          </h3>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-text-muted">
            Download my complete resume to explore my experience,
            technical skills, and professional projects in detail.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-3">

            <a
              href={resumeFile}
              download="Harsh_Shankar_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-soft"
            >
              <Download size={17} />
              Download My Resume
            </a>

          </div>

        </div>

      </div>
    </Section>
  )
}
