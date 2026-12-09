import { testimonials } from '../../content/company'

export function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <section aria-labelledby="testimonials-title" className="site-container pb-16 sm:pb-24">
      <p className="section-label mb-4">Testimonials</p>
      <h2 id="testimonials-title" className="text-4xl font-semibold tracking-tight">What clients say</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {testimonials.map(({ quote, attribution }) => (
          <figure key={JSON.stringify([quote, attribution])} className="rounded-xl border border-line bg-white p-6 sm:p-8">
            <blockquote className="text-lg leading-relaxed">{quote}</blockquote>
            <figcaption className="mt-4 font-semibold text-muted">{attribution}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
