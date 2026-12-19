import { useState, type FormEvent } from 'react'
import { company, contact } from '../content/company'
import { Reveal } from './Reveal'
import { SocialLinks } from './SocialLinks'

function EmailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0">
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.5L3 21l1.7-4.9a8.5 8.5 0 1 1 15.8-4.3Z" />
      <path d="M9 8.1c-.8-.4-1.5.3-1.5 1.3 0 2.6 3.5 6.1 6.1 6.1 1 0 1.7-.7 1.3-1.5l-1.7-1-1 1c-1.5-.7-2.5-1.7-3.2-3.2l1-1-1-1.7Z" />
    </svg>
  )
}

export function Contact() {
  const [status, setStatus] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    if (!name || !email || !message) {
      setStatus('Please fill in your name, email, and message.')
      return
    }

    const subject = `Project inquiry from ${name}`
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`

    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('Your email app should now be open with the message ready to send.')
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-shell">
      <div className="site-container">
        <Reveal variant="scale">
          <div className="contact-panel relative overflow-hidden rounded-2xl border border-white/10 bg-[#111b4d] px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14">
            <div className="contact-blob contact-blob-a" aria-hidden="true" />
            <div className="contact-blob contact-blob-b" aria-hidden="true" />
            <div
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.08),transparent_45%)]"
              aria-hidden="true"
            />

            <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
              <div>
                <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-blue-100">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-blue-200 shadow-[0_0_10px_#93a8ff]" />
                  {contact.eyebrow}
                </p>
                <h2 id="contact-title" className="max-w-[15ch] text-3xl font-semibold leading-[1.04] tracking-[-0.05em] sm:text-4xl lg:text-[2.6rem]">
                  <span className="block">{contact.title}</span>
                  <em className="block font-display font-normal text-blue-200">{contact.accent}</em>
                </h2>
                <p className="mt-4 max-w-xl leading-relaxed text-blue-100">{contact.description}</p>

                <a
                  href={`mailto:${company.email}`}
                  className="group mt-5 flex min-h-11 w-fit max-w-full items-center gap-3 rounded-lg"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/10 text-blue-100 transition-colors group-hover:bg-white/20">
                    <EmailIcon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-blue-100">Email</span>
                    <span className="block break-words text-sm font-semibold text-white underline decoration-white/35 underline-offset-4 group-hover:decoration-white">
                      {company.email}
                    </span>
                  </span>
                </a>
                <a
                  href={company.whatsapp.href}
                  className="group mt-3 flex min-h-11 w-fit max-w-full items-center gap-3 rounded-lg"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/10 text-blue-100 transition-colors group-hover:bg-white/20">
                    <WhatsAppIcon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-blue-100">WhatsApp</span>
                    <span className="block text-sm font-semibold text-white underline decoration-white/35 underline-offset-4 group-hover:decoration-white">
                      {company.whatsapp.number}
                    </span>
                  </span>
                </a>
                <SocialLinks className="mt-5" />
              </div>

              <form onSubmit={handleSubmit} className="card-rock rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-md sm:p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-blue-100">Write to us</p>

                <div className="mt-4 space-y-3.5">
                  <div>
                    <label htmlFor="contact-name" className="contact-label">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Your name"
                      className="contact-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="contact-label">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@company.com"
                      className="contact-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="contact-label">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      required
                      placeholder="Tell us what you want to build"
                      className="contact-input resize-y"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand transition hover:bg-blue-50 hover:shadow-[0_12px_30px_-12px_rgba(255,255,255,0.5)]"
                >
                  <EmailIcon />
                  Open email draft
                </button>

                <p className="mt-3 text-xs leading-relaxed text-blue-100/90" aria-live="polite">
                  {status || contact.formNote}
                </p>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
