import { projects } from '../../content/company'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-ink py-16 text-white sm:py-24">
      <div className="site-container">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-blue-200">Projects</p>
        <h2 id="projects-title" className="text-4xl font-semibold tracking-[-0.055em] sm:text-6xl">What that could look like</h2>
        <p className="mt-4 max-w-xl text-lg text-slate-300">A few example briefs, from the problem a business faces to the software that could solve it.</p>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {projects.map(({ service, name, problem, solution }) => (
            <article key={name} className="rounded-xl border border-white/20 bg-white/5 p-6 sm:p-8">
              <p className="text-sm font-semibold text-blue-200">{service} · Illustrative concept</p>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight">{name}</h3>
              <dl className="mt-6 space-y-4 text-slate-300">
                <div><dt className="font-semibold text-white">The problem</dt><dd className="mt-1">{problem}</dd></div>
                <div><dt className="font-semibold text-white">The idea</dt><dd className="mt-1">{solution}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
