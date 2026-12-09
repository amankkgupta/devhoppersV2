import { Reveal } from '../../components/Reveal'
import { about, team } from '../../content/company'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-shell">
      <div className="site-container grid gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-16">
        <div>
          <Reveal>
            <p className="section-eyebrow">{about.eyebrow}</p>
            <h2 id="about-title" className="section-title max-w-[17ch]">
              {about.title}{' '}
              <em className="font-display font-normal text-cobalt">{about.accent}</em>
            </h2>
            <p className="section-copy">{about.description}</p>
          </Reveal>

          <div className="mt-7 space-y-5">
            {about.blocks.map((block, index) => (
              <Reveal key={block.title} delay={90 + index * 80} variant="left">
                <div className="border-l border-white/10 pl-5">
                  <h3 className="text-base font-semibold tracking-tight sm:text-lg">{block.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">{block.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={140} variant="right">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {team.map((member, index) => (
              <figure key={member.name} className={index === 1 ? 'sm:mt-10' : ''}>
                <div className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)]">
                  <img
                    src={member.image}
                    alt={`${member.name}, ${member.role} at DevHoppers`}
                    width="512"
                    height="512"
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-3">
                  <p className="text-sm font-semibold">{member.name}</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{member.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
