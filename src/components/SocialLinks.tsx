import { company } from '../content/company'

const socialIcons = {
  LinkedIn: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 11v5.5M7.5 7.5h.01m4.25 9V11m0 2.5a2.4 2.4 0 1 1 4.8 0v3" />
    </>
  ),
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="3.75" />
      <path d="M17 7h.01" />
    </>
  ),
  Facebook: <path d="M14 21v-7h2.5l.5-3H14V9c0-1 .4-1.5 1.5-1.5H17v-3h-2.4C12 4.5 10 6 10 9v2H7.5v3H10v7" />,
  X: <path d="M4 4h4.5L20 20h-4.5L4 4Zm15 0-6.2 7M5 20l6.2-7" />,
}

const socialIconClass = 'inline-grid size-11 place-items-center rounded-lg border border-white/10 bg-white/[0.04]'

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul aria-label="DevHoppers on social media" className={`flex flex-wrap gap-2 ${className}`}>
      {company.socials.map(({ name, href }) => {
        const icon = (
          <>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              {socialIcons[name]}
            </svg>
            <span className="sr-only">{name}</span>
          </>
        )

        return (
          <li key={name}>
            {href ? (
              <a href={href} className={`${socialIconClass} text-cobalt transition-colors hover:border-cobalt/40 hover:text-ink`}>
                {icon}
              </a>
            ) : (
              <span className={`${socialIconClass} text-muted/70`}>{icon}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
