import { useState, type FormEvent } from 'react'
import { Reveal } from '../../components/Reveal'
import { company, contact } from '../../content/company'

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
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/35 underline-offset-4 transition hover:decoration-white"
                >
                  {company.email}
                </a>
              </div>

              <form onSubmit={handleSubmit} className="rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-md sm:p-6">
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
                  className="group mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand transition hover:bg-blue-50 hover:shadow-[0_12px_30px_-12px_rgba(255,255,255,0.5)]"
                >
                  Open email draft
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">↗</span>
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
