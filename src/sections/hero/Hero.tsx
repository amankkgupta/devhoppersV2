import { Component, lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { hero } from '../../content/company'
import { supportsWebGL } from '../../lib/motion'
import { Reveal } from '../../components/Reveal'
import './hero.css'

const HeroScene = lazy(() => import('./HeroScene'))

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

function HeroVisual() {
  const [canRenderScene, setCanRenderScene] = useState(false)
  const [sceneEnabled, setSceneEnabled] = useState(false)
  const [sceneReady, setSceneReady] = useState(false)
  const [inView, setInView] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)
  const visualRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const update = () => {
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection

      setCanRenderScene(supportsWebGL() && !motionQuery.matches && !connection?.saveData)
    }

    update()
    motionQuery.addEventListener('change', update)
    return () => motionQuery.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!canRenderScene) return

    const id = window.setTimeout(() => setSceneEnabled(true), 1200)
    return () => window.clearTimeout(id)
  }, [canRenderScene])

  useEffect(() => {
    const node = visualRef.current
    if (!canRenderScene || !node) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [canRenderScene])

  useEffect(() => {
    const onVisibilityChange = () => setTabVisible(document.visibilityState === 'visible')

    onVisibilityChange()
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [])

  return (
    <div
      ref={visualRef}
      className="hero-visual relative isolate aspect-[6/5] sm:aspect-[5/4]"
      aria-hidden="true"
    >
      <div className={`hero-poster ${sceneReady ? 'is-hidden' : ''}`}>
        <svg viewBox="0 0 100 100" aria-hidden="true" className="hero-poster-mark">
          <path d="M50 2 61 39 98 50 61 61 50 98 39 61 2 50 39 39Z" fill="currentColor" />
        </svg>
      </div>

      {canRenderScene && sceneEnabled ? (
        <SceneBoundary>
          <Suspense fallback={null}>
            <HeroScene active={inView && tabVisible} onReady={() => setSceneReady(true)} />
          </Suspense>
        </SceneBoundary>
      ) : null}

      <span className="hero-tag left-0 top-0 md:left-[8%] md:top-[10%]">Websites</span>
      <span className="hero-tag right-0 top-0 md:right-[6%] md:top-[24%]">Mobile apps</span>
      <span className="hero-tag bottom-0 left-1/2 -translate-x-1/2 md:bottom-[10%] md:left-[10%] md:translate-x-0">
        Custom software
      </span>
    </div>
  )
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="section-shell hero-section overflow-x-clip">
      <div className="site-container grid grid-cols-1 items-center md:gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-14">
        <div className="text-center">
          <Reveal>
            <h1 id="hero-title" className="hero-title">
              <span className="hero-title-lead block">{hero.titleLead}</span>
              <em className="block font-display font-normal text-cobalt">
                <span className="sr-only">{hero.titleAccent}</span>
                <span aria-hidden="true">
                  {Array.from(hero.titleAccent, (character, index) => (
                    <span
                      key={index}
                      className="hero-title-character"
                      style={{ '--character-index': index } as CSSProperties}
                    >
                      {character}
                    </span>
                  ))}
                </span>
              </em>
              <span className="block">{hero.titleEnd}</span>
            </h1>
          </Reveal>
          <Reveal delay={90}>
            <p className="mx-auto mt-5 max-w-md text-[clamp(1.0625rem,4.6vw,1.1875rem)] leading-relaxed text-muted md:mt-6 md:text-lg">
              {hero.description}
            </p>
          </Reveal>
          <Reveal delay={170}>
            <div className="hero-actions mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:mt-8">
              <span className="hero-cta-tilt inline-flex">
                <a href={hero.primaryCta.href} className="btn-primary">
                  {hero.primaryCta.label}
                  <span aria-hidden="true">↗</span>
                </a>
              </span>
              <a href={hero.secondaryCta.href} className="btn-text">
                {hero.secondaryCta.label}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={130} variant="scale" className="hero-artwork lg:pl-2">
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  )
}
