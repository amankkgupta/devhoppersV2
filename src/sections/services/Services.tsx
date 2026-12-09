import { services } from '../../content/company'

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-y border-line bg-white">
      <div className="site-container py-16 sm:py-24">
        <p className="section-label mb-4">Services</p>
        <h2 id="services-title" className="mb-9 text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">What we build</h2>
        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ name, description, symbol }) => (
            <li key={name} className="bg-white p-6 sm:p-7">
              <span aria-hidden="true" className="mb-7 inline-grid size-11 place-items-center rounded-md bg-[#edf0ff] font-mono text-lg text-cobalt">{symbol}</span>
              <h3 className="mb-2 text-xl font-semibold tracking-tight">{name}</h3>
              <p className="leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
