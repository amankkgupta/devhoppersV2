import { useEffect, useState, type CSSProperties } from 'react'
import { company, navigation } from '../content/company'
import { SocialLinks } from './SocialLinks'

const currentYear = new Date().getFullYear()

function Navigation({ label, className = '' }: { label: string; className?: string }) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center gap-x-2 text-[0.68rem] font-semibold min-[380px]:gap-x-3 min-[380px]:text-[0.74rem] md:gap-x-5 md:text-sm lg:gap-x-6">
        {navigation.map(({ href, label: linkLabel }) => (
          <li key={href}>
            <a href={href} className="nav-link whitespace-nowrap">
              {linkLabel}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let frame: number | null = null

    const update = () => {
      frame = null
      setScrolled(window.scrollY > 8)
    }

    const onScroll = () => {
      if (frame !== null) return
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element | null
      if (!target?.closest('header')) setMenuOpen(false)
    }

    const desktopQuery = window.matchMedia('(min-width: 768px)')
    const onBreakpointChange = () => {
      if (desktopQuery.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    desktopQuery.addEventListener('change', onBreakpointChange)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      desktopQuery.removeEventListener('change', onBreakpointChange)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}>
      <div className="site-container flex items-center justify-between gap-4 py-3 md:min-h-20 md:flex-wrap md:gap-x-5 md:gap-y-1">
        <a href="#home" className="brand-link self-start" onClick={() => setMenuOpen(false)}>
          <img
            src="/devhoppers-icon.jpg"
            alt=""
            width="36"
            height="36"
            className="size-8 rounded-[0.6rem] object-cover shadow-sm ring-1 ring-white/15 sm:size-9"
          />
          <span>{company.name}</span>
        </a>

        <Navigation label="Main navigation" className="hidden md:block" />

        <button
          type="button"
          className={`menu-toggle md:hidden ${menuOpen ? 'is-open' : ''}`}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-toggle-bar" aria-hidden="true" />
          <span className="menu-toggle-bar" aria-hidden="true" />
          <span className="menu-toggle-bar" aria-hidden="true" />
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu md:hidden ${menuOpen ? 'is-open' : ''}`}>
        <nav aria-label="Mobile navigation" className="site-container pb-5 pt-1">
          <ul className="flex flex-col">
            {navigation.map(({ href, label }, index) => (
              <li key={href} style={{ '--item-delay': `${index * 45}ms` } as CSSProperties}>
                <a href={href} className="mobile-nav-link" onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${company.email}`} className="mobile-nav-mail" onClick={() => setMenuOpen(false)}>
            {company.email}
          </a>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-white/[0.02]">
      <div className="site-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:py-16">
        <div>
          <a href="#home" className="brand-link mb-4">
            <img
              src="/devhoppers-icon.jpg"
              alt=""
              width="32"
              height="32"
              className="size-8 rounded-lg object-cover shadow-sm ring-1 ring-white/15"
            />
            <span>{company.name}</span>
          </a>
          <p className="max-w-sm text-sm leading-relaxed text-muted">{company.description}</p>
        </div>

        <div>
          <p className="footer-heading">Quick links</p>
          <nav aria-label="Footer navigation">
            <ul className="space-y-1 text-sm font-semibold">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="footer-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div>
          <p className="footer-heading">Contact</p>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <a href={`mailto:${company.email}`} className="footer-link font-semibold text-ink">
                {company.email}
              </a>
            </li>
            <li>
              <a href={company.whatsapp.href} target="_blank" rel="noopener noreferrer" className="footer-link font-semibold text-ink">
                WhatsApp {company.whatsapp.number}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>Location- {company.location}</li>
          </ul>
          <SocialLinks className="mt-4" />
        </div>
      </div>
      <div className="site-container flex flex-col items-center gap-2 border-t border-white/10 py-5 text-center text-xs text-muted md:flex-row md:flex-wrap md:justify-between md:text-left">
        <p>© {currentYear} {company.name}. All rights reserved.</p>
        <p>Built with care by DevHoppers.</p>
      </div>
    </footer>
  )
}
