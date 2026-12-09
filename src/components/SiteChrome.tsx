import { company, navigation } from '../content/company'

function Navigation({ label }: { label: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold sm:gap-x-8">
        {navigation.map(({ href, label: linkLabel }) => (
          <li key={href}><a href={href} className="inline-flex min-h-11 items-center hover:text-cobalt">{linkLabel}</a></li>
        ))}
      </ul>
    </nav>
  )
}

export function Header() {
  return (
    <header className="border-b border-line">
      <div className="site-container flex min-h-20 flex-wrap items-center justify-between gap-x-5 gap-y-1 py-3">
        <a href="#home" className="inline-flex min-h-11 items-center gap-2.5 text-xl font-bold tracking-tight">
          <img src="/logo.png" alt="" width="30" height="30" />
          {company.name}
        </a>
        <Navigation label="Main navigation" />
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="site-container flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6">
      <a href="#home" className="text-lg font-bold tracking-tight">{company.name}</a>
      <Navigation label="Footer navigation" />
    </footer>
  )
}
