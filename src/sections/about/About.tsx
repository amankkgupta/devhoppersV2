export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="site-container grid items-center gap-10 py-16 sm:py-24 md:grid-cols-[1fr_0.85fr] lg:gap-20">
      <div>
        <p className="section-label mb-4">About DevHoppers</p>
        <h2 id="about-title" className="max-w-[16ch] text-4xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-6xl">
          Good software starts with <em className="font-display font-normal text-cobalt">a clear problem.</em>
        </h2>
        <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-muted">
          <p>DevHoppers is a software services company. We build websites and mobile apps for the people you serve, and custom tools for the people who keep your business running.</p>
          <p>That might mean giving customers a simpler way to reach you, replacing a workflow held together by spreadsheets, or building a first version of a new digital product.</p>
        </div>
      </div>
      <figure>
        <img
          src="/founder-640.jpg"
          srcSet="/founder-640.jpg 640w, /founder-1200.jpg 1200w"
          sizes="(min-width: 1280px) 520px, (min-width: 768px) 42vw, 92vw"
          width={640}
          height={480}
          alt="DevHoppers founder"
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-xl border border-line object-cover"
        />
        <figcaption className="mt-3 text-sm font-semibold text-muted">Founder, DevHoppers</figcaption>
      </figure>
    </section>
  )
}
