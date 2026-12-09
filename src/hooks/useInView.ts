import { useEffect, useRef, useState } from 'react'
import { observeOnce } from '../lib/inView'
import { prefersReducedMotion } from '../lib/motion'

export function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(
    () => prefersReducedMotion() || typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const node = ref.current
    if (!node || inView) return

    return observeOnce(node, () => setInView(true))
  }, [inView])

  return { ref, inView }
}
