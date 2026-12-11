import { Download, Mail, MapPin } from 'lucide-react'
import { profile, resumeFile } from '../data/resume'
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons'

const codeLines = [
  { indent: 0, text: <><span className="text-accent-soft">const</span> engineer = {'{'}</> },
  { indent: 1, text: <>name: <span className="text-emerald-400">'Harsh Shankar Kumar'</span>,</> },
  { indent: 1, text: <>role: <span className="text-emerald-400">'Full Stack Developer'</span>,</> },
  { indent: 1, text: <>stack: [<span className="text-emerald-400">'React'</span>, <span className="text-emerald-400">'Next.js'</span>, <span className="text-emerald-400">'Python'</span>,<span className="text-emerald-400">'JavaScript'</span>,<span className="text-emerald-400">'TypeScript'</span>],</> },
  { indent: 1, text: <>experience: <span className="text-orange-400">'3.2+ years'</span>,</> },
  { indent: 1, text: <>shipsProduction: <span className="text-orange-400">true</span>,</> },
  { indent: 0, text: '}' },
]

export default function Hero() {
  return (
    <section id="home" className="bg-grid relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.15),transparent_40%),radial-gradient(circle_at_80%_60%,rgba(96,165,250,0.12),transparent_45%)]" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-32">
        <div>
          <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent-soft">
            {/* {profile.eyebrow} */}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-text md:text-5xl">
            Hi, I'm <span className="text-accent-soft">Harsh Shankar Kumar</span>
            <br />
            I build{' '}
            <span className="bg-gradient-to-r from-accent-soft to-blue-400 bg-clip-text text-transparent">
              full-stack applications
            </span>{' '}
            that scale.
          </h1>

          <p className="mt-6 max-w-lg text-text-muted">{profile.heroIntro}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-text-muted">
            <span className="rounded-full border border-border bg-surface px-3 py-1">
              {profile.yearsExperience}
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={16} /> {profile.location}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={resumeFile}
              download
              className="flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-soft"
            >
              <Download size={18} /> Download Resume
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-text transition-colors hover:bg-surface-hover"
            >
              <Mail size={18} /> Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text-muted transition-colors hover:text-text"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text-muted transition-colors hover:text-text"
            >
              <LinkedinIcon size={18} />
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-xl border border-border bg-surface p-5 shadow-2xl shadow-black/40">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
              <span className="h-3 w-3 rounded-full bg-green-500/70" />
            </div>
            <pre className="overflow-x-auto font-mono text-sm leading-7 text-text-muted">
              {codeLines.map((line, i) => (
                <div key={i} style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
                  {line.text}
                </div>
              ))}
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
