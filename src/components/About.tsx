import type { CSSProperties } from 'react'
import { about, team } from '../content/company'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function About() {
  const { ceoMessage } = about

  return (
    <section id="about" aria-labelledby="about-title" className="section-shell">
      <div className="site-container grid gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-16">
        <div>
          <Reveal>
            <SectionHeading titleId="about-title" titleClassName="max-w-[17ch]" intro={about} />
          </Reveal>

          <Reveal delay={90} variant="left" className="mt-7">
            <h3 className="text-lg font-semibold tracking-tight">{ceoMessage.title}</h3>
            <figure className="mt-3 border-l-2 border-cobalt/40 pl-4 sm:pl-5">
              <blockquote className="text-sm leading-relaxed text-muted sm:text-base">
                <p>
                  {ceoMessage.opening}{' '}
                  <a href={ceoMessage.processLink.href} className="text-cobalt underline underline-offset-4 hover:text-ink">
                    {ceoMessage.processLink.label}
                  </a>{' '}
                  {ceoMessage.closing}
                </p>
              </blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-ink">
                — {ceoMessage.author.name} · {ceoMessage.author.role}
              </figcaption>
            </figure>
            <a href={ceoMessage.contactLink.href} className="btn-text mt-2">
              {ceoMessage.contactLink.label}
              <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>

        <div className="mx-auto w-full max-w-lg lg:mx-0">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {team.map((member, index) => (
              <figure key={member.name}>
                <Reveal delay={140 + index * 60} variant="right">
                  <div
                    className="card-rock group overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)]"
                    style={{ '--rock-delay': `${-600 * index}ms` } as CSSProperties}
                  >
                    <img
                      src={member.image}
                      alt={`${member.name}, ${member.role} at DevHoppers`}
                      width="512"
                      height="512"
                      loading="lazy"
                      decoding="async"
                      className="aspect-square w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                    />
                  </div>
                </Reveal>
                <figcaption className="mt-3">
                  <p className="text-sm font-semibold">{member.name}</p>
                  <p className="mt-0.5 text-sm font-bold text-muted">{member.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
