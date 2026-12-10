import { useEffect, useRef, useState } from 'react'
import { testimonials } from '../../content/company'
import { prefersReducedMotion } from '../../lib/motion'

const { eyebrow, title, accent, description, quotes } = testimonials
const preview = import.meta.env.DEV && quotes.length === 0
const cards = preview ? [null, null, null] : quotes
const trackId = 'testimonial-quotes'
const advanceDelay = 6000

function moveQuote(track: HTMLUListElement, direction: 'previous' | 'next', wrap = false) {
  const first = track.firstElementChild
  if (!first) return

  const start = first.getBoundingClientRect().left
  const end = track.scrollWidth - track.clientWidth
  const current = track.scrollLeft
  const positions = Array.from(track.children, (quote) => Math.min(end, quote.getBoundingClientRect().left - start))
  const target = direction === 'next'
    ? positions.find((position) => position > current + 1)
    : positions.findLast((position) => position < current - 1)

  if (target === undefined && !wrap) return

  track.scrollTo({
    left: target ?? 0,
    behavior: target === undefined || prefersReducedMotion() ? 'instant' : 'smooth',
  })
}

export function Testimonials() {
  const trackRef = useRef<HTMLUListElement>(null)
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [touching, setTouching] = useState(false)
  const [visible, setVisible] = useState(false)
  const [canScroll, setCanScroll] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const resizeObserver = new ResizeObserver(() => setCanScroll(track.scrollWidth - track.clientWidth > 1))
    resizeObserver.observe(track)

    const visibilityObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.25), { threshold: 0.25 })
    visibilityObserver?.observe(track)

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    motionQuery.addEventListener('change', updateMotionPreference)

    return () => {
      resizeObserver.disconnect()
      visibilityObserver?.disconnect()
      motionQuery.removeEventListener('change', updateMotionPreference)
    }
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track || reducedMotion || paused || hovered || focused || touching || !visible || !canScroll) return

    const timer = window.setInterval(() => {
      if (!document.hidden) moveQuote(track, 'next', true)
    }, advanceDelay)

    return () => window.clearInterval(timer)
  }, [reducedMotion, paused, hovered, focused, touching, visible, canScroll])

  if (cards.length === 0) return null

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="border-y border-white/10 bg-white/[0.015] py-10 sm:py-14">
      <div className="site-container">
        <p className="section-eyebrow">{eyebrow}</p>
        <h2 id="testimonials-title" className="section-title">
          {title}{' '}
          <em className="font-display font-normal text-cobalt">{accent}</em>
        </h2>
        <p className="section-copy">{description}</p>

        <div className="mt-6">
          {canScroll && (
            <p id="testimonial-keys" className="sr-only">
              Use the arrow keys to browse.{!reducedMotion && ' Press Space to pause or resume automatic scrolling.'}
            </p>
          )}
          <ul
            id={trackId}
            ref={trackRef}
            role="list"
            aria-label={preview ? 'Testimonial layout preview' : 'Testimonial quotes'}
            aria-describedby={canScroll ? 'testimonial-keys' : undefined}
            tabIndex={canScroll ? 0 : undefined}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto rounded-xl overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            onPointerEnter={({ pointerType }) => {
              if (pointerType === 'mouse') setHovered(true)
            }}
            onPointerLeave={({ pointerType }) => {
              if (pointerType === 'mouse') setHovered(false)
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onTouchStart={() => setTouching(true)}
            onTouchEnd={({ touches }) => setTouching(touches.length > 0)}
            onTouchCancel={({ touches }) => setTouching(touches.length > 0)}
            onKeyDown={(event) => {
              if (event.key === ' ' && canScroll && !reducedMotion) {
                event.preventDefault()
                if (!event.repeat) setPaused((value) => !value)
                return
              }
              if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

              event.preventDefault()
              moveQuote(event.currentTarget, event.key === 'ArrowLeft' ? 'previous' : 'next')
            }}
          >
            {cards.map((quote, index) => (
              <li
                key={quote ? `${quote.name}-${quote.company}-${quote.message}` : index}
                className="glass-panel grid min-w-0 shrink-0 basis-[84%] snap-start snap-always grid-cols-[auto_minmax(0,1fr)] gap-2.5 bg-gradient-to-br from-cobalt/[0.08] to-transparent p-4 only:basis-full sm:gap-4 sm:p-6 md:basis-[calc((100%_-_1rem)/2)]"
              >
                <span aria-hidden="true" className="font-display text-5xl leading-none text-cobalt">“</span>
                {quote ? (
                  <figure className="flex flex-col gap-4">
                    <blockquote className="font-display text-lg leading-relaxed text-ink sm:text-xl">
                      <p>{quote.message}</p>
                    </blockquote>
                    <figcaption className="mt-auto border-t border-white/10 pt-3 text-sm text-muted">
                      <span className="block font-semibold text-ink">{quote.name}</span>
                      {quote.company}
                    </figcaption>
                  </figure>
                ) : (
                  <div className="grid gap-4" aria-hidden="true">
                    <div className="grid gap-2.5 py-2">
                      <span className="h-2.5 rounded-full bg-ink/15" />
                      <span className="h-2.5 w-[92%] rounded-full bg-ink/15" />
                      <span className="h-2.5 w-[68%] rounded-full bg-ink/15" />
                    </div>
                    <div className="grid gap-2 border-t border-white/10 pt-3">
                      <span className="h-2.5 w-24 rounded-full bg-cobalt/30" />
                      <span className="h-2 w-20 rounded-full bg-ink/10" />
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

        </div>
      </div>
    </section>
  )
}
