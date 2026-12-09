import './hero.css'

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="site-container grid grid-cols-1 items-center gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:py-24">
      <div>
        <p className="section-label mb-6">Software development studio</p>
        <h1 id="hero-title" className="max-w-[14ch] text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl xl:text-7xl">
          Apps, websites, and software <em className="font-display font-normal text-cobalt">built for your business.</em>
        </h1>
        <p className="mb-8 mt-6 max-w-md text-lg leading-relaxed text-muted">
          Launch a website, give customers a mobile app, replace a manual workflow, or turn a product idea into a first usable version.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href="#services" className="inline-flex min-h-12 items-center rounded-full bg-cobalt px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800">
            Explore our services
          </a>
          <a href="#projects" className="inline-flex min-h-12 items-center text-sm font-semibold text-cobalt underline decoration-cobalt/40 underline-offset-4 hover:decoration-cobalt">
            See project concepts
          </a>
        </div>
      </div>

      <div className="hero-visual relative isolate aspect-[6/5] overflow-hidden rounded-xl sm:aspect-[5/4]" aria-hidden="true">
        <div className="hero-orbit absolute" />
        <div className="hero-window absolute overflow-hidden rounded-xl border border-white/30 bg-[#111b43] shadow-2xl">
          <div className="flex h-[15%] min-h-5 items-center gap-1.5 border-b border-white/20 px-[5%]">
            <span className="size-1.5 rounded-full bg-white/60" />
            <span className="size-1.5 rounded-full bg-white/40" />
            <span className="size-1.5 rounded-full bg-white/30" />
          </div>
          <div className="grid h-[85%] grid-cols-[1fr_2.5fr]">
            <div className="space-y-3 border-r border-white/15 bg-white/5 p-[15%]">
              <div className="h-1.5 w-4/5 rounded bg-blue-300/75" />
              <div className="h-1 w-full rounded bg-white/25" />
              <div className="h-1 w-3/5 rounded bg-white/20" />
              <div className="h-1 w-3/4 rounded bg-white/15" />
            </div>
            <div className="space-y-[7%] p-[9%]">
              <div className="h-1.5 w-2/5 rounded bg-blue-300" />
              <div className="ml-[8%] h-1.5 w-4/5 rounded bg-white/40" />
              <div className="ml-[15%] h-1.5 w-1/2 rounded bg-indigo-300/70" />
              <div className="ml-[15%] h-1.5 w-3/5 rounded bg-white/40" />
              <div className="ml-[8%] h-1.5 w-2/5 rounded bg-blue-300/80" />
              <div className="h-1.5 w-1/4 rounded bg-white/25" />
            </div>
          </div>
        </div>
        <div className="hero-tile absolute grid aspect-square place-items-center rounded-[25%] border border-white/50 text-[clamp(2rem,6vw,4.5rem)] leading-none text-white">✳</div>
      </div>
    </section>
  )
}
