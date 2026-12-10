import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type RevealVariant = 'up' | 'left' | 'right' | 'scale'

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
  variant?: RevealVariant
}

export function Reveal({ children, delay = 0, className = '', variant = 'up' }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties

  // Keep the observed wrapper stationary while its contents animate.
  return (
    <div ref={ref} className={className}>
      <div className={`reveal reveal--${variant} h-full${inView ? ' is-visible' : ''}`} style={style}>
        {children}
      </div>
    </div>
  )
}
