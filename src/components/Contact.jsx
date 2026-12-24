import { useState } from 'react'
import { EnvelopeSimpleIcon, GithubLogoIcon, LinkedinLogoIcon } from '@phosphor-icons/react'
import { contact, site } from '../content/site.js'
import Reveal from './Reveal.jsx'
import { Button, Container, SectionHeading } from './ui.jsx'

const inputClass =
  'w-full border-2 border-ink bg-paper-bright px-3.5 py-3 text-[16px] placeholder:text-ink-faint'

function Field({ label, name, as: Tag = 'input', className = '', ...props }) {
  const id = `contact-${name}`
  return (
    <div className="mb-4">
      <label htmlFor={id} className="label mb-[7px] block text-[11px] tracking-[0.12em] text-ink-soft">{label}</label>
      <Tag id={id} name={name} className={`${inputClass} ${className}`} {...props} />
    </div>
  )
}

const socials = [
  { label: 'GitHub', href: site.github, Icon: GithubLogoIcon },
  { label: 'LinkedIn', href: site.linkedin, Icon: LinkedinLogoIcon },
  { label: 'Email', href: `mailto:${site.email}`, Icon: EnvelopeSimpleIcon },
]

export default function Contact() {
  const [drafted, setDrafted] = useState(false)

  // No backend yet: this opens a pre-filled draft in the visitor's mail app.
  const submit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const subject = encodeURIComponent(data.subject || `A letter from ${data.name}`)
    const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setDrafted(true)
  }

  return (
    <section id="contact" className="scroll-mt-[54px] border-t-4 border-ink py-[76px]">
      <Container>
        <SectionHeading {...contact} />
        <Reveal effect="settle" className="grid grid-cols-1 border-2 border-ink min-[600px]:grid-cols-[1.15fr_0.85fr]">
          <div className="border-b-2 border-ink p-6 min-[600px]:border-r-2 min-[600px]:border-b-0 min-[600px]:p-9">
            <h3 className="mb-1.5 font-display text-[32px]">{contact.formTitle}</h3>
            <p className="mb-6 text-[15px] leading-[1.55] text-ink-soft">{contact.formIntro}</p>
            <form onSubmit={submit}>
              <div className="grid grid-cols-1 min-[600px]:grid-cols-2 min-[600px]:gap-4 max-[599px]:gap-4">
                <Field label="Your name" name="name" placeholder="Jane Doe" autoComplete="name" required />
                <Field label="Email" name="email" type="email" placeholder="jane@company.com" autoComplete="email" required />
              </div>
              <Field label="Subject" name="subject" placeholder="An internship, a full-time role, an interview..." />
              <Field label="The story" name="message" as="textarea" className="min-h-[120px] resize-y leading-[1.5]" placeholder={contact.messagePlaceholder} required />
              {drafted && (
                <p role="status" className="mb-4 text-[14px] leading-[1.45] text-ink-soft">
                  Your mail app should have opened with the letter ready to send. If not, write to{' '}
                  <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
                </p>
              )}
              <div className="mt-[22px] flex flex-wrap items-center justify-between gap-4">
                <span className="font-gothic text-[11px] tracking-[0.06em] text-ink-soft uppercase">{contact.replyNote}</span>
                <Button as="button" type="submit">Send the letter</Button>
              </div>
            </form>
          </div>

          <div className="flex flex-col bg-paper-warm p-6 min-[600px]:p-8">
            {contact.details.map(({ label, value, email, note }) => (
              <div key={label} className="border-b border-ink/25 py-4 first:pt-0">
                <p className="label mb-[5px] text-[11px] tracking-[0.12em] text-ink-soft">{label}</p>
                <p className="font-display text-[21px] leading-[1.2] [overflow-wrap:anywhere]">
                  {email ? <a className="link-pencil" href={`mailto:${site.email}`}>{site.email}</a> : value}
                </p>
                <p className="mt-1 text-[14px] text-ink-soft">{note}</p>
              </div>
            ))}
            <div className="mt-auto flex gap-2.5 pt-[22px]">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="flex h-[42px] w-[42px] items-center justify-center border-2 border-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  <Icon weight="bold" className="h-[19px] w-[19px]" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
