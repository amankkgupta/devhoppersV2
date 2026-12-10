import type { CSSProperties, ReactElement } from 'react'
import { Reveal } from '../../components/Reveal'
import { usePointerTilt } from '../../hooks/usePointerTilt'
import { services, servicesIntro } from '../../content/company'

type Service = (typeof services)[number]

const icons: Record<string, ReactElement> = {
  'Website Development': (
    <>
      <rect x="2.75" y="4.25" width="18.5" height="15.5" rx="2" />
      <path d="M2.75 8.75h18.5" />
      <path d="M5.5 6.5h.01M7.75 6.5h.01" />
      <path d="M6.5 12h6M6.5 15.5h9" />
    </>
  ),
  'Mobile App Development': (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10.75 5.5h2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  'Custom Software': (
    <>
      <path d="M8.5 8 4.5 12l4 4M15.5 8l4 4-4 4" />
      <path d="M13.25 6.5 10.75 17.5" />
    </>
  ),
  'API & Backend Systems': (
    <>
      <rect x="3" y="4" width="18" height="6.5" rx="2" />
      <rect x="3" y="13.5" width="18" height="6.5" rx="2" />
      <path d="M6.5 7.25h.01M6.5 16.75h.01M10 7.25h4M10 16.75h4" />
    </>
  ),
  'Deployment & DevOps': (
    <>
      <path d="M7 17.5h9.25a4.25 4.25 0 0 0 .5-8.47 6 6 0 0 0-11.4 1.6A3.75 3.75 0 0 0 7 17.5Z" />
      <path d="M12 14.5v-5M9.75 11.75 12 9.5l2.25 2.25" />
    </>
  ),
  'Maintenance & Scaling': (
    <>
      <path d="M20 12a8 8 0 1 1-2.35-5.65" />
      <path d="M20 4.5V9h-4.5" />
      <path d="M12 8.5V12l2.25 1.5" />
    </>
  ),
}

function ServiceIcon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      {icons[name] ?? icons['Custom Software']}
    </svg>
  )
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const tilt = usePointerTilt<HTMLDivElement>(5)

  return (
    <li>
      <Reveal delay={index * 60} className="h-full">
        <div
          className="card-rock h-full"
          style={{ '--rock-delay': `${-600 * index}ms` } as CSSProperties}
        >
          <div
            ref={tilt.ref}
            onPointerMove={tilt.onPointerMove}
            onPointerLeave={tilt.onPointerLeave}
            className="tilt-card group relative flex h-full flex-col rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors duration-300 hover:border-cobalt/40 hover:bg-white/[0.06] sm:p-5"
          >
            <span className="absolute right-4 top-4 font-mono text-[0.66rem] font-semibold tracking-[0.12em] text-ink/50 sm:right-5 sm:top-5">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span
              aria-hidden="true"
              className="inline-grid size-9 place-items-center rounded-lg bg-cobalt/10 text-cobalt transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
            >
              <ServiceIcon name={service.name} />
            </span>
            <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight">{service.name}</h3>
            <p className="mt-1 text-sm leading-snug text-muted">{service.description}</p>
          </div>
        </div>
      </Reveal>
    </li>
  )
}

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-shell border-y border-white/10 bg-white/[0.015]"
    >
      <div className="site-container">
        <Reveal>
          <p className="section-eyebrow">{servicesIntro.eyebrow}</p>
          <h2 id="services-title" className="section-title max-w-[20ch]">
            {servicesIntro.title}{' '}
            <em className="font-display font-normal text-cobalt">{servicesIntro.accent}</em>
          </h2>
          <p className="section-copy">{servicesIntro.description}</p>
        </Reveal>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {services.map((service, index) => (
            <ServiceCard key={service.name} service={service} index={index} />
          ))}
        </ul>
      </div>
    </section>
  )
}
