import type { CSSProperties } from 'react'
import { Reveal } from '../../components/Reveal'
import { usePointerTilt } from '../../hooks/usePointerTilt'
import { products, productsIntro } from '../../content/company'

type Product = (typeof products)[number]

function ProductCard({ product, index }: { product: Product; index: number }) {
  const tilt = usePointerTilt<HTMLDivElement>(5)

  return (
    <li>
      <Reveal delay={index * 80} className="h-full" variant="up">
        <div
          className="card-rock h-full"
          style={{ '--rock-delay': `${-600 * index}ms` } as CSSProperties}
        >
          <article
            ref={tilt.ref}
            onPointerMove={tilt.onPointerMove}
            onPointerLeave={tilt.onPointerLeave}
            className="tilt-card group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors duration-300 hover:border-cobalt/40 sm:p-5"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(circle_at_center,rgba(63,91,234,0.28),transparent_70%)]"
              aria-hidden="true"
            />
            <div className="relative flex items-center gap-3">
              <img
                src={product.image}
                alt={`${product.name} app icon`}
                width="96"
                height="96"
                loading="lazy"
                decoding="async"
                className="size-11 shrink-0 rounded-lg object-cover shadow-[0_14px_30px_-14px_rgba(0,0,0,0.8)] ring-1 ring-white/20 transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105 sm:size-12"
              />
              <h3 className="text-lg font-semibold leading-snug tracking-tight">{product.name}</h3>
            </div>

            <p className="relative mt-2 text-sm leading-snug text-muted">{product.summary}</p>

            <a
              href={product.href}
              target="_blank"
              rel="noreferrer"
              className="relative mt-auto inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-cobalt transition-colors hover:text-ink"
            >
              View on Google Play
              <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">↗</span>
              <span className="sr-only"> ({product.name}, opens in a new tab)</span>
            </a>
          </article>
        </div>
      </Reveal>
    </li>
  )
}

export function Products() {
  return (
    <section
      id="products"
      aria-labelledby="products-title"
      className="section-shell relative overflow-hidden border-y border-white/10 bg-white/[0.015]"
    >
      <div
        className="pointer-events-none absolute -left-40 top-0 size-[32rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(63,91,234,0.18),transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-0 size-[26rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.14),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="site-container relative">
        <Reveal>
          <p className="section-eyebrow">{productsIntro.eyebrow}</p>
          <h2 id="products-title" className="section-title max-w-[18ch]">
            {productsIntro.title}{' '}
            <em className="font-display font-normal text-cobalt">{productsIntro.accent}</em>
          </h2>
          <p className="section-copy">{productsIntro.description}</p>
        </Reveal>

        <ul className="mt-6 grid gap-3 lg:grid-cols-2 lg:gap-4">
          {products.map((product, index) => (
            <ProductCard key={product.name} product={product} index={index} />
          ))}
        </ul>
      </div>
    </section>
  )
}
