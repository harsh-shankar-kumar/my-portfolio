
import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react'

import Section from './Section'
import { profile } from '../data/resume'
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons'

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    label: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    icon: Phone,
    title: 'Phone',
    label: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, '')}`,
    external: false,
  },
  {
    icon: GithubIcon,
    title: 'GitHub',
    label: 'Visit GitHub Profile',
    href: 'https://github.com/harsh-shankar-kumar',
    external: true,
  },
  {
    icon: LinkedinIcon,
    title: 'LinkedIn',
    label: 'Connect on LinkedIn',
    href: 'https://www.linkedin.com/in/harsh-shankar-kumar',
    external: true,
  },
  {
    icon: MapPin,
    title: 'Location',
    label: profile.location,
    href: null,
    external: false,
  },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e:any) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))

    setSubmitted(false)
  }

  const handleSubmit = (e:any) => {
    e.preventDefault()

    const subject = `Portfolio inquiry from ${form.name}`

    const body = `Hi Harsh,

${form.message}

Regards,
${form.name}
${form.email}`

    const mailtoHref =
      `mailto:${profile.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`

    window.location.href = mailtoHref
    setSubmitted(true)
  }

  return (
    <Section
      id="contact"
      eyebrow="GET IN TOUCH"
      title="Let's build something great together."
      subtitle="I'm open to Full Stack Developer, React Developer, and Software Engineer opportunities. Let's connect and discuss how I can contribute to your team."
    >
      <div className="grid gap-6 md:grid-cols-2">

        {/* LEFT: CONTACT INFORMATION */}

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {contactInfo.map((item) => {
              const Icon = item.icon

              const content = (
                <div
                  className="
                    group flex h-full items-center gap-4
                    rounded-xl border border-border
                    bg-surface p-5
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-accent
                    hover:bg-surface-hover
                  "
                >
                  <div
                    className="
                      flex h-11 w-11 shrink-0 items-center
                      justify-center rounded-lg
                      bg-accent/10
                      transition-colors duration-300
                      group-hover:bg-accent/20
                    "
                  >
                    <Icon
                      size={20}
                      className="text-accent-soft"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-text-muted">
                      {item.title}
                    </p>

                    <p className="mt-1 truncate text-sm font-medium text-text">
                      {item.label}
                    </p>
                  </div>

                  {item.external && (
                    <ExternalLink
                      size={15}
                      className="
                        shrink-0 text-text-muted
                        transition-transform duration-300
                        group-hover:translate-x-1
                      "
                    />
                  )}
                </div>
              )

              if (item.href) {
                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="block h-full"
                    onClick={(e) => {
                      // Prevent accidental navigation to "#" or empty links.
                      if (
                        !item.href ||
                        item.href === '#'
                      ) {
                        e.preventDefault()
                      }
                    }}
                  >
                    {content}
                  </a>
                )
              }

              return (
                <div key={item.title}>
                  {content}
                </div>
              )
            })}

          </div>

          {/* AVAILABILITY CARD */}

          <div
            className="
              flex items-center gap-3
              rounded-xl border border-border
              bg-surface p-5
            "
          >
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
            </span>

            <div>
              <p className="text-sm font-semibold text-text">
                Open to opportunities
              </p>
              <p className="text-xs text-text-muted">
                Available for professional connections.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: CONTACT FORM */}

        <form
          onSubmit={handleSubmit}
          className="
            flex flex-col gap-5
            rounded-xl border border-border
            bg-surface p-6
          "
        >
          <div>
            <h3 className="text-lg font-semibold text-text">
              Send me a message
            </h3>

            <p className="mt-1 text-sm text-text-muted">
              Have an opportunity or project in mind?
              I'd love to hear from you.
            </p>
          </div>

          {/* NAME */}

          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-xs font-medium text-text-muted"
            >
              Your Name *
            </label>

            <input
              id="contact-name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
              autoComplete="name"
              required
              className="
                w-full rounded-lg border border-border
                bg-bg px-4 py-3 text-sm text-text
                outline-none transition-colors
                focus:border-accent
              "
            />
          </div>

          {/* EMAIL */}

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-xs font-medium text-text-muted"
            >
              Your Email *
            </label>

            <input
              id="contact-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              required
              className="
                w-full rounded-lg border border-border
                bg-bg px-4 py-3 text-sm text-text
                outline-none transition-colors
                focus:border-accent
              "
            />
          </div>

          {/* MESSAGE */}

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-xs font-medium text-text-muted"
            >
              Message *
            </label>

            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your opportunity or project..."
              required
              minLength={10}
              className="
                w-full resize-none rounded-lg
                border border-border bg-bg
                px-4 py-3 text-sm text-text
                outline-none transition-colors
                focus:border-accent
              "
            />
          </div>

          {/* SUCCESS MESSAGE */}

          {submitted && (
            <div className="flex items-center gap-2 text-sm text-green-500">
              <CheckCircle2 size={17} />
              Email application opened. Please send your message.
            </div>
          )}

          {/* SUBMIT BUTTON */}

          <button
            type="submit"
            className="
              mt-1 flex w-full items-center
              justify-center gap-2 rounded-lg
              bg-accent px-5 py-3
              text-sm font-semibold text-white
              transition-all duration-300
              hover:bg-accent-soft
              hover:shadow-lg
              active:scale-[0.98]
            "
          >
            <Send size={16} />
            Send Message
          </button>

          <p className="text-center text-xs text-text-muted">
            Your email application will open to send the message.
          </p>
        </form>
      </div>
    </Section>
  )
}
