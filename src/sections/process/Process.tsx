import type { CSSProperties } from 'react'
import { Reveal } from '../../components/Reveal'
import { principles, processIntro, processSteps } from '../../content/company'

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section-shell relative overflow-hidden">
      <div
        className="pointer-events-none absolute -right-40 top-10 size-[28rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(63,91,234,0.2),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="site-container relative">
        <Reveal>
          <p className="section-eyebrow">{processIntro.eyebrow}</p>
          <h2 id="process-title" className="section-title max-w-[18ch]">
            {processIntro.title}{' '}
            <em className="font-display font-normal text-cobalt">{processIntro.accent}</em>
          </h2>
          <p className="section-copy">{processIntro.description}</p>
        </Reveal>

        <Reveal delay={80} className="mt-8">
          <ol className="process-steps">
            {processSteps.map((step, index) => (
              <li
                key={step}
                className="process-step"
                style={{ '--step-delay': `${index * 110 + 220}ms` } as CSSProperties}
              >
                <span className="process-node">{String(index + 1).padStart(2, '0')}</span>
                <p className="process-step-label text-base font-semibold tracking-tight">{step}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:gap-4">
          {principles.map((principle, index) => (
            <li key={principle}>
              <Reveal delay={index * 70} className="h-full">
                <div
                  className="card-rock flex h-full gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:p-5"
                  style={{ '--rock-delay': `${-600 * index}ms` } as CSSProperties}
                >
                  <span className="mt-1 font-mono text-xs font-semibold text-cobalt">
                    0{index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-muted sm:text-base">{principle}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
