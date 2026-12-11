import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  eyebrow: string
  title: ReactNode
  subtitle?: string
  children: ReactNode
  className?: string
}

export default function Section({ id, eyebrow, title, subtitle, children, className }: SectionProps) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-6 py-20 md:py-28 ${className ?? ''}`}>
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-soft">
          {eyebrow}
        </span>
        <h2 className="mt-3 text-3xl font-semibold text-text md:text-4xl">{title}</h2>
        {subtitle && <p className="mt-4 text-text-muted">{subtitle}</p>}
      </div>
      {children}
    </section>
  )
}
