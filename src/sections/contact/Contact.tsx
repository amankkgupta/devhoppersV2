import { company } from '../../content/company'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="site-container pb-4 sm:pb-8">
      <div className="rounded-xl bg-[#172c9c] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-blue-100">Contact</p>
        <h2 id="contact-title" className="text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">Have a project in mind?</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-blue-100">Tell us what you’re building, who it’s for, and what you want the first version to do.</p>
        {company.email ? (
          <a href={`mailto:${company.email}`} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-cobalt hover:bg-blue-100 focus-visible:outline-white">
            Email DevHoppers
          </a>
        ) : (
          <p className="mt-4 text-blue-100">Email details will be available at launch.</p>
        )}
      </div>
    </section>
  )
}
