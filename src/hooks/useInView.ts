import { useEffect, useRef, useState } from 'react'
import { observeInView } from '../lib/inView'

export function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const node = ref.current
    if (!node) return

    return observeInView(node, setInView)
  }, [])

  return { ref, inView }
}
